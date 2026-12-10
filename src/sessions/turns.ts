import { createHash, randomUUID } from "node:crypto";
import { savedMessageKeys } from "../runtime/message-identity.ts";
import { readSavedHistory, type SavedHistory } from "../runtime/pi-history.ts";
import type { NativeExecutionEvent, PiEntry, PiProcess } from "../runtime/pi-process.ts";
import { RpcCommandError } from "../runtime/pi-rpc.ts";
import type { HistoryPage } from "../shared/history.ts";
import type { ImageContent } from "../shared/images.ts";
import { type NativeExecutionInfo, SESSION_ID, type SessionInfo } from "../shared/sessions.ts";
import { isTurnCreateRequest, type TurnCreateRequest, type TurnInfo } from "../shared/turns.ts";
import type { SessionCatalog, StoredSession, StoredTurn } from "../storage/catalog.ts";
import type { SessionEvents } from "./events.ts";
import { HISTORY_UNAVAILABLE, type HistoryObserver } from "./history-observer.ts";
import type { RuntimePool } from "./runtime-pool.ts";
import { SessionError } from "./session-error.ts";

type TurnCheckpoint = (
  point: "accepted" | "dispatching" | "running" | "settled",
  turn: TurnInfo,
) => Promise<void>;

interface SessionTurnsOptions {
  catalog: SessionCatalog;
  pool: RuntimePool;
  events: SessionEvents;
  history: HistoryObserver;
  now: () => number;
  shutdownSignal: AbortSignal;
  isStopping: () => boolean;
  checkpoint: TurnCheckpoint | undefined;
  getStored: (id: string) => StoredSession;
  sessionView: (stored: StoredSession) => SessionInfo;
  admit: () => void;
  mutate: <T>(operation: () => Promise<T>) => Promise<T>;
  read: <T>(operation: (signal: AbortSignal) => Promise<T>) => Promise<T>;
  trackRead: (read: Promise<unknown>) => void;
  publishState: (id: string, withTurn?: boolean) => void;
}

function turnPayloadIdentity(message: string, images: readonly ImageContent[]): string {
  const hash = createHash("sha256");
  if (images.length === 0) return hash.update(message).digest("hex");
  const canonicalImages = images.map((image) => ({
    type: image.type,
    mimeType: image.mimeType,
    data: image.data,
  }));
  hash.update(JSON.stringify({ version: 1, message, images: canonicalImages }));
  return hash.digest("hex");
}

interface ActiveTurn {
  sessionId: string;
  runId: string;
  done: Promise<void>;
  historyAbort: AbortController;
  runtime?: PiProcess;
  dispatched: boolean;
  abort?: Promise<void>;
  abortFailed: boolean;
  historyMaterialized: boolean;
}

interface HistoryIdentity {
  known: boolean;
  counts: Map<string, number>;
}

interface NativeExecutionRecord {
  info: NativeExecutionInfo;
  /** Full assistant identity counts captured immediately before this execution, when known. */
  messageBaseline?: Map<string, number>;
  expectedMessageKeys?: string[];
  coverageBlocked: boolean;
  coverageFromFile: boolean;
  settledLeafId?: string;
  abort?: Promise<void>;
}

interface NativeStateRefreshRequest {
  runtime: PiProcess;
  executionId: string;
}

interface NativeStateRefresh {
  pending: NativeStateRefreshRequest | undefined;
  promise: Promise<void>;
}

function isMessageAfterBaseline(key: string, baseline: ReadonlyMap<string, number>): boolean {
  const separator = key.lastIndexOf(":");
  if (separator < 0) return false;
  const digest = key.slice(0, separator);
  const occurrence = Number(key.slice(separator + 1));
  return (
    /^[a-f0-9]{64}$/.test(digest) &&
    Number.isSafeInteger(occurrence) &&
    occurrence > (baseline.get(digest) ?? 0)
  );
}

function messageKeysAfterBaseline(
  entries: readonly PiEntry[],
  baseline: ReadonlyMap<string, number>,
): string[] | undefined {
  const keys = [...savedMessageKeys(entries).keys.values()].filter((key) =>
    isMessageAfterBaseline(key, baseline),
  );
  return keys.length <= 1024 ? keys : undefined;
}

function messageKeyDelta(
  baseline: ReadonlyMap<string, number>,
  finalCounts: ReadonlyMap<string, number>,
): string[] | undefined {
  const keys: string[] = [];
  for (const [digest, finalCount] of finalCounts) {
    const first = (baseline.get(digest) ?? 0) + 1;
    if (finalCount < first - 1 || finalCount - first + 1 + keys.length > 1024) return undefined;
    for (let occurrence = first; occurrence <= finalCount; occurrence += 1)
      keys.push(`${digest}:${occurrence}`);
  }
  return keys;
}

function turnView(turn: StoredTurn): TurnInfo {
  const { payloadIdentity: _identity, ...view } = turn;
  return view;
}

