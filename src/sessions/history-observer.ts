import { HistoryReadError, readSavedHistory, type SavedHistory } from "../runtime/pi-history.ts";
import { HistoryReadBudgetError } from "../runtime/pi-history-budget.ts";
import type { PiProcess } from "../runtime/pi-process.ts";
import type { HistoryCheck, HistoryCheckState } from "../shared/sessions.ts";
import type { SessionCatalog, StoredSession } from "../storage/catalog.ts";
import { SessionFileError, type SessionFiles } from "./files.ts";
import { SessionError } from "./session-error.ts";
import {
  type MissingSourceObservation,
  type SessionSourceAccess,
  SourceAccessError,
} from "./source-access.ts";

export const HISTORY_UNAVAILABLE = "Saved session history is unavailable.";

export type HistoryObservationCheckpoint = (
  state: HistoryCheckState | "runtime-state-read",
) => Promise<void>;

type CheckedHistory<T> =
  | { file: string; state: "readable"; value: T }
  | { file: undefined; state: "missing" | "not-created"; value: undefined };

interface HistoryObserverOptions {
  catalog: Pick<SessionCatalog, "sourceObservation" | "recordHistoryCheck">;
  files: SessionFiles;
  sourceAccess: Pick<SessionSourceAccess, "read" | "missing">;
  getStored: (id: string) => StoredSession;
  now: () => number;
  shutdownSignal: AbortSignal;
  checkpoint: HistoryObservationCheckpoint | undefined;
  onRetired: (id: string) => void;
  onObservation: (id: string) => void;
  onStorageFault: (id: string) => void;
}

/** Resolves saved history under source access and records observations in sequence order. */
export class HistoryObserver {
  readonly #options: HistoryObserverOptions;
  readonly #checkSequences = new Map<string, number>();
  readonly #savedSequences = new Map<string, number>();

  constructor(options: HistoryObserverOptions) {
    this.#options = options;
  }

