import { realpath, stat } from "node:fs/promises";
import { isAbsolute, join } from "node:path";
import {
  type RpcStores,
  requireLegacyPackagesRemoved,
  rpcExtensions,
} from "../integrations/rpc-extensions.ts";
import { readSavedHistory, type SavedHistory } from "../runtime/pi-history.ts";
import { type NativeExecutionEvent, PiProcess } from "../runtime/pi-process.ts";
import type { RpcRecord } from "../runtime/pi-rpc.ts";
import { resolvePiAgentDirectory } from "../server/session-discovery.ts";
import type { RuntimeConfiguration, SessionInfo } from "../shared/sessions.ts";
import type { SessionCatalog, StoredSession, WorkspaceClose } from "../storage/catalog.ts";
import type { SessionFiles } from "./files.ts";
import { HISTORY_UNAVAILABLE, type HistoryObserver } from "./history-observer.ts";
import { SessionError } from "./session-error.ts";
import {
  type OpeningSource,
  type SessionSourceAccess,
  SourceAccessError,
} from "./source-access.ts";

interface RuntimePoolOptions {
  catalog: SessionCatalog;
  dataDir: string;
  env: NodeJS.ProcessEnv;
  extensions: readonly string[] | undefined;
  rpcStores: RpcStores | undefined;
  hasDistill: boolean;
  files: SessionFiles;
  sourceAccess: SessionSourceAccess;
  history: HistoryObserver;
  now: () => number;
  shutdownSignal: AbortSignal;
  enqueue: (operation: () => Promise<void>) => Promise<void>;
  getStored: (id: string) => StoredSession;
  /** Take the API snapshot synchronously, within the serialized lifecycle operation. */
  sessionView: (stored: StoredSession) => SessionInfo;
  hasActiveWork: (id: string) => boolean;
  /** Prepare the baseline before launch; install it before Pi subscriptions can fire. */
  prepareHistory: (id: string, history: SavedHistory | undefined) => () => void;
  onState: (id: string) => void;
  onNativeExecution: (id: string, event: NativeExecutionEvent, startedLate: boolean) => void;
  onNativeRecord: (id: string, executionId: string, event: RpcRecord) => void;
  onDetach: (id: string, runtime: PiProcess) => void;
}

const MAX_OPEN_SESSIONS = 8;

function idleTimeout(value: string | undefined): number | undefined {
  if (value === undefined) return undefined;
  const milliseconds = Number(value);
  if (!/^\d+$/u.test(value) || !Number.isSafeInteger(milliseconds) || milliseconds <= 0)
    throw new Error("DWELL_IDLE_TIMEOUT_MS must be a positive integer in milliseconds, or unset.");
  return milliseconds;
}

/** Owns hosted Pi children. The caller serializes lifecycle mutations, including idle checks. */
export class RuntimePool {
  readonly #options: RuntimePoolOptions;
  readonly #extensions: readonly string[];
  readonly #rpcExtensions: ReturnType<typeof rpcExtensions>;
  readonly #runtimes = new Map<string, PiProcess>();
  readonly #lastActivityAt = new WeakMap<PiProcess, number>();
  readonly #idleTimeoutMs: number | undefined;
  #idleTimer: ReturnType<typeof setTimeout> | undefined;
  readonly #runtimeObservers = new Map<string, () => void>();
  #reclamationStopped = false;

  constructor(options: RuntimePoolOptions) {
    this.#options = options;
    this.#idleTimeoutMs = idleTimeout(options.env.DWELL_IDLE_TIMEOUT_MS);
    if (
      this.#idleTimeoutMs !== undefined &&
      options.hasDistill &&
      !options.sourceAccess.managesWorkspace
    )
      throw new Error(
        "Idle reclamation requires a Distill adapter with workspace holds, or standalone Dwell.",
      );
    this.#extensions = options.extensions ?? [];
    this.#rpcExtensions = rpcExtensions(options.rpcStores ?? {});
  }

  get size(): number {
    return this.#runtimes.size;
  }

  has(id: string): boolean {
    return this.#runtimes.has(id);
  }

  get(id: string): PiProcess | undefined {
    return this.#runtimes.get(id);
  }