function active(turn: TurnInfo): boolean {
  return ["accepted", "dispatching", "running"].includes(turn.status);
}

function truncateUtf8(value: string, maxBytes: number): string {
  let bytes = 0;
  let result = "";
  for (const character of value) {
    const size = Buffer.byteLength(character, "utf8");
    if (bytes + size > maxBytes) break;
    bytes += size;
    result += character;
  }
  return result;
}

/** Owns the session's durable Dwell turns, process-local native executions, and their history coverage. */
export class SessionTurns {
  readonly #options: SessionTurnsOptions;
  readonly #historyIdentity = new Map<string, HistoryIdentity>();
  readonly #nativeExecutions = new Map<string, NativeExecutionRecord>();
  readonly #nativeStateRefreshes = new Map<string, NativeStateRefresh>();
  readonly #turns = new Map<string, ActiveTurn>();
  readonly #storageFaults = new Set<string>();
  readonly #nativeRefreshes = new Set<Promise<void>>();

  constructor(options: SessionTurnsOptions) {
    this.#options = options;
  }

  static recoverInterrupted(catalog: SessionCatalog, now: number): void {
    const interrupted = catalog.interruptTurns(now);
    if (interrupted > 0) {
      console.error(
        JSON.stringify({ event: "turn_recovery", status: "interrupted", count: interrupted }),
      );
    }
  }

  get hasActiveTurns(): boolean {
    return this.#turns.size > 0;
  }

  hasActiveTurn(id: string): boolean {
    return this.#turns.has(id);
  }

  hasActiveWork(id: string): boolean {
    return this.#turns.has(id) || this.#nativeExecutions.get(id)?.info.status === "running";
  }

  hasStorageFault(id: string): boolean {
    return this.#storageFaults.has(id);
  }

  checkStorage(id: string): void {
    if (this.#storageFaults.has(id))
      throw new SessionError(
        503,
        "storage_unavailable",
        "Turn state could not be saved. Restart the host after repairing storage; execution will not be replayed.",
      );
  }

  recordStorageFault(id: string): void {
    if (this.#storageFaults.has(id)) return;
    this.#storageFaults.add(id);
    console.error(
      JSON.stringify({
        event: "session_storage_error",
        code: "storage_unavailable",
        sessionId: id,
      }),
    );
    this.#options.events.fail(
      id,
      "storage_unavailable",
      "Durable state could not be saved. Execution will not be replayed; repair storage and restart the host.",
    );
  }

  summary(id: string): Pick<SessionInfo, "nativeExecution" | "activeTurnId" | "latestTurnId"> {
    return {
      nativeExecution: this.#nativeExecutions.get(id)?.info ?? null,
      activeTurnId:
        this.#turns.get(id)?.runId ?? this.#options.catalog.activeTurn(id)?.runId ?? null,
      latestTurnId: this.#options.catalog.latestTurn(id)?.runId ?? null,
    };
  }

  snapshots(
    id: string,
    activeTurnId: string | null,
  ): { current: TurnInfo | null; latest: TurnInfo | null } {
    const current = activeTurnId ? this.#options.catalog.getTurn(id, activeTurnId) : undefined;
    const latest = this.#options.catalog.latestTurn(id);
    return {
      current: current ? turnView(current) : null,
      latest: latest ? turnView(latest) : null,
    };
  }

  submitTurn(
    id: string,
    request: TurnCreateRequest,
  ): Promise<{ turn: TurnInfo; created: boolean }> {
    return this.#options.mutate(async () => {
      this.#options.getStored(id);
      if (!isTurnCreateRequest(request))
        throw new SessionError(
          400,
          "invalid_input",
          "Provide a request UUID and message text or supported images (no slash commands).",
        );
      const images = request.images ?? [];
      const identity = turnPayloadIdentity(request.message, images);
      const existing = this.#options.catalog.findTurnRequest(id, request.requestId);
      if (existing) {
        if (existing.payloadIdentity !== identity)
          throw new SessionError(
            409,
            "request_conflict",
            "This request ID was used with different content.",
          );
        this.checkStorage(id);
        return { turn: turnView(existing), created: false };
      }
      this.checkStorage(id);
      if (this.#turns.has(id) || this.#options.catalog.activeTurn(id))
        throw new SessionError(409, "session_busy", "The session is busy with another turn.");
      const runtime = this.#options.pool.get(id);
      const native = this.#nativeExecutions.get(id);
      if (runtime?.activeExecution?.source === "native" || native?.info.status === "running")
        throw new SessionError(409, "session_busy", "The session is busy with native Pi work.");
      this.#options.pool.configuration();
      const now = this.#options.now();
      const turn: StoredTurn = {
        runId: randomUUID(),
        sessionId: id,
        requestId: request.requestId,
        payloadIdentity: identity,
        status: "accepted",
        cancellationRequested: false,
        createdAt: now,
        updatedAt: now,
        error: null,
        entryIds: [],
      };
      this.#options.catalog.insertTurn(turn);
      // A new durable turn becomes the selected live result; the previous native run
      // remains only in Pi's saved transcript and is never relabeled as this turn.
      this.#nativeExecutions.delete(id);
      let finish!: () => void;
      const done = new Promise<void>((resolve) => {
        finish = resolve;
      });
      const slot: ActiveTurn = {
        sessionId: id,
        runId: turn.runId,
        done,
        historyAbort: new AbortController(),
        dispatched: false,
        abortFailed: false,
        historyMaterialized: this.#options.getStored(id).historyExpected,
      };
      this.#turns.set(id, slot);
      this.#options.pool.markActivity(id);
      this.#options.publishState(id, true);
      setImmediate(() => {
        void this.#executeTurn(slot, request.message, images)
          .catch(() => {
            this.recordStorageFault(id);
          })
          .finally(finish);
      });
      return { turn: turnView(turn), created: true };
    });
  }

