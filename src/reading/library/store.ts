import { fork } from "node:child_process";
import { fileURLToPath } from "node:url";
import type {
  ChosenReadingRequest,
  ContentLibrary,
  LibraryBatch,
  LibraryItem,
  PreparationRequest,
  PreparedSource,
  ReadRequest,
  ReadingDecision,
  ReadingDigestKey,
  ReadingReference,
  ReadingResponse,
  ReadingSignals,
  ReadingSignalsRequest,
  SaveReadingDigest,
  SaveRequest,
  SearchRequest,
} from "./types.ts";
import {
  chosenReadingRequest,
  digestKey,
  id,
  isWriteOperation,
  preparationRequest,
  readRequest,
  readingDecision,
  readingResponse,
  readingSignalsRequest,
  saveDigestRequest,
  saveRequest,
  searchRequest,
  sourceId,
} from "./validation.mjs";

/** Lazy SQLite adapter. Child processes own connections/transactions; the Pi thread never runs SQL.
 * Process isolation lets cancellation stop native SQLite statements, unlike Worker.terminate().
 * Reads bypass the write queue; SQLite serializes writers across adapters. */
export class SQLiteContentLibrary implements ContentLibrary {
  private readonly root: string;
  private readonly reads = { tail: Promise.resolve<unknown>(undefined), queued: 0 };
  private readonly writes = { tail: Promise.resolve<unknown>(undefined), queued: 0 };
  private closed = false;
  constructor(root: string) {
    this.root = root;
  }
  async save(request: SaveRequest, signal?: AbortSignal): Promise<LibraryBatch> {
    saveRequest(request);
    return this.run("save", request, signal);
  }
  async prepare(request: PreparationRequest, signal?: AbortSignal): Promise<PreparedSource> {
    preparationRequest(request);
    return this.run("prepare", request, signal);
  }
  async prepared(source: string, signal?: AbortSignal): Promise<PreparedSource | undefined> {
    sourceId(source);
    return this.run("prepared", source, signal);
  }
  async latest(sourceId?: string, signal?: AbortSignal): Promise<LibraryBatch | undefined> {
    return this.run("latest", sourceId, signal);
  }
  async search(request: SearchRequest, signal?: AbortSignal): Promise<LibraryItem[]> {
    searchRequest(request);
    return this.run("search", request, signal);
  }
  async read(request: ReadRequest, signal?: AbortSignal): Promise<LibraryItem | undefined> {
    readRequest(request);
    return this.run("read", request, signal);
  }
  async remove(itemId: string, signal?: AbortSignal): Promise<boolean> {
    id(itemId);
    return this.run("remove", itemId, signal);
  }
  async readChosenReading(
    request: ChosenReadingRequest,
    signal?: AbortSignal,
  ): Promise<LibraryItem | undefined> {
    chosenReadingRequest(request);
    return this.run("readChosenReading", request, signal);
  }
  async readDigest(key: ReadingDigestKey, signal?: AbortSignal): Promise<string | undefined> {
    digestKey(key);
    return this.run("readDigest", key, signal);
  }
  async saveDigest(request: SaveReadingDigest, signal?: AbortSignal): Promise<string> {
    saveDigestRequest(request);
    return this.run("saveDigest", request, signal);
  }
  async readReadingSignals(
    request: ReadingSignalsRequest,
    signal?: AbortSignal,
  ): Promise<ReadingSignals> {
    readingSignalsRequest(request);
    return this.run("readingSignals", request, signal);
  }
  async recordReadingDecision(request: ReadingDecision, signal?: AbortSignal): Promise<string> {
    readingDecision(request);
    return this.run("readingDecision", request, signal);
  }
  async recordReadingResponse(
    request: ReadingResponse,
    signal?: AbortSignal,
  ): Promise<ReadingReference | undefined> {
    readingResponse(request);
    return this.run("readingResponse", request, signal);
  }
  async close(): Promise<void> {
    this.closed = true;
    await Promise.allSettled([this.reads.tail, this.writes.tail]);
  }
  private async run<T>(operation: string, request: unknown, signal?: AbortSignal): Promise<T> {
    if (this.closed) throw new Error("LIBRARY_CLOSED");
    if (signal?.aborted) throw new Error("LIBRARY_CANCELLED");
    const writing = isWriteOperation(operation);
    const lane = writing ? this.writes : this.reads;
    if (lane.queued >= 16) throw new Error("LIBRARY_BUSY");
    const snapshot = structuredClone(request);
    lane.queued++;
    const task = lane.tail
      .catch(() => {})
      .then(async () => {
        if (this.closed) throw new Error("LIBRARY_CLOSED");
        if (signal?.aborted) throw new Error("LIBRARY_CANCELLED");
        const entry = new URL("./worker.mjs", import.meta.url);
        const bun = process.versions.bun !== undefined;
        const worker = fork(entry, [], {
          execArgv: bun ? ["--no-env-file"] : ["--max-old-space-size=256"],
          // Standalone Pi's executable must act as Bun for the worker. Run it
          // from the library directory so Bun does not load the project's bunfig.
          ...(bun && {
            cwd: fileURLToPath(new URL(".", entry)),
            env: { ...process.env, BUN_BE_BUN: "1" },
          }),
          serialization: "advanced",
          stdio: ["ignore", "ignore", "ignore", "ipc"],
        });
        const exited = new Promise<void>((resolve) => {
          worker.once("exit", () => resolve());
          worker.once("error", () => resolve());
        });
        let timer: ReturnType<typeof setTimeout> | undefined;
        let abort: (() => void) | undefined;
        try {
          return await new Promise<T>((resolve, reject) => {
            const fail = (reason: string) => reject(new Error(reason));
            abort = () => fail(writing ? "LIBRARY_WRITE_UNCERTAIN" : "LIBRARY_CANCELLED");
            signal?.addEventListener("abort", abort, { once: true });
            const startDeadline = () =>
              setTimeout(() => fail(writing ? "LIBRARY_WRITE_UNCERTAIN" : "LIBRARY_TIMEOUT"), 5000);
            timer = startDeadline();
            worker.on(
              "message",
              (message: {
                phase?: "migration" | "operation";
                ok?: boolean;
                result?: T;
                code?: string;
              }) => {
                if (message?.phase) {
                  clearTimeout(timer);
                  // A one-time schema/index rebuild scales with retained history.
                  // Caller cancellation remains armed throughout the migration.
                  timer = message.phase === "operation" ? startDeadline() : undefined;
                } else if (message?.ok === true) resolve(message.result as T);
                else
                  fail(
                    typeof message?.code === "string" && /^LIBRARY_[A-Z_]+$/.test(message.code)
                      ? message.code
                      : "LIBRARY_STORAGE_ERROR",
                  );
              },
            );
            worker.once("error", () =>
              fail(writing ? "LIBRARY_WRITE_UNCERTAIN" : "LIBRARY_STORAGE_ERROR"),
            );
            worker.once("exit", () =>
              fail(writing ? "LIBRARY_WRITE_UNCERTAIN" : "LIBRARY_STORAGE_ERROR"),
            );
            worker.send({ root: this.root, operation, request: snapshot }, (error) => {
              if (error) fail(writing ? "LIBRARY_WRITE_UNCERTAIN" : "LIBRARY_STORAGE_ERROR");
            });
            if (signal?.aborted) abort();
          });
        } finally {
          worker.removeAllListeners("message");
          clearTimeout(timer);
          if (abort) signal?.removeEventListener("abort", abort);
          if (worker.exitCode === null && worker.signalCode === null) worker.kill("SIGKILL");
          await exited;
        }
      });
    lane.tail = task;
    try {
      return await task;
    } finally {
      lane.queued--;
    }
  }
}