  async check<T>(
    stored: StoredSession,
    read: (file: string) => Promise<T>,
    allowPendingCreation = false,
  ): Promise<CheckedHistory<T>> {
    const sequence = (this.#checkSequences.get(stored.id) ?? 0) + 1;
    this.#checkSequences.set(stored.id, sequence);
    const latest = this.#options.getStored(stored.id);
    const current = {
      ...latest,
      piSessionFile: stored.piSessionFile,
      historyExpected: stored.historyExpected,
      historyCheck: latest.historyCheck,
    };

    let file: string | undefined;
    try {
      file = await this.#options.files.resolve(current);
    } catch (error) {
      if (error instanceof SessionFileError) {
        await this.#recordHistoryCheck(current, sequence, "invalid");
        throw new SessionError(409, "invalid_history", error.message);
      }
      throw error;
    }
    if (file === undefined) {
      const state = await this.#recordMissingHistory(current, sequence, allowPendingCreation);
      if ((this.#savedSequences.get(stored.id) ?? 0) > sequence)
        return this.#staleMissingHistory(this.#options.getStored(stored.id), allowPendingCreation);
      if (state === "retired") throw this.#retiredHistoryError();
      return { file: undefined, value: undefined, state };
    }

    try {
      const previousObservation = this.#options.catalog.sourceObservation(stored.id);
      const observation = await this.#options.sourceAccess.read(
        current,
        file,
        () => read(file),
        previousObservation?.generation,
      );
      const sourceGeneration =
        observation.sourceGeneration ?? previousObservation?.generation ?? null;
      const generationChanged =
        observation.sourceGeneration !== null &&
        previousObservation?.generation !== undefined &&
        observation.sourceGeneration !== previousObservation.generation;
      const deletionIntent =
        observation.completedDeletion?.intentId ??
        (generationChanged ? null : (previousObservation?.deletionIntent ?? null));
      const recorded = await this.#recordHistoryCheck(
        current,
        sequence,
        "readable",
        file,
        sourceGeneration === null && deletionIntent === null
          ? undefined
          : { generation: sourceGeneration, deletionIntent },
      );
      if (!recorded) {
        const hasNewerObservation = (this.#savedSequences.get(stored.id) ?? 0) > sequence;
        if (hasNewerObservation) {
          const latest = this.#options.getStored(stored.id);
          const latestState = latest.historyCheck?.state;
          if (latestState === "retired") throw this.#retiredHistoryError();
          if (latestState === "missing")
            throw new SessionError(410, "history_unavailable", HISTORY_UNAVAILABLE);
          if (latestState === "invalid")
            throw new SessionError(409, "invalid_history", "Saved session history is invalid.");
          if (latestState === "not-created" && !latest.historyExpected)
            return { file: undefined, value: undefined, state: "not-created" };
        }
      }
      return { file, value: observation.value, state: "readable" };
    } catch (error) {
      if (error instanceof SourceAccessError)
        throw new SessionError(503, "source_busy", error.message);
      let state = this.#historyCheckState(error);
      if (error instanceof HistoryReadError && error.code === "history_unavailable") {
        let resolved: string | undefined;
        let resolutionFailed = false;
        try {
          resolved = await this.#options.files.resolve(current);
        } catch {
          resolutionFailed = true;
        }
        if (!resolutionFailed && resolved === undefined) {
          const missingState = await this.#recordMissingHistory(
            current,
            sequence,
            allowPendingCreation,
          );
          if ((this.#savedSequences.get(stored.id) ?? 0) > sequence) {
            const checked = this.#staleMissingHistory(
              this.#options.getStored(stored.id),
              allowPendingCreation,
            );
            if (checked.state === "not-created") return checked;
          }
          if (missingState === "retired") throw this.#retiredHistoryError();
          throw new SessionError(410, "history_unavailable", HISTORY_UNAVAILABLE);
        }
        state = "invalid";
      }
      if (state !== undefined && state !== "retired")
        await this.#recordHistoryCheck(current, sequence, state, file);
      if (error instanceof HistoryReadError)
        throw new SessionError(error.status, error.code, error.message);
      if (error instanceof HistoryReadBudgetError)
        throw new SessionError(
          429,
          "history_busy",
          "Two history reads are already active. Try again shortly.",
        );
      throw error;
    }
  }

  async #recordHistoryCheck(
    stored: StoredSession,
    sequence: number,
    state: HistoryCheckState,
    file?: string,
    sourceObservation?: { generation: string | null; deletionIntent: string | null },
  ): Promise<boolean> {
    await this.#options.checkpoint?.(state);
    if (this.#checkSequences.get(stored.id) !== sequence) return false;
    const latest = this.#options.getStored(stored.id);
    const check: HistoryCheck = { state, checkedAt: this.#options.now() };
    const clearError =
      latest.error === HISTORY_UNAVAILABLE && (state === "readable" || state === "not-created")
        ? HISTORY_UNAVAILABLE
        : undefined;
    try {
      this.#options.catalog.recordHistoryCheck(stored.id, check, {
        ...(file === undefined ? {} : { file }),
        ...(clearError === undefined ? {} : { clearError }),
        ...(sourceObservation === undefined ? {} : { sourceObservation }),
      });
    } catch {
      this.#options.onStorageFault(stored.id);
      throw new SessionError(
        503,
        "storage_unavailable",
        "The session history check could not be saved. Repair storage and restart the host.",
      );
    }
    this.#savedSequences.set(stored.id, sequence);
    if (state === "retired") this.#options.onRetired(stored.id);
    this.#options.onObservation(stored.id);
    return true;
  }