  getTurn(id: string, runId: string): TurnInfo {
    this.#options.admit();
    this.checkStorage(id);
    return turnView(this.#storedTurn(id, runId));
  }

  getTurnResult(id: string, runId: string): Promise<{ runId: string; entries: PiEntry[] }> {
    return this.#options.read(async (signal) => {
      this.checkStorage(id);
      const turn = this.#storedTurn(id, runId);
      if (active(turn))
        throw new SessionError(409, "turn_pending", "The turn has not settled yet.");
      if (!turn.entryIds.length) {
        if (turn.status === "completed") return { runId, entries: [] };
        throw new SessionError(410, "result_unavailable", "Saved turn result is unavailable.");
      }
      const stored = this.#options.getStored(id);
      const checked = await this.#options.history.check(stored, (file) =>
        readSavedHistory({
          file,
          piSessionId: stored.piSessionId,
          directory: stored.directory,
          signal,
          cancelQueuedOnly: true,
        }),
      );
      if (checked.state !== "readable")
        throw new SessionError(410, "result_unavailable", "Saved turn result is unavailable.");
      const { entries } = checked.value;
      const byId = new Map(entries.map((entry) => [entry.id, entry]));
      const selected: PiEntry[] = [];
      for (const entryId of turn.entryIds) {
        const entry = byId.get(entryId);
        if (!entry)
          throw new SessionError(410, "result_unavailable", "Saved turn entries are unavailable.");
        selected.push(entry);
      }
      let serialized: string;
      try {
        serialized = JSON.stringify(selected);
      } catch (error) {
        if (!(error instanceof RangeError)) throw error;
        throw new SessionError(
          413,
          "result_limit",
          "Saved result is too deeply nested; use paginated history.",
        );
      }
      if (Buffer.byteLength(serialized) > 8 * 1024 * 1024)
        throw new SessionError(
          413,
          "result_limit",
          "Saved result exceeds the response limit; use paginated history.",
        );
      return { runId, entries: selected };
    });
  }

  async abortTurn(id: string, runId: string): Promise<TurnInfo> {
    this.#options.admit();
    const slot = this.#turns.get(id);
    try {
      this.checkStorage(id);
      const turn = this.#storedTurn(id, runId);
      if (!active(turn)) return turnView(turn);
      if (!slot || slot.runId !== runId)
        throw new SessionError(409, "turn_interrupted", "The turn has no live execution owner.");
      this.#writeTurn({
        ...turn,
        cancellationRequested: true,
        status: slot.dispatched ? turn.status : "aborted",
        updatedAt: this.#options.now(),
      });
      if (slot.dispatched) await this.#abortRuntime(slot);
      else slot.historyAbort.abort();
      return turnView(this.#storedTurn(id, runId));
    } catch (error) {
      // Persistence failure must not strand work behind a now-unusable cancel endpoint.
      if (
        slot?.runId === runId &&
        (!(error instanceof SessionError) || error.code === "storage_unavailable")
      ) {
        this.recordStorageFault(id);
        try {
          await slot.runtime?.stop();
        } catch {
          /* Preserve the storage error. */
        }
      }
      throw error;
    }
  }

  async abortNativeExecution(id: string, executionId: string): Promise<SessionInfo> {
    this.#options.admit();
    this.#options.getStored(id);
    if (!SESSION_ID.test(executionId))
      throw new SessionError(400, "invalid_input", "Invalid native execution ID.");
    const record = this.#nativeExecutions.get(id);
    if (!record || record.info.id !== executionId)
      throw new SessionError(
        409,
        "native_execution_stale",
        "This native execution is no longer the current session execution.",
      );
    if (record.info.status !== "running")
      return this.#options.sessionView(this.#options.getStored(id));

    const runtime = this.#options.pool.get(id);
    const current = runtime?.activeExecution;
    if (!runtime || current?.source !== "native" || current.executionId !== executionId) {
      if (record.info.status !== "running")
        return this.#options.sessionView(this.#options.getStored(id));
      throw new SessionError(
        409,
        "native_execution_stale",
        "This native execution is no longer active in Pi.",
      );
    }

    record.abort ??= (async () => {
      try {
        await runtime.abort();
      } catch {
        try {
          await runtime.stop();
        } catch {
          throw new SessionError(
            503,
            "native_abort_failed",
            "Pi could not stop the native execution reliably.",
          );
        }
      }
    })();
    await record.abort;
    return this.#options.sessionView(this.#options.getStored(id));
  }

  #storedTurn(id: string, runId: string): StoredTurn {
    this.#options.getStored(id);
    if (!SESSION_ID.test(runId)) throw new SessionError(400, "invalid_input", "Invalid run ID.");
    const turn = this.#options.catalog.getTurn(id, runId);
    if (!turn) throw new SessionError(404, "turn_not_found", "Unknown turn in this session.");
    return turn;
  }

  #writeTurn(turn: StoredTurn): void {
    try {
      this.#options.catalog.updateTurn(turn);
      if (turn.status === "failed" || turn.status === "interrupted") {
        const code = turn.error?.code ?? "unknown";
        console.error(
          JSON.stringify({
            event: "turn_error",
            status: turn.status,
            code: [
              "execution_rejected",
              "outcome_unknown",
              "provider_error",
              "history_busy",
              "source_busy",
              "history_unavailable",
              "invalid_history",
              "storage_unavailable",
              "runtime_unavailable",
              "runtime_mismatch",
            ].includes(code)
              ? code
              : "unclassified",
            sessionId: turn.sessionId,
            runId: turn.runId,
          }),
        );
      }
      this.#options.publishState(turn.sessionId, true);
    } catch {
      this.recordStorageFault(turn.sessionId);
      throw new SessionError(
        503,
        "storage_unavailable",
        "Turn state could not be saved. Execution will not be replayed.",
      );
    }
  }

  #abortRuntime(slot: ActiveTurn): Promise<void> {
    if (slot.abort) return slot.abort;
    slot.abort = (async () => {
      try {
        await slot.runtime?.abort();
      } catch {
        slot.abortFailed = true;
        await slot.runtime?.stop();
      }
    })();
    // Observe immediately, including when shutdown requests cancellation without awaiting it.
    void slot.abort.catch(() => {});
    return slot.abort;
  }

  async #executeTurn(
    slot: ActiveTurn,
    message: string,
    images: readonly ImageContent[],
  ): Promise<void> {
    const id = slot.sessionId;
    let markedHistory = false;
    let historyWasExpected = false;
    let checkingSettledHistory = false;
    let unobserve: (() => void) | undefined;
    try {
      await this.#options.checkpoint?.("accepted", turnView(this.#storedTurn(id, slot.runId)));
      this.checkStorage(id);
      const accepted = this.#storedTurn(id, slot.runId);
      if (!active(accepted)) return;
      if (this.#options.isStopping()) {
        this.#writeTurn({
          ...accepted,
          cancellationRequested: true,
          status: "aborted",
          updatedAt: this.#options.now(),
        });
        return;
      }
      const historySignal = AbortSignal.any([
        this.#options.shutdownSignal,
        slot.historyAbort.signal,
      ]);
      await this.#options.mutate(() =>
        this.#options.pool.open(this.#options.getStored(id), { signal: historySignal }),
      );
      const runtime = this.#options.pool.get(id);
      if (!runtime)
        throw new SessionError(503, "runtime_unavailable", "Pi runtime is unavailable.");
      slot.runtime = runtime;
      this.checkStorage(id);
      const source = this.#options.getStored(id);
      if (images.length > 0 && !(await runtime.supportsImages()))
        throw new SessionError(
          400,
          "unsupported_image_model",
          "The selected Pi model does not accept image input.",
        );
      const historyBefore = await this.#options.history.saved(source, { signal: historySignal });
      const savedBefore = historyBefore?.entries ?? [];
      const identityBefore = this.#identityForHistory(historyBefore);
      this.#historyIdentity.set(id, identityBefore);
      const before = new Set(savedBefore.map((entry) => entry.id));
      let turn = this.#storedTurn(id, slot.runId);
      if (!active(turn)) return;
      const stored = this.#options.getStored(id);
      historyWasExpected = stored.historyExpected;
      turn = { ...turn, status: "dispatching", updatedAt: this.#options.now() };
      this.#options.catalog.markTurnDispatching(turn, {
        ...stored,
        historyExpected: true,
        updatedAt: this.#options.now(),
      });
      markedHistory = true;
      this.#options.publishState(id, true);
      await this.#options.checkpoint?.("dispatching", turnView(turn));
      turn = this.#storedTurn(id, slot.runId);
      this.checkStorage(id);
      if (!active(turn)) return;
      if (this.#options.isStopping() || turn.cancellationRequested) {
        this.#writeTurn({
          ...turn,
          status: "aborted",
          cancellationRequested: true,
          updatedAt: this.#options.now(),
        });
        return;
      }
      this.#options.events.beginTurn(id, slot.runId, identityBefore.counts, identityBefore.known);
      unobserve = runtime.subscribe(
        (event) => {
          this.#options.events.observe(id, slot.runId, event);
        },
        { interactive: false },
      );
      const run = runtime.startRun(message, images);
      slot.dispatched = true;
      const disposition = await run.accepted;
      if (disposition === "handled") {
        unobserve?.();
        unobserve = undefined;
      }
      if (disposition === "started") {
        this.#writeTurn({
          ...this.#storedTurn(id, slot.runId),
          status: "running",
          updatedAt: this.#options.now(),
        });
        await this.#options.checkpoint?.("running", turnView(this.#storedTurn(id, slot.runId)));
      }
      const result = await run.settled;
      await this.#options.checkpoint?.("settled", turnView(this.#storedTurn(id, slot.runId)));
      if (slot.abort) await slot.abort;
      if (slot.abortFailed) throw new Error("Cancellation outcome is uncertain.");
      if (result.outcome === "handled") {
        await this.#completeHandledTurn(id, slot.runId, runtime, before, historyWasExpected);
        return;
      }
      checkingSettledHistory = true;
      const historyAfter = await this.#options.history.remember(
        this.#options.getStored(id),
        runtime,
      );
      checkingSettledHistory = false;
      if (historyAfter.state !== "readable")
        throw new SessionError(410, "history_unavailable", HISTORY_UNAVAILABLE);
      const savedAfter = historyAfter.value.entries;
      this.#historyIdentity.set(id, this.#identityForHistory(historyAfter.value));
      const entries = savedAfter.filter((entry) => !before.has(entry.id));
      this.#writeTurn({
        ...this.#storedTurn(id, slot.runId),
        status: result.outcome,
        entryIds: entries.map((entry) => entry.id),
        updatedAt: this.#options.now(),
        error:
          result.outcome === "failed"
            ? { code: "provider_error", message: result.error ?? "Pi execution failed." }
            : null,
      });
    } catch (error) {
      const rejectedPrompt = error instanceof RpcCommandError && error.command === "prompt";
      const historyBusy =
        checkingSettledHistory &&
        error instanceof SessionError &&
        (error.code === "history_busy" || error.code === "source_busy");
      if (historyBusy) this.#historyIdentity.delete(id); // The pre-turn baseline is no longer current.
      try {
        const turn = this.#storedTurn(id, slot.runId);
        const shutdownBeforeDispatch = this.#options.isStopping() && !slot.dispatched;
        if (active(turn))
          this.#writeTurn({
            ...turn,
            status: shutdownBeforeDispatch
              ? "aborted"
              : slot.dispatched && !rejectedPrompt
                ? "interrupted"
                : "failed",
            cancellationRequested: shutdownBeforeDispatch ? true : turn.cancellationRequested,
            updatedAt: this.#options.now(),
            error: shutdownBeforeDispatch
              ? null
              : {
                  code:
                    error instanceof SessionError
                      ? error.code
                      : slot.dispatched && !rejectedPrompt
                        ? "outcome_unknown"
                        : "execution_rejected",
                  message: historyBusy
                    ? "Pi finished, but saved turn entries could not be verified. The prompt was not replayed."
                    : error instanceof SessionError
                      ? error.message
                      : "Execution did not complete reliably. No automatic retry was performed.",
                },
          });
      } catch {
        this.recordStorageFault(id);
      }
      // The ledger still reports unverified settlement, but read contention cannot damage Pi.
      if ((slot.dispatched && !historyBusy) || this.#storageFaults.has(id)) {
        try {
          await slot.runtime?.stop();
        } catch {
          /* Slot remains held through cleanup. */
        }
      }
    } finally {
      // A known cancellation before sending cannot have created a new transcript.
      if (markedHistory && !slot.dispatched && !historyWasExpected) {
        try {
          this.#options.catalog.update({
            ...this.#options.getStored(id),
            historyExpected: false,
            updatedAt: this.#options.now(),
          });
        } catch {
          this.recordStorageFault(id);
        }
      }
      if (slot.abort) {
        try {
          await slot.abort;
        } catch {
          /* The runtime is already being stopped. */
        }
      }
      unobserve?.();
      if (this.#turns.get(id) === slot) this.#turns.delete(id);
      this.#options.pool.markActivity(id);
      this.#options.events.endTurn(id, slot.runId);
      this.#options.publishState(id, true);
    }
  }

  async #completeHandledTurn(
    sessionId: string,
    runId: string,
    runtime: PiProcess,
    before: ReadonlySet<string>,
    historyWasExpected: boolean,
  ): Promise<void> {
    const state = await runtime.getState();
    const latest = this.#options.getStored(sessionId);
    if (state.sessionId !== latest.piSessionId)
      throw new SessionError(503, "runtime_mismatch", "Pi returned a different session state.");
    const sessionFile = state.sessionFile ?? latest.piSessionFile;
    const withState: StoredSession = {
      ...latest,
      piSessionFile: sessionFile,
      provider: state.model?.provider ?? latest.provider,
      model: state.model?.id ?? latest.model,
      thinkingLevel: state.thinkingLevel,
    };
    const checked = await this.#options.history.check(
      { ...withState, historyExpected: historyWasExpected },
      (file) =>
        readSavedHistory({
          file,
          piSessionId: withState.piSessionId,
          directory: withState.directory,
          signal: this.#options.shutdownSignal,
          cancelQueuedOnly: true,
        }),
    );
    if (checked.state === "missing")
      throw new SessionError(410, "history_unavailable", HISTORY_UNAVAILABLE);
    const history = checked.state === "readable" ? checked.value : undefined;
    const entries = history?.entries.filter((entry) => !before.has(entry.id)) ?? [];
    try {
      this.#options.catalog.update({
        ...this.#options.getStored(sessionId),
        piSessionFile: sessionFile,
        historyExpected: historyWasExpected,
        provider: withState.provider,
        model: withState.model,
        thinkingLevel: withState.thinkingLevel,
        error: null,
        updatedAt: this.#options.now(),
      });
    } catch {
      this.recordStorageFault(sessionId);
      throw new SessionError(
        503,
        "storage_unavailable",
        "Handled session state could not be saved.",
      );
    }
    this.#historyIdentity.set(sessionId, this.#identityForHistory(history));
    this.#writeTurn({
      ...this.#storedTurn(sessionId, runId),
      status: "completed",
      entryIds: entries.map((entry) => entry.id),
      updatedAt: this.#options.now(),
      error: null,
    });
  }

  /** Cancel undispatched work before waking queued operations. Returns true on failure. */
  cancelUndispatchedForShutdown(): boolean {
    let failed = false;
    for (const slot of this.#turns.values()) {
      if (slot.dispatched) continue;
      try {
        const turn = this.#storedTurn(slot.sessionId, slot.runId);
        if (active(turn))
          this.#writeTurn({
            ...turn,
            cancellationRequested: true,
            status: "aborted",
            updatedAt: this.#options.now(),
          });
        slot.historyAbort.abort();
      } catch {
        failed = true;
        slot.historyAbort.abort();
      }
    }
    return failed;
  }

  /** After the mutation queue drains, request cancellation and capture the same slots to await after child shutdown. */
  cancelRemainingForShutdown(): { failed: boolean; settlements: Promise<void>[] } {
    let failed = false;
    const slots = [...this.#turns.values()];
    for (const slot of slots) {
      try {
        const turn = this.#storedTurn(slot.sessionId, slot.runId);
        if (active(turn))
          this.#writeTurn({
            ...turn,
            cancellationRequested: true,
            status: slot.dispatched ? turn.status : "aborted",
            updatedAt: this.#options.now(),
          });
        if (slot.dispatched) void this.#abortRuntime(slot).catch(() => {});
      } catch {
        failed = true;
      }
    }
    return { failed, settlements: slots.map((slot) => slot.done) };
  }

  pendingNativeRefreshes(): IterableIterator<Promise<void>> {
    return this.#nativeRefreshes.values();
  }

  prepareHistory(id: string, history: SavedHistory | undefined): () => void {
    const identity = this.#identityForHistory(history);
    return () => this.#historyIdentity.set(id, identity);
  }

  invalidateHistory(sessionId: string): void {
    this.#historyIdentity.delete(sessionId);
    this.#nativeExecutions.delete(sessionId);
    this.#nativeStateRefreshes.delete(sessionId);
  }

  /** Capture the slot at read admission; a later turn must not inherit this observation. */
  observePendingHistory(id: string): { pending: boolean; markMaterialized: () => void } {
    const slot = this.#turns.get(id);
    const pending =
      slot !== undefined && !slot.historyMaterialized && active(this.#storedTurn(id, slot.runId));
    return {
      pending,
      markMaterialized: () => {
        if (slot) slot.historyMaterialized = true;
      },
    };
  }

  reconcileHistory(
    id: string,
    history: SavedHistory,
    branchIds: ReadonlySet<string>,
  ): Pick<HistoryPage, "coveredTurnId" | "coveredNativeExecutionId"> {
    const latest = this.#options.catalog.latestTurn(id);
    const covered =
      !this.#storageFaults.has(id) &&
      latest &&
      !active(latest) &&
      latest.entryIds.length > 0 &&
      latest.entryIds.every((entryId) => branchIds.has(entryId));
    const native = this.#nativeExecutions.get(id);
    if (
      native &&
      native.info.status !== "running" &&
      !native.coverageBlocked &&
      native.expectedMessageKeys === undefined &&
      native.messageBaseline &&
      !history.incompleteTail
    ) {
      const expected = messageKeysAfterBaseline(history.entries, native.messageBaseline);
      if (expected === undefined) native.coverageBlocked = true;
      else {
        native.expectedMessageKeys = expected;
        native.coverageBlocked = expected.length === 0;
        delete native.messageBaseline;
      }
    }
    const savedMessageKeyEntries = savedMessageKeys(history.entries).keys;
    const branchMessageKeys = new Set(
      [...savedMessageKeyEntries]
        .filter(([entryId]) => branchIds.has(entryId))
        .map(([, key]) => key),
    );
    if (
      native &&
      native.info.status !== "running" &&
      !native.coverageBlocked &&
      native.expectedMessageKeys !== undefined &&
      native.expectedMessageKeys.length > 0 &&
      !history.incompleteTail &&
      native.expectedMessageKeys.every((key) => branchMessageKeys.has(key)) &&
      history.leafId !== null
    ) {
      native.settledLeafId = history.leafId;
      delete native.expectedMessageKeys;
      delete native.messageBaseline;
    }
    const coveredNative =
      !this.#storageFaults.has(id) &&
      native &&
      native.info.status !== "running" &&
      !history.incompleteTail &&
      native.settledLeafId !== undefined &&
      branchIds.has(native.settledLeafId);
    if (
      native?.info.status !== "running" &&
      !history.incompleteTail &&
      this.#options.pool.isObserved(id)
    )
      this.#historyIdentity.set(id, this.#identityForHistory(history));
    return {
      coveredTurnId: covered && latest ? latest.runId : null,
      ...(coveredNative && native ? { coveredNativeExecutionId: native.info.id } : {}),
    };
  }

  refreshNativeHistoryBeforeClose(id: string, history: SavedHistory): Promise<void> | undefined {
    const native = this.#nativeExecutions.get(id);
    if (native && native.info.status !== "running" && native.messageBaseline)
      return this.#refreshNativeHistory(id, native.info.id, history);
    return undefined;
  }

  #identityForEntries(entries: readonly PiEntry[]): HistoryIdentity {
    const { counts } = savedMessageKeys(entries);
    return { known: true, counts };
  }

  #identityForHistory(history: SavedHistory | undefined): HistoryIdentity {
    if (!history) return { known: true, counts: new Map() };
    if (history.incompleteTail) return { known: false, counts: new Map() };
    return this.#identityForEntries(history.entries);
  }

  detachRuntimeObservation(sessionId: string, runtime: PiProcess): void {
    if (this.#options.pool.get(sessionId) === runtime) this.#historyIdentity.delete(sessionId);
    const native = this.#nativeExecutions.get(sessionId);
    if (native?.info.status !== "running" && native?.messageBaseline) {
      native.coverageBlocked = true;
      delete native.messageBaseline;
    }
  }

  nativeExecutionEvent(sessionId: string, event: NativeExecutionEvent, startedLate: boolean): void {
    if (event.type === "started") {
      const current = this.#nativeExecutions.get(sessionId);
      if (current?.info.id === event.executionId && current.info.status === "running") return;
      const identity = this.#historyIdentity.get(sessionId);
      const record: NativeExecutionRecord = {
        info: { id: event.executionId, status: "running", error: null },
        coverageBlocked: !identity?.known,
        coverageFromFile: startedLate,
        ...(identity?.known ? { messageBaseline: new Map(identity.counts) } : {}),
      };
      this.#nativeExecutions.set(sessionId, record);
      const observedBaseline = this.#options.events.beginNativeExecution(
        sessionId,
        event.executionId,
        identity?.known ? identity.counts : undefined,
      );
      if (observedBaseline) {
        if (observedBaseline.messageIdentityKnown) {
          record.messageBaseline = observedBaseline.messageCounts;
          record.coverageBlocked = false;
        } else {
          delete record.messageBaseline;
          record.coverageBlocked = true;
        }
      } else if (this.#turns.has(sessionId)) {
        delete record.messageBaseline;
        record.coverageBlocked = true;
      }
      this.#options.publishState(sessionId);
      return;
    }

    let record = this.#nativeExecutions.get(sessionId);
    if (!record || record.info.id !== event.executionId) {
      const identity = this.#historyIdentity.get(sessionId);
      record = {
        info: { id: event.executionId, status: "running", error: null },
        coverageBlocked: !identity?.known,
        coverageFromFile: true,
        ...(identity?.known ? { messageBaseline: new Map(identity.counts) } : {}),
      };
      this.#nativeExecutions.set(sessionId, record);
    }
    if (record.info.status !== "running") return;

    const error = event.result.error;
    record.info = {
      id: event.executionId,
      status: event.result.outcome,
      error: error === undefined ? null : truncateUtf8(error, 2048),
    };
    this.#options.publishState(sessionId);
    const liveBaseline = this.#options.events.endNativeExecution(sessionId, event.executionId);
    if (liveBaseline && !record.coverageFromFile) {
      if (
        !record.messageBaseline ||
        !liveBaseline.messageIdentityKnown ||
        liveBaseline.unidentifiedMessages > 0
      ) {
        record.coverageBlocked = true;
        delete record.messageBaseline;
      } else {
        const expected = messageKeyDelta(record.messageBaseline, liveBaseline.messageCounts);
        if (expected === undefined || expected.length === 0) record.coverageBlocked = true;
        else record.expectedMessageKeys = expected;
        record.coverageFromFile = false;
        delete record.messageBaseline;
      }
    }
    if (liveBaseline?.messageIdentityKnown) {
      this.#historyIdentity.set(sessionId, {
        known: true,
        counts: liveBaseline.messageCounts,
      });
    }
    const refresh = this.#refreshNativeHistory(sessionId, event.executionId);
    this.#options.trackRead(refresh);
    const runtime = this.#options.pool.get(sessionId);
    if (runtime) this.#scheduleNativeStateRefresh(sessionId, event.executionId, runtime);
  }

  async #refreshNativeHistory(
    sessionId: string,
    executionId: string,
    snapshot?: SavedHistory,
  ): Promise<void> {
    const history =
      snapshot ??
      (await this.#options.history.saved(this.#options.getStored(sessionId), {
        signal: this.#options.shutdownSignal,
        cancelQueuedOnly: true,
      }));
    const record = this.#nativeExecutions.get(sessionId);
    if (record?.info.id !== executionId || record.info.status === "running") return;
    if (!this.#options.pool.isObserved(sessionId)) return;
    if (
      history &&
      !history.incompleteTail &&
      !record.coverageBlocked &&
      record.expectedMessageKeys === undefined &&
      record.messageBaseline
    ) {
      const expected = messageKeysAfterBaseline(history.entries, record.messageBaseline);
      if (expected === undefined || expected.length === 0) record.coverageBlocked = true;
      else record.expectedMessageKeys = expected;
      record.coverageFromFile = false;
      delete record.messageBaseline;
    }
    if (history && !history.incompleteTail)
      this.#historyIdentity.set(sessionId, this.#identityForHistory(history));
  }

  #scheduleNativeStateRefresh(sessionId: string, executionId: string, runtime: PiProcess): void {
    const current = this.#nativeStateRefreshes.get(sessionId);
    if (current) {
      current.pending = { runtime, executionId };
      return;
    }

    const refresh: NativeStateRefresh = { pending: undefined, promise: Promise.resolve() };
    const run = async (): Promise<void> => {
      let request: NativeStateRefreshRequest | undefined = { runtime, executionId };
      while (request) {
        await this.#refreshNativeSessionState(sessionId, request.executionId, request.runtime);
        request = refresh.pending;
        refresh.pending = undefined;
      }
    };
    refresh.promise = run()
      .catch(() => {})
      .finally(() => {
        if (this.#nativeStateRefreshes.get(sessionId) === refresh)
          this.#nativeStateRefreshes.delete(sessionId);
      });
    this.#nativeStateRefreshes.set(sessionId, refresh);
    this.#nativeRefreshes.add(refresh.promise);
    void refresh.promise.then(
      () => this.#nativeRefreshes.delete(refresh.promise),
      () => this.#nativeRefreshes.delete(refresh.promise),
    );
  }

  async #refreshNativeSessionState(
    sessionId: string,
    executionId: string,
    runtime: PiProcess,
  ): Promise<void> {
    const before = this.#nativeExecutions.get(sessionId);
    if (before?.info.id !== executionId || before.info.status === "running") return;
    try {
      const storedBefore = this.#options.getStored(sessionId);
      const state = await runtime.getState();
      const current = this.#nativeExecutions.get(sessionId);
      if (
        !this.#options.pool.isObserved(sessionId, runtime) ||
        current?.info.id !== executionId ||
        current.info.status === "running"
      )
        return;
      const stored = this.#options.getStored(sessionId);
      if (
        state.sessionId !== stored.piSessionId ||
        !state.model ||
        stored.provider !== storedBefore.provider ||
        stored.model !== storedBefore.model ||
        stored.thinkingLevel !== storedBefore.thinkingLevel
      )
        return;
      if (
        state.model.provider === stored.provider &&
        state.model.id === stored.model &&
        state.thinkingLevel === stored.thinkingLevel
      )
        return;
      try {
        this.#options.catalog.update({
          ...stored,
          provider: state.model.provider,
          model: state.model.id,
          thinkingLevel: state.thinkingLevel,
          updatedAt: this.#options.now(),
        });
      } catch {
        this.recordStorageFault(sessionId);
        return;
      }
      this.#options.publishState(sessionId);
    } catch {
      /* Native state observation does not change the execution's settled outcome. */
    }
  }
}
