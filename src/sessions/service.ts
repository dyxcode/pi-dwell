import { createHash, randomUUID } from "node:crypto";
import { isAbsolute } from "node:path";
import { type CurrentLibrary, CurrentLibraryError } from "../integrations/current.ts";
import type { DistillStorage } from "../integrations/distill.ts";
import type { RpcStores } from "../integrations/rpc-extensions.ts";
import { prepareDataDirectory } from "../local/files.ts";
import { HistoryReadError } from "../runtime/pi-history.ts";
import { type PiEntry, type PiProcess, verifyPiConfiguration } from "../runtime/pi-process.ts";
import { RpcCommandError } from "../runtime/pi-rpc.ts";
import {
  discoverPiModelCapabilities,
  discoverPiModels,
  listHostDirectories,
  SessionDiscoveryError,
} from "../server/session-discovery.ts";
import type {
  HostDirectoryListing,
  PiModelOption,
  PiSessionModelOption,
} from "../shared/discovery.ts";
import type { StreamFrame } from "../shared/events.ts";
import type { HistoryPage } from "../shared/history.ts";
import { isLibraryReference, type LibraryReference } from "../shared/library.ts";
import {
  isSessionModelRequest,
  isSessionNameRequest,
  type RuntimeConfiguration,
  SESSION_ID,
  type SessionCreateRequest,
  type SessionInfo,
  type SessionModelRequest,
} from "../shared/sessions.ts";
import {
  isModelCapabilitiesRequest,
  type ModelCapabilitiesRequest,
  type ModelCapabilitiesResponse,
  type ThinkingLevel,
} from "../shared/thinking.ts";
import type { TurnCreateRequest, TurnInfo } from "../shared/turns.ts";
import { SessionCatalog, type StoredSession } from "../storage/catalog.ts";
import {
  InvalidCursorError,
  SessionEvents,
  StreamCapacityError,
  SubscriberLimitError,
} from "./events.ts";
import { SessionFiles } from "./files.ts";
import { HistoryPages } from "./history.ts";
import {
  HISTORY_UNAVAILABLE,
  type HistoryObservationCheckpoint,
  HistoryObserver,
} from "./history-observer.ts";
import { RuntimePool } from "./runtime-pool.ts";
import { SessionError } from "./session-error.ts";
import { SessionSourceAccess } from "./source-access.ts";
import { SessionTurns } from "./turns.ts";

export { SessionError } from "./session-error.ts";

export interface SessionServiceOptions {
  distill?: DistillStorage;
  dataDir: string;
  library?: CurrentLibrary;
  rpcStores?: RpcStores;
  /** Explicit embedding/test environment and resources; public clients cannot set them. */
  env?: NodeJS.ProcessEnv;
  extensions?: readonly string[];
  now?: () => number;
  /** Internal deterministic fault-test barrier; never exposed to clients. */
  turnCheckpoint?: (
    point: "accepted" | "dispatching" | "running" | "settled",
    turn: TurnInfo,
  ) => Promise<void>;
  /** Internal ordering barrier for deterministic history-file race tests. */
  historyCheckCheckpoint?: HistoryObservationCheckpoint;
}

function validateStored(stored: StoredSession): void {
  if (
    !SESSION_ID.test(stored.id) ||
    !SESSION_ID.test(stored.requestId) ||
    !SESSION_ID.test(stored.piSessionId) ||
    !isAbsolute(stored.directory) ||
    (stored.piSessionFile !== null && !isAbsolute(stored.piSessionFile))
  ) {
    throw new SessionError(
      500,
      "invalid_catalog",
      "Session catalog contains invalid identities or paths.",
    );
  }
}

/** Coordinates session admission, runtimes, turns, history, and observation. */
export class SessionService {
  readonly #catalog: SessionCatalog;
  readonly #library: CurrentLibrary | undefined;
  readonly #dataDir: string;
  readonly #env: NodeJS.ProcessEnv;
  readonly #now: () => number;
  readonly #pool: RuntimePool;
  readonly #turns: SessionTurns;
  readonly #events = new SessionEvents();
  readonly #historyPages = new HistoryPages();
  readonly #sourceAccess: SessionSourceAccess;
  readonly #historyObserver: HistoryObserver;
  readonly #reads = new Set<Promise<unknown>>();
  readonly #shutdownController = new AbortController();
  #modelDiscovery: Promise<PiModelOption[]> | undefined;
  readonly #modelCapabilityDiscoveries = new Map<string, Promise<ModelCapabilitiesResponse>>();
  readonly #sessionModelReads = new Map<PiProcess, Promise<PiSessionModelOption[]>>();
  #queue: Promise<void> = Promise.resolve();
  #stopping = false;
  #shutdown: Promise<void> | undefined;