  isObserved(id: string, runtime?: PiProcess): boolean {
    return (
      (runtime === undefined || this.#runtimes.get(id) === runtime) &&
      this.#runtimeObservers.has(id)
    );
  }

  configuration(): RuntimeConfiguration {
    const configuration = this.#options.catalog.configuration();
    if (!configuration)
      throw new SessionError(
        503,
        "runtime_unavailable",
        "Pi is not configured. Run pi configure from the local Dwell CLI.",
      );
    return configuration;
  }

  async directory(path: string): Promise<string> {
    if (!isAbsolute(path))
      throw new SessionError(400, "invalid_directory", "Project directory must be absolute.");
    try {
      const canonical = await realpath(path);
      if ((await stat(canonical)).isDirectory()) return canonical;
    } catch {
      /* Normalize filesystem errors at the API boundary. */
    }
    throw new SessionError(
      400,
      "invalid_directory",
      "Select an existing project directory on the host.",
    );
  }

  async restoreWorkspaces(): Promise<void> {
    const { catalog, sourceAccess } = this.#options;
    for (const close of catalog.pendingWorkspaceCloses()) this.#finishWorkspaceClose(close);
    const held = sourceAccess.heldWorkspaceIds();
    for (const stored of catalog.list()) {
      if (stored.workspaceOpen) await this.#holdWorkspace(stored);
      else if (held.has(stored.piSessionId)) catalog.setWorkspace(stored.id, this.#options.now());
    }
  }

  async pruneExited(): Promise<void> {
    for (const [id, runtime] of this.#runtimes)
      if (runtime.state === "failed" || runtime.state === "exited") await this.stop(id, runtime);
  }

  requireCapacity(): void {
    if (this.#runtimes.size >= MAX_OPEN_SESSIONS)
      throw new SessionError(
        409,
        "session_limit",
        "Close an idle session before opening another (limit: 8).",
      );
  }

  async open(stored: StoredSession, options: { signal?: AbortSignal } = {}): Promise<SessionInfo> {
    if (options.signal?.aborted) throw options.signal.reason;
    const existing = this.#runtimes.get(stored.id);
    if (existing && existing.state === "ready") {
      this.markActivity(stored.id);
      return this.#options.sessionView(stored);
    }
    if (existing && existing.state === "running")
      throw new SessionError(409, "session_busy", "The session is running.");
    await this.pruneExited();
    this.requireCapacity();
    const configuration = this.configuration();
    const directory = await this.directory(stored.directory);
    if (directory !== stored.directory)
      throw new SessionError(
        409,
        "directory_changed",
        "The saved project directory now resolves to a different location.",
      );
    if (this.#rpcExtensions.paths.length > 0) {
      try {
        await requireLegacyPackagesRemoved(resolvePiAgentDirectory(this.#options.env));
      } catch (error) {
        throw new SessionError(
          503,
          "invalid_pi_profile",
          error instanceof Error ? error.message : "Check the Pi profile's settings.json.",
        );
      }
    }
    const pending = this.#options.catalog
      .pendingWorkspaceCloses()
      .find((close) => close.sessionId === stored.id);
    if (pending) this.#finishWorkspaceClose(pending);
    let opening: OpeningSource | undefined;
    try {
      opening = await this.#options.sourceAccess.begin(stored, options.signal);
    } catch (error) {
      if (error instanceof SourceAccessError)
        throw new SessionError(503, "source_busy", error.message);
      throw error;
    }
    try {
      const history = await this.#options.history.check(
        stored,
        (file) =>
          readSavedHistory({
            file,
            piSessionId: stored.piSessionId,
            directory: stored.directory,
            signal: options.signal ?? this.#options.shutdownSignal,
            cancelQueuedOnly: options.signal === undefined,
          }),
        false,
      );
      if (history.state === "missing")
        throw new SessionError(410, "history_unavailable", HISTORY_UNAVAILABLE);
      const resumeFile = history.state === "readable" ? history.file : undefined;
      const installHistory = this.#options.prepareHistory(
        stored.id,
        history.state === "readable" ? history.value : undefined,
      );
      await this.#holdWorkspace(
        { ...stored, piSessionFile: resumeFile ?? stored.piSessionFile },
        options.signal,
      );
      if (!stored.workspaceOpen) {
        stored = this.#options.catalog.setWorkspace(stored.id, this.#options.now());
        this.#options.onState(stored.id);
      }
      if (options.signal?.aborted) throw options.signal.reason;
      let runtime: PiProcess;
      try {
        runtime = await PiProcess.start({
          ...configuration,
          cwd: directory,
          env: { ...this.#options.env, ...this.#rpcExtensions.env },
          sessionDirectory: join(this.#options.dataDir, "sessions", stored.id),
          ...(resumeFile ? { resumeFile } : { sessionId: stored.piSessionId }),
          ...(resumeFile === undefined && stored.provider !== null && stored.model !== null
            ? { provider: stored.provider, model: stored.model }
            : {}),
          extensions: [...this.#extensions, ...this.#rpcExtensions.paths],
          ...(opening ? { onSpawn: opening.onSpawn } : {}),
        });
      } catch {
        throw new SessionError(
          503,
          "runtime_unavailable",
          "Pi session startup failed. Check the saved executable, provider, and model.",
        );
      }
      this.#runtimes.set(stored.id, runtime);
      installHistory();
      this.#observeRuntime(stored.id, runtime);
      try {
        let state = await runtime.getState();
        if (
          state.sessionId !== stored.piSessionId ||
          !state.model ||
          (resumeFile === undefined &&
            ((stored.provider !== null && state.model.provider !== stored.provider) ||
              (stored.model !== null && state.model.id !== stored.model))) ||
          !state.sessionFile
        )
          throw new SessionError(
            503,
            "runtime_mismatch",
            "Pi did not use the requested session and model selection.",
          );
        let sessionFile: string;
        try {
          sessionFile =
            (await this.#options.files.resolve({ ...stored, piSessionFile: state.sessionFile })) ??
            state.sessionFile;
        } catch {
          throw new SessionError(
            503,
            "runtime_mismatch",
            "Pi did not use a session file inside this Dwell session.",
          );
        }
        if (resumeFile !== undefined && sessionFile !== resumeFile)
          throw new SessionError(
            503,
            "runtime_mismatch",
            "Pi did not reopen the validated saved session file.",
          );
        if (
          resumeFile === undefined &&
          stored.thinkingLevel !== null &&
          state.thinkingLevel !== stored.thinkingLevel &&
          runtime.activeExecution?.source !== "native"
        ) {
          await runtime.setThinkingLevel(stored.thinkingLevel);
          state = await runtime.getState();
        }
        if (
          !state.model ||
          state.sessionId !== stored.piSessionId ||
          !state.sessionFile ||
          (resumeFile === undefined &&
            ((stored.provider !== null && state.model.provider !== stored.provider) ||
              (stored.model !== null && state.model.id !== stored.model)))
        )
          throw new SessionError(503, "runtime_mismatch", "Pi did not restore the saved session.");
        const latest = this.#options.getStored(stored.id);
        const ready: StoredSession = {
          ...latest,
          provider: state.model.provider,
          model: state.model.id,
          thinkingLevel: state.thinkingLevel,
          status: "ready",
          updatedAt: this.#options.now(),
          error: null,
          piSessionFile: sessionFile,
          historyExpected: latest.historyExpected,
        };
        this.#options.catalog.update(ready);
        this.markActivity(stored.id);
        this.#options.onState(stored.id);
        return this.#options.sessionView(ready);
      } catch (error) {
        await runtime.stop();
        this.#detach(stored.id);
        throw error;
      }
    } finally {
      opening?.abandon();
    }
  }

  /** Finalize explicit workspace close after the child has stopped. Idle reclaim never calls this. */
  async closeWorkspace(stored: StoredSession): Promise<SessionInfo> {
    const id = stored.id;
    const pending = this.#options.catalog
      .pendingWorkspaceCloses()
      .find((close) => close.sessionId === id);
    if (pending) {
      this.#finishWorkspaceClose(pending);
      return this.#options.sessionView(this.#options.getStored(id));
    }
    if (!stored.workspaceOpen) return this.#options.sessionView(this.#options.getStored(id));
    if (!this.#options.sourceAccess.managesWorkspace) {
      const closed = this.#options.catalog.setWorkspace(id, null);
      this.#options.onState(id);
      return this.#options.sessionView(closed);
    }
    // Read the final saved boundary only after the child can no longer append.
    const history = await this.#options.history.saved(this.#options.getStored(id), {
      signal: this.#options.shutdownSignal,
      cancelQueuedOnly: true,
    });
    if (history?.incompleteTail)
      throw new SessionError(409, "invalid_history", "The saved session boundary is incomplete.");
    const sessionFile = history ? this.#options.getStored(id).piSessionFile : null;
    const leafId = history?.leafId ?? null;
    const closed = this.#options.catalog.recordWorkspaceClose(id, sessionFile, leafId);
    this.#options.onState(id);
    this.#finishWorkspaceClose({ sessionId: id, sessionFile, leafId });
    return this.#options.sessionView(closed);
  }

  #finishWorkspaceClose(close: WorkspaceClose): void {
    const stored = this.#options.getStored(close.sessionId);
    this.#options.sourceAccess.releaseWorkspace(
      { ...stored, piSessionFile: close.sessionFile },
      close.leafId,
    );
    this.#options.catalog.finishWorkspaceClose(close.sessionId);
  }

  async #holdWorkspace(stored: StoredSession, signal?: AbortSignal): Promise<void> {
    try {
      await this.#options.sourceAccess.holdWorkspace(stored, signal);
    } catch (error) {
      if (error instanceof SourceAccessError)
        throw new SessionError(503, "source_busy", error.message);
      throw error;
    }
  }

  /** Unconfirmed model changes detach first; termination is best-effort. */
  async discard(id: string, runtime: PiProcess): Promise<void> {
    this.#detach(id);
    try {
      await runtime.stop();
    } catch {
      /* Preserve the caller's model or persistence error. */
    }
  }

  async stop(id: string, runtime: PiProcess): Promise<void> {
    await runtime.stop();
    this.#detach(id);
    this.#options.onState(id);
  }

  #detach(id: string): void {
    this.#runtimeObservers.get(id)?.();
    this.#runtimeObservers.delete(id);
    this.#runtimes.delete(id);
  }

  /** Stop all children in parallel; report success per child without detaching observers. */
  stopChildren(): Promise<boolean[]> {
    return Promise.all(
      [...this.#runtimes.values()].map(async (runtime) => {
        try {
          await runtime.stop();
          return true;
        } catch {
          return false;
        }
      }),
    );
  }