  async #recordMissingHistory(
    stored: StoredSession,
    sequence: number,
    allowPendingCreation: boolean,
  ): Promise<"missing" | "not-created" | "retired"> {
    const latest = this.#options.getStored(stored.id);
    const previousState = latest.historyCheck?.state;
    const previousObservation = this.#options.catalog.sourceObservation(stored.id);
    let accessObservation: MissingSourceObservation | undefined;
    if (stored.piSessionFile !== null) {
      try {
        accessObservation = await this.#options.sourceAccess.missing(
          stored,
          stored.piSessionFile,
          previousObservation?.generation,
        );
      } catch (error) {
        if (error instanceof SourceAccessError)
          throw new SessionError(503, "source_busy", error.message);
        throw error;
      }
    }
    const sourceGeneration =
      accessObservation?.sourceGeneration ?? previousObservation?.generation ?? null;
    const generationChanged =
      accessObservation?.sourceGeneration !== null &&
      accessObservation?.sourceGeneration !== undefined &&
      previousObservation?.generation !== undefined &&
      accessObservation.sourceGeneration !== previousObservation.generation;
    const priorDeletionIntent = generationChanged
      ? null
      : (previousObservation?.deletionIntent ?? null);
    const receipt = accessObservation?.completedDeletion;
    const deletionIntent = receipt?.intentId ?? priorDeletionIntent;
    const previouslyObserved =
      previousState === "readable" ||
      previousState === "missing" ||
      previousState === "invalid" ||
      previousState === "retired";
    const expected = previouslyObserved || (stored.historyExpected && !allowPendingCreation);
    const state: "missing" | "not-created" | "retired" =
      (previousState === "retired" && !generationChanged) ||
      (receipt !== undefined && receipt.intentId !== priorDeletionIntent)
        ? "retired"
        : expected
          ? "missing"
          : "not-created";
    const sourceObservation =
      sourceGeneration === null && deletionIntent === null
        ? previousObservation
        : { generation: sourceGeneration, deletionIntent };
    await this.#recordHistoryCheck(
      stored,
      sequence,
      state,
      stored.piSessionFile ?? undefined,
      sourceObservation,
    );
    return state;
  }

  #staleMissingHistory(
    stored: StoredSession,
    allowPendingCreation: boolean,
  ): CheckedHistory<never> {
    const latest = this.#options.getStored(stored.id);
    const state = latest.historyCheck?.state;
    if (state === "retired") throw this.#retiredHistoryError();
    if (state === "invalid")
      throw new SessionError(409, "invalid_history", "Saved session history is invalid.");
    const expected =
      state === "readable" ||
      state === "missing" ||
      (latest.historyExpected && !allowPendingCreation);
    return {
      file: undefined,
      value: undefined,
      state: expected ? "missing" : "not-created",
    };
  }

  #retiredHistoryError(): SessionError {
    return new SessionError(410, "history_retired", "Saved history was deleted by Pi Distill.");
  }

  #historyCheckState(error: unknown): HistoryCheckState | undefined {
    if (error instanceof HistoryReadError) {
      if (error.code === "invalid_history") return "invalid";
    }
    if (error instanceof SessionError) {
      if (error.code === "invalid_history") return "invalid";
      if (error.code === "history_unavailable") return "missing";
    }
    return undefined;
  }

  async saved(
    stored: StoredSession,
    options: { signal?: AbortSignal; cancelQueuedOnly?: boolean } = {},
  ): Promise<SavedHistory | undefined> {
    const checked = await this.check(stored, (file) =>
      readSavedHistory({
        file,
        piSessionId: stored.piSessionId,
        directory: stored.directory,
        ...(options.signal ? { signal: options.signal } : {}),
        ...(options.cancelQueuedOnly ? { cancelQueuedOnly: true } : {}),
      }),
    );
    if (checked.state === "missing")
      throw new SessionError(410, "history_unavailable", HISTORY_UNAVAILABLE);
    return checked.state === "readable" ? checked.value : undefined;
  }

  async remember(stored: StoredSession, runtime: PiProcess): Promise<CheckedHistory<SavedHistory>> {
    const latest = this.#options.getStored(stored.id);
    const state =
      runtime.state === "failed" || runtime.state === "exited"
        ? undefined
        : await runtime.getState();
    const current = {
      ...latest,
      piSessionFile: state?.sessionFile ?? latest.piSessionFile,
    };
    await this.#options.checkpoint?.("runtime-state-read");
    const checked = await this.check(current, (file) =>
      readSavedHistory({
        file,
        piSessionId: current.piSessionId,
        directory: current.directory,
        signal: this.#options.shutdownSignal,
        cancelQueuedOnly: true,
      }),
    );
    return checked;
  }
}