  private constructor(catalog: SessionCatalog, dataDir: string, options: SessionServiceOptions) {
    this.#catalog = catalog;
    this.#library = options.library;
    this.#dataDir = dataDir;
    const files = new SessionFiles(dataDir);
    this.#sourceAccess = new SessionSourceAccess(options.distill);
    this.#env = { ...(options.env ?? process.env) };
    this.#now = options.now ?? Date.now;
    const checkpoint = options.turnCheckpoint?.bind(this);
    this.#historyObserver = new HistoryObserver({
      catalog,
      files,
      sourceAccess: this.#sourceAccess,
      getStored: (id) => this.#stored(id),
      now: () => this.#now(),
      shutdownSignal: this.#shutdownController.signal,
      checkpoint: options.historyCheckCheckpoint?.bind(this),
      onRetired: (id) => this.#invalidateRetiredHistory(id),
      onObservation: (id) => this.#publishState(id),
      onStorageFault: (id) => this.#turns.recordStorageFault(id),
    });
    this.#pool = new RuntimePool({
      catalog,
      dataDir,
      env: this.#env,
      extensions: options.extensions,
      rpcStores: options.rpcStores,
      hasDistill: Boolean(options.distill),
      files,
      sourceAccess: this.#sourceAccess,
      history: this.#historyObserver,
      now: () => this.#now(),
      shutdownSignal: this.#shutdownController.signal,
      enqueue: (operation) => this.#mutate(operation),
      getStored: (id) => this.#stored(id),
      sessionView: (stored) => this.#view(stored),
      hasActiveWork: (id) => this.#turns.hasActiveWork(id),
      prepareHistory: (id, history) => this.#turns.prepareHistory(id, history),
      onState: (id) => this.#publishState(id),
      onNativeExecution: (id, event, startedLate) =>
        this.#turns.nativeExecutionEvent(id, event, startedLate),
      onNativeRecord: (id, executionId, event) => this.#events.observe(id, executionId, event),
      onDetach: (id, runtime) => this.#turns.detachRuntimeObservation(id, runtime),
    });
    this.#turns = new SessionTurns({
      catalog,
      pool: this.#pool,
      events: this.#events,
      history: this.#historyObserver,
      now: () => this.#now(),
      shutdownSignal: this.#shutdownController.signal,
      isStopping: () => this.#stopping,
      checkpoint,
      getStored: (id) => this.#stored(id),
      sessionView: (stored) => this.#view(stored),
      admit: () => this.#admit(),
      mutate: (operation) => this.#mutate(operation),
      read: (operation) => this.#read(operation),
      trackRead: (read) => this.#trackRead(read),
      publishState: (id, withTurn) => this.#publishState(id, withTurn),
    });
  }

  static async create(options: SessionServiceOptions): Promise<SessionService> {
    const dataDir = await prepareDataDirectory(options.dataDir);
    const catalog = await SessionCatalog.open(dataDir);
    try {
      for (const stored of catalog.list()) validateStored(stored);
      catalog.listTurns(); // Validate durable turn identities before recovery.
      if (options.library && !catalog.bindLibrary(options.library.binding, options.library.root)) {
        throw new CurrentLibraryError("library_binding_mismatch");
      }
      catalog.interruptCreating((options.now ?? Date.now)());
      SessionTurns.recoverInterrupted(catalog, (options.now ?? Date.now)());
      const service = new SessionService(catalog, dataDir, options);
      if (service.#sourceAccess.managesWorkspace) await service.#pool.restoreWorkspaces();
      service.#pool.scheduleIdleCheck();
      return service;
    } catch (error) {
      catalog.close();
      throw error;
    }
  }

  get runtimeCount(): number {
    return this.#pool.size;
  }

  configure(configuration: RuntimeConfiguration): Promise<RuntimeConfiguration> {
    return this.#mutate(async () => {
      if (this.#pool.size > 0 || this.#turns.hasActiveTurns)
        throw new SessionError(
          409,
          "runtime_busy",
          "Close the open sessions before changing Pi configuration.",
        );
      let verified: RuntimeConfiguration;
      try {
        verified = await verifyPiConfiguration(configuration, this.#dataDir, this.#env);
      } catch (error) {
        throw new SessionError(
          400,
          "invalid_runtime",
          error instanceof Error ? error.message : "Invalid Pi executable.",
        );
      }
      this.#catalog.configure(verified);
      return verified;
    });
  }

  listSessions(): SessionInfo[] {
    this.#admit();
    return this.#catalog.list().map((stored) => this.#view(stored));
  }

  getSession(id: string): SessionInfo {
    this.#admit();
    return this.#view(this.#stored(id));
  }

  renameSession(
    id: string,
    displayName: string | null,
    expectedRevision: number,
  ): Promise<SessionInfo> {
    return this.#mutate(async () => {
      this.#stored(id);
      if (!isSessionNameRequest({ displayName, expectedRevision }))
        throw new SessionError(
          400,
          "invalid_input",
          "Provide a name of at most 80 characters or null.",
        );
      let saved: StoredSession | null;
      try {
        saved = this.#catalog.rename(
          id,
          displayName === null ? null : displayName.trim(),
          expectedRevision,
          this.#now(),
        );
      } catch (error) {
        if (error instanceof RangeError)
          throw new SessionError(
            503,
            "storage_unavailable",
            "The session name revision could not be advanced safely.",
          );
        throw error;
      }
      if (!saved)
        throw new SessionError(
          409,
          "metadata_conflict",
          "This session name changed in another browser. Reload it before saving.",
        );
      if (saved.metadataRevision !== expectedRevision) this.#publishState(id);
      return this.#view(saved);
    });
  }

  listLibraryReferences(id: string): LibraryReference[] {
    this.#admit();
    this.#stored(id);
    return this.#catalog.listLibraryReferences(id);
  }

  addLibraryReference(id: string, input: unknown): Promise<LibraryReference[]> {
    return this.#mutate(async () => {
      this.#stored(id);
      if (!isLibraryReference(input)) throw new CurrentLibraryError("invalid_input");
      const library = this.#library;
      if (!library) throw new CurrentLibraryError("library_unavailable");
      if (input.binding !== library.binding) {
        throw new CurrentLibraryError("library_binding_mismatch");
      }
      await library.read(input);
      this.#catalog.addLibraryReference(id, input);
      return this.#catalog.listLibraryReferences(id);
    });
  }

  removeLibraryReference(id: string, input: unknown): Promise<LibraryReference[]> {
    return this.#mutate(async () => {
      this.#stored(id);
      if (!isLibraryReference(input)) throw new CurrentLibraryError("invalid_input");
      this.#catalog.removeLibraryReference(id, input);
      return this.#catalog.listLibraryReferences(id);
    });
  }

  listDirectories(path?: string): Promise<HostDirectoryListing> {
    try {
      this.#admit();
    } catch (error) {
      return Promise.reject(error);
    }
    const home =
      this.#env.HOME ?? (process.platform === "win32" ? this.#env.USERPROFILE : undefined);
    if (path === undefined && !home)
      return Promise.reject(
        new SessionError(
          503,
          "home_directory_unavailable",
          "Dwell could not determine the host home directory.",
        ),
      );
    return listHostDirectories(path, home ?? "").catch((error: unknown) => {
      if (error instanceof SessionDiscoveryError)
        throw new SessionError(error.status, error.code, error.message);
      throw error;
    });
  }

  listAvailableModels(): Promise<PiModelOption[]> {
    try {
      this.#admit();
      const configuration = this.#pool.configuration();
      if (this.#modelDiscovery) return this.#modelDiscovery;
      const discovery = discoverPiModels(configuration, this.#env).catch((error: unknown) => {
        if (error instanceof SessionDiscoveryError)
          throw new SessionError(error.status, error.code, error.message);
        throw error;
      });
      this.#modelDiscovery = discovery;
      void discovery.then(
        () => {
          if (this.#modelDiscovery === discovery) this.#modelDiscovery = undefined;
        },
        () => {
          if (this.#modelDiscovery === discovery) this.#modelDiscovery = undefined;
        },
      );
      return discovery;
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async listSessionModels(id: string): Promise<PiSessionModelOption[]> {
    try {
      this.#admit();
      const stored = this.#stored(id);
      this.#turns.checkStorage(id);
      if (stored.workspaceOpen && !this.#pool.has(id)) {
        await this.#mutate(async () => {
          const latest = this.#stored(id);
          if (latest.workspaceOpen && !this.#pool.has(id)) await this.#pool.open(latest);
        });
      }
      const runtime = this.#pool.get(id);
      if (!runtime || (runtime.state !== "ready" && runtime.state !== "running"))
        throw new SessionError(409, "session_not_open", "Open the session to choose a model.");
      const pending = this.#sessionModelReads.get(runtime);
      if (pending) return pending;
      const read = runtime
        .getAvailableModels()
        .then((models) => {
          if (
            this.#pool.get(id) !== runtime ||
            (runtime.state !== "ready" && runtime.state !== "running")
          )
            throw new SessionError(
              409,
              "session_changed",
              "The session changed. Reload its models.",
            );
          return models;
        })
        .catch((error: unknown) => {
          if (error instanceof SessionError) throw error;
          throw new SessionError(
            502,
            "model_discovery_failed",
            "Pi could not list this session's models.",
          );
        });
      this.#sessionModelReads.set(runtime, read);
      void read.then(
        () => {
          this.#sessionModelReads.delete(runtime);
          this.#pool.markActivity(id);
        },
        () => {
          this.#sessionModelReads.delete(runtime);
          this.#pool.markActivity(id);
        },
      );
      return read;
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async getSessionModelCapabilities(
    id: string,
    request: ModelCapabilitiesRequest,
  ): Promise<ModelCapabilitiesResponse> {
    if (!isModelCapabilitiesRequest(request))
      throw new SessionError(400, "invalid_input", "Provide a valid Pi provider and model.");
    const models = await this.listSessionModels(id);
    const model = models.find(
      (value) => value.provider === request.provider && value.id === request.model,
    );
    if (!model)
      throw new SessionError(404, "model_not_found", "This model is not available in the session.");
    return {
      provider: model.provider,
      model: model.id,
      supportsImages: model.supportsImages,
      thinkingLevels: [...model.thinkingLevels],
    };
  }

  getModelCapabilities(request: ModelCapabilitiesRequest): Promise<ModelCapabilitiesResponse> {
    try {
      this.#admit();
      if (!isModelCapabilitiesRequest(request))
        throw new SessionError(400, "invalid_input", "Provide a valid Pi provider and model.");
      const configuration = this.#pool.configuration();
      const key = JSON.stringify([request.provider, request.model]);
      const existing = this.#modelCapabilityDiscoveries.get(key);
      if (existing) return existing;
      if (this.#modelCapabilityDiscoveries.size >= 2)
        throw new SessionError(
          429,
          "model_discovery_busy",
          "Two model capability checks are already active. Try again shortly.",
        );
      const discovery = discoverPiModelCapabilities(configuration, this.#env, request).catch(
        (error: unknown) => {
          if (error instanceof SessionDiscoveryError)
            throw new SessionError(error.status, error.code, error.message);
          throw error;
        },
      );
      this.#modelCapabilityDiscoveries.set(key, discovery);
      void discovery.then(
        () => {
          if (this.#modelCapabilityDiscoveries.get(key) === discovery)
            this.#modelCapabilityDiscoveries.delete(key);
        },
        () => {
          if (this.#modelCapabilityDiscoveries.get(key) === discovery)
            this.#modelCapabilityDiscoveries.delete(key);
        },
      );
      return discovery;
    } catch (error) {
      return Promise.reject(error);
    }
  }

  subscribeEvents(
    id: string,
    cursor: string | undefined,
    listener: (frame: StreamFrame) => void,
  ): { initial: StreamFrame[]; unsubscribe(): void } {
    this.#admit();
    const session = this.#view(this.#stored(id));
    this.#turns.checkStorage(id);
    const { current, latest } = this.#turns.snapshots(id, session.activeTurnId);
    try {
      return this.#events.connect(session, current, latest, cursor, listener);
    } catch (error) {
      if (error instanceof InvalidCursorError)
        throw new SessionError(400, "invalid_cursor", error.message);
      if (error instanceof SubscriberLimitError)
        throw new SessionError(429, "subscriber_limit", error.message);
      if (error instanceof StreamCapacityError)
        throw new SessionError(503, "stream_unavailable", error.message);
      throw error;
    }
  }

  #publishState(id: string, withTurn = false): void {
    try {
      const session = this.#view(this.#stored(id));
      if (withTurn) {
        const { current, latest } = this.#turns.snapshots(id, session.activeTurnId);
        this.#events.publishTurn(session, current, latest);
      } else this.#events.publishSession(session);
    } catch {
      this.#events.fail(
        id,
        "state_unavailable",
        "Session observation could not be synchronized. Reconnect to refresh state.",
      );
    }
  }

  createSession(request: SessionCreateRequest): Promise<SessionInfo> {
    return this.#mutate(async () => {
      const provider = request.provider;
      const model = request.model;
      const validModelSelection =
        (provider === undefined && model === undefined) ||
        (typeof provider === "string" &&
          provider.length > 0 &&
          provider.length <= 200 &&
          typeof model === "string" &&
          model.length > 0 &&
          model.length <= 300);
      if (
        !SESSION_ID.test(request.requestId) ||
        !isAbsolute(request.directory) ||
        request.directory.length > 4096 ||
        !validModelSelection
      )
        throw new SessionError(
          400,
          "invalid_input",
          "Provide a request UUID and absolute directory, with both provider and model or neither.",
        );
      // Compare the original admitted payload before touching the filesystem: retries remain identifiable after directory removal.
      const identity = createHash("sha256")
        .update(JSON.stringify([request.directory, provider ?? null, model ?? null]))
        .digest("hex");
      const existing = this.#catalog.findRequest(request.requestId);
      if (existing) {
        if (existing.payloadIdentity !== identity)
          throw new SessionError(
            409,
            "request_conflict",
            "This request ID was used with different session settings.",
          );
        return this.#view(existing);
      }
      this.#pool.configuration();
      const directory = await this.#pool.directory(request.directory);
      await this.#pool.pruneExited();
      this.#pool.requireCapacity();
      const now = this.#now();
      const stored: StoredSession = {
        id: randomUUID(),
        displayName: null,
        metadataRevision: 0,
        requestId: request.requestId,
        payloadIdentity: identity,
        directory,
        provider: typeof provider === "string" ? provider : null,
        model: typeof model === "string" ? model : null,
        thinkingLevel: null,
        piSessionId: randomUUID(),
        piSessionFile: null,
        historyExpected: false,
        historyCheck: null,
        workspaceOpen: true,
        openedAt: now,
        status: "creating",
        createdAt: now,
        updatedAt: now,
        error: null,
      };
      this.#catalog.insert(stored); // Admission is durable before any child is launched.
      this.#publishState(stored.id);
      try {
        return await this.#pool.open(stored);
      } catch (error) {
        const failed: StoredSession = {
          ...stored,
          status: "failed",
          updatedAt: this.#now(),
          error: error instanceof SessionError ? error.message : "Pi session startup failed.",
        };
        this.#catalog.update(failed);
        this.#publishState(failed.id);
        return this.#view(failed);
      }
    });
  }

  setSessionModel(id: string, request: SessionModelRequest): Promise<SessionInfo> {
    return this.#mutate(async () => {
      if (!isSessionModelRequest(request))
        throw new SessionError(
          400,
          "invalid_input",
          "Provide a valid provider, model, and optional thinking level.",
        );

      const stored = this.#stored(id);
      this.#turns.checkStorage(id);
      if (stored.status !== "ready")
        throw new SessionError(409, "session_not_ready", "Only a ready session can change model.");
      if (this.#turns.hasActiveTurn(id))
        throw new SessionError(409, "session_busy", "Abort active work before changing model.");
      if (
        stored.provider === request.provider &&
        stored.model === request.model &&
        (request.thinkingLevel === undefined || stored.thinkingLevel === request.thinkingLevel)
      )
        return this.#view(stored);

      await this.#pool.open(stored);
      const runtime = this.#pool.get(id);
      if (runtime?.state !== "ready")
        throw new SessionError(409, "session_busy", "The session is not idle.");

      let selected: { provider: string; model: string };
      let thinkingLevel: ThinkingLevel;
      try {
        const before = await runtime.getState();
        if (before.sessionId !== stored.piSessionId || !before.model)
          throw new Error("Pi session state did not match the stored session.");
        selected =
          before.model.provider === request.provider && before.model.id === request.model
            ? { provider: request.provider, model: request.model }
            : await runtime.setModel(request.provider, request.model);
        if (request.thinkingLevel !== undefined)
          await runtime.setThinkingLevel(request.thinkingLevel);
        const state = await runtime.getState();
        if (
          state.sessionId !== stored.piSessionId ||
          !state.model ||
          state.model.provider !== selected.provider ||
          state.model.id !== selected.model
        )
          throw new Error("Pi did not confirm the selected session model.");
        thinkingLevel = state.thinkingLevel;
      } catch (error) {
        await this.#pool.discard(id, runtime);
        this.#publishState(id);
        if (
          error instanceof RpcCommandError &&
          error.command === "set_model" &&
          /^(Model not found:|No API key for )/u.test(error.rejection)
        )
          throw new SessionError(
            400,
            "model_unavailable",
            "Pi could not select the requested provider and model. The session was closed safely.",
          );
        if (error instanceof SessionError) throw error;
        throw new SessionError(
          503,
          "model_change_failed",
          "Pi could not confirm the model change. The session was closed safely; reopen before continuing.",
        );
      }

      const updated: StoredSession = {
        ...this.#stored(id),
        provider: selected.provider,
        model: selected.model,
        thinkingLevel,
        updatedAt: this.#now(),
        error: null,
      };
      try {
        this.#catalog.update(updated);
      } catch {
        this.#turns.recordStorageFault(id);
        await this.#pool.discard(id, runtime);
        throw new SessionError(
          503,
          "storage_unavailable",
          "The selected model could not be saved. Repair storage and restart the host.",
        );
      }
      this.#pool.markActivity(id);
      this.#publishState(id);
      return this.#view(updated);
    });
  }

  openSession(id: string): Promise<SessionInfo> {
    return this.#mutate(() => this.#pool.open(this.#stored(id)));
  }

  closeSession(id: string): Promise<SessionInfo> {
    return this.#mutate(async () => {
      const stored = this.#stored(id);
      if (this.#turns.hasActiveWork(id))
        throw new SessionError(
          409,
          "session_busy",
          "Abort active work before closing its runtime.",
        );
      const runtime = this.#pool.get(id);
      if (runtime) {
        if (runtime.state === "running")
          throw new SessionError(
            409,
            "session_busy",
            "Abort active work before closing its runtime.",
          );
        try {
          const history = await this.#historyObserver.remember(stored, runtime);
          if (history.state === "readable") {
            const refresh = this.#turns.refreshNativeHistoryBeforeClose(id, history.value);
            if (refresh) await refresh;
          }
        } catch (error) {
          if (!(error instanceof SessionError)) throw error;
          // File observations remain available after this optional refresh fails.
        } finally {
          await this.#pool.stop(id, runtime);
        }
      }
      return this.#pool.closeWorkspace(stored);
    });
  }

  getContext(id: string): Promise<{ messages: Record<string, unknown>[] }> {
    return this.#mutate(async () => {
      await this.#pool.open(this.#stored(id));
      const runtime = this.#pool.get(id);
      if (!runtime)
        throw new SessionError(503, "runtime_unavailable", "Pi runtime is unavailable.");
      const messages = await runtime.getMessages();
      await this.#historyObserver.remember(this.#stored(id), runtime);
      this.#pool.markActivity(id);
      return { messages };
    });
  }

  getHistory(id: string, cursor?: string): Promise<HistoryPage> {
    return this.#read(async (signal) => {
      const stored = this.#stored(id);
      const { pending, markMaterialized } = this.#turns.observePendingHistory(id);
      const checked = await this.#historyObserver.check(
        stored,
        (file) =>
          this.#historyPages.read({
            sessionId: id,
            file,
            piSessionId: stored.piSessionId,
            directory: stored.directory,
            ...(cursor === undefined ? {} : { cursor }),
            signal,
          }),
        pending,
      );
      if (checked.state !== "readable") {
        if (checked.state === "missing")
          throw new SessionError(410, "history_unavailable", HISTORY_UNAVAILABLE);
        if (cursor !== undefined)
          throw new SessionError(400, "invalid_cursor", "No saved history exists for this cursor.");
        const session = this.#view(this.#stored(id));
        return {
          sessionId: id,
          status: pending ? "pending" : "empty",
          revision: null,
          leafId: null,
          entries: [],
          nextCursor: null,
          incompleteTail: false,
          activeTurnId: session.activeTurnId,
          latestTurnId: session.latestTurnId,
          coveredTurnId: null,
          contextSources: [],
          contextSourcesTruncated: false,
        };
      }
      markMaterialized();
      const slice = checked.value;
      const session = this.#view(this.#stored(id));
      const coverage = this.#turns.reconcileHistory(id, slice.history, slice.branchIds);
      return {
        sessionId: id,
        status: "available",
        revision: slice.history.revision,
        leafId: slice.history.leafId,
        entries: slice.entries,
        nextCursor: slice.nextCursor,
        incompleteTail: slice.history.incompleteTail,
        contextSources: slice.contextSources,
        contextSourcesTruncated: slice.contextSourcesTruncated,
        activeTurnId: session.activeTurnId,
        latestTurnId: session.latestTurnId,
        ...coverage,
      };
    });
  }

  getHistoryImage(
    id: string,
    entryId: string,
    imageIndex: number,
  ): Promise<{ mimeType: string; data: Buffer } | null> {
    return this.#read(async (signal) => {
      if (!Number.isSafeInteger(imageIndex) || imageIndex < 0) return null;
      const stored = this.#stored(id);
      const checked = await this.#historyObserver.check(stored, (file) =>
        this.#historyPages.image({
          sessionId: id,
          file,
          piSessionId: stored.piSessionId,
          directory: stored.directory,
          entryId,
          imageIndex,
          signal,
        }),
      );
      if (checked.state !== "readable") {
        if (checked.state === "missing")
          throw new SessionError(410, "history_unavailable", HISTORY_UNAVAILABLE);
        return null;
      }
      return checked.value;
    });
  }

  submitTurn(
    id: string,
    request: TurnCreateRequest,
  ): Promise<{ turn: TurnInfo; created: boolean }> {
    return this.#turns.submitTurn(id, request);
  }

  getTurn(id: string, runId: string): TurnInfo {
    return this.#turns.getTurn(id, runId);
  }

  getTurnResult(id: string, runId: string): Promise<{ runId: string; entries: PiEntry[] }> {
    return this.#turns.getTurnResult(id, runId);
  }

  abortTurn(id: string, runId: string): Promise<TurnInfo> {
    return this.#turns.abortTurn(id, runId);
  }

  abortNativeExecution(id: string, executionId: string): Promise<SessionInfo> {
    return this.#turns.abortNativeExecution(id, executionId);
  }

  shutdown(): Promise<void> {
    if (this.#shutdown) return this.#shutdown;
    this.#stopping = true;
    this.#pool.stopIdleChecks();
    const failedBeforeQueue = this.#turns.cancelUndispatchedForShutdown();
    this.#shutdownController.abort();
    this.#shutdown = (async () => {
      await this.#queue;
      let failed = failedBeforeQueue;
      const { failed: cancellationFailed, settlements } = this.#turns.cancelRemainingForShutdown();
      if (cancellationFailed) failed = true;
      // Stop uses stdin EOF and bounded TERM/KILL escalation, concurrently across children.
      if ((await this.#pool.stopChildren()).some((stopped) => !stopped)) failed = true;
      await Promise.all(settlements);
      this.#pool.clear();
      this.#events.close();
      await Promise.allSettled([
        ...this.#reads,
        ...this.#turns.pendingNativeRefreshes(),
        ...(this.#modelDiscovery ? [this.#modelDiscovery] : []),
        ...this.#modelCapabilityDiscoveries.values(),
        ...this.#sessionModelReads.values(),
      ]);
      try {
        await this.#sourceAccess.drain();
      } finally {
        this.#catalog.close();
      }
      if (failed) throw new Error("Session shutdown could not save all runtime metadata.");
    })();
    return this.#shutdown;
  }

  #admit(): void {
    if (this.#stopping)
      throw new SessionError(503, "shutting_down", "Dwell sessions are stopping.");
  }

  #mutate<T>(operation: () => Promise<T>): Promise<T> {
    try {
      this.#admit();
    } catch (error) {
      return Promise.reject(error);
    }
    const result = this.#queue.then(operation);
    this.#queue = result.then(
      () => {},
      () => {},
    );
    return result;
  }

  #read<T>(operation: (signal: AbortSignal) => Promise<T>): Promise<T> {
    try {
      this.#admit();
      if (this.#reads.size >= 2)
        throw new SessionError(
          429,
          "history_busy",
          "Two history reads are already active. Try again shortly.",
        );
    } catch (error) {
      return Promise.reject(error);
    }
    const signal = this.#shutdownController.signal;
    const result = Promise.resolve()
      .then(() => operation(signal))
      .catch((error: unknown) => {
        if (error instanceof HistoryReadError)
          throw new SessionError(error.status, error.code, error.message);
        if (signal.aborted && error instanceof Error && error.name === "AbortError")
          throw new SessionError(503, "shutting_down", "Dwell sessions are stopping.");
        throw error;
      });
    this.#trackRead(result);
    return result;
  }

  // Native history refreshes count toward the same read limit and shutdown drain.
  #trackRead(result: Promise<unknown>): void {
    this.#reads.add(result);
    void result.then(
      () => this.#reads.delete(result),
      () => this.#reads.delete(result),
    );
  }

  #stored(id: string): StoredSession {
    if (!SESSION_ID.test(id)) throw new SessionError(400, "invalid_input", "Invalid session ID.");
    const stored = this.#catalog.get(id);
    if (!stored) throw new SessionError(404, "session_not_found", "Unknown Dwell session.");
    validateStored(stored);
    return stored;
  }

  #view(stored: StoredSession): SessionInfo {
    validateStored(stored);
    const runtime = this.#pool.get(stored.id);
    const state = runtime?.state;
    return {
      id: stored.id,
      displayName: stored.displayName,
      metadataRevision: stored.metadataRevision,
      directory: stored.directory,
      provider: stored.provider,
      model: stored.model,
      thinkingLevel: stored.thinkingLevel,
      piSessionId: stored.piSessionId,
      createdAt: stored.createdAt,
      updatedAt: stored.updatedAt,
      workspaceOpen: stored.workspaceOpen,
      openedAt: stored.openedAt,
      idleSince: stored.workspaceOpen && runtime ? this.#pool.idleSince(stored.id, runtime) : null,
      status: stored.status,
      runtimeState:
        state === "starting"
          ? "opening"
          : state === "stopping"
            ? "closing"
            : state === "ready" || state === "running"
              ? "ready"
              : state === "failed"
                ? "failed"
                : "closed",
      historyState:
        stored.historyCheck?.state === "retired"
          ? "retired"
          : stored.historyCheck?.state === "missing" || stored.historyCheck?.state === "invalid"
            ? "unavailable"
            : stored.historyCheck?.state === "readable"
              ? "available"
              : stored.historyCheck?.state === "not-created"
                ? "empty"
                : stored.error === HISTORY_UNAVAILABLE
                  ? "unavailable"
                  : stored.historyExpected
                    ? "available"
                    : "empty",
      ...(stored.historyCheck === null ? {} : { historyCheck: stored.historyCheck }),
      error: this.#turns.hasStorageFault(stored.id)
        ? "Turn state could not be saved. Repair storage and restart the host."
        : stored.error,
      ...this.#turns.summary(stored.id),
    };
  }

  #invalidateRetiredHistory(sessionId: string): void {
    this.#turns.invalidateHistory(sessionId);
    this.#historyPages.invalidateSession(sessionId);
    this.#events.clearHistory(sessionId);
  }
}