  /** Detach only after child exits and active turns have finished settling. */
  clear(): void {
    for (const unobserve of this.#runtimeObservers.values()) unobserve();
    this.#runtimeObservers.clear();
    this.#runtimes.clear();
  }

  markActivity(id: string): void {
    const runtime = this.#runtimes.get(id);
    if (runtime) this.#lastActivityAt.set(runtime, this.#options.now());
  }

  idleSince(id: string, runtime: PiProcess): number | null {
    return runtime.isIdle && !this.#options.hasActiveWork(id)
      ? (this.#lastActivityAt.get(runtime) ?? null)
      : null;
  }

  stopIdleChecks(): void {
    this.#reclamationStopped = true;
    clearTimeout(this.#idleTimer);
  }

  scheduleIdleCheck(): void {
    const timeout = this.#idleTimeoutMs;
    if (timeout === undefined || this.#reclamationStopped) return;
    this.#idleTimer = setTimeout(
      () => {
        void this.#options
          .enqueue(async () => {
            for (const [id, runtime] of this.#runtimes) {
              if (this.#reclamationStopped) break;
              const since = this.idleSince(id, runtime);
              if (
                since !== null &&
                this.#options.now() - since >= timeout &&
                this.#options.getStored(id).workspaceOpen
              )
                await this.stop(id, runtime);
            }
          })
          .catch(() => {
            if (!this.#reclamationStopped)
              console.error(JSON.stringify({ event: "idle_reclamation", status: "failed" }));
          })
          .finally(() => this.scheduleIdleCheck());
      },
      Math.min(timeout, 1000),
    );
    this.#idleTimer.unref();
  }

  #observeRuntime(sessionId: string, runtime: PiProcess): void {
    const unobserveState = runtime.subscribeState(() => {
      this.markActivity(sessionId);
      this.#options.onState(sessionId);
    });
    let nativeWasActiveOnAttach = runtime.activeExecution?.source === "native";
    const unobserveNative = runtime.subscribeNativeExecution((event) => {
      this.markActivity(sessionId);
      this.#options.onNativeExecution(
        sessionId,
        event,
        nativeWasActiveOnAttach && event.type === "started",
      );
      if (event.type === "started") nativeWasActiveOnAttach = false;
    });
    const unobserveRecords = runtime.subscribe(
      (event) => {
        const execution = runtime.activeExecution;
        if (execution?.source === "native")
          this.#options.onNativeRecord(sessionId, execution.executionId, event);
      },
      { interactive: false },
    );
    this.#runtimeObservers.set(sessionId, () => {
      unobserveRecords();
      unobserveNative();
      unobserveState();
      this.#options.onDetach(sessionId, runtime);
    });
  }
}
