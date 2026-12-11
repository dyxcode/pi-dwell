const maxTimerMs = 2_147_483_647;

/** Run immediately and on fixed ticks; skip a tick if the preceding run is still active. */
export class BackgroundRunner {
  readonly #intervalMs: number;
  readonly #run: (signal: AbortSignal) => Promise<void>;
  readonly #onError: (error: unknown) => void;
  #timer: ReturnType<typeof setInterval> | undefined;
  #active: { controller: AbortController; done: Promise<void> } | undefined;

  constructor(
    intervalMs: number,
    run: (signal: AbortSignal) => Promise<void>,
    onError: (error: unknown) => void,
  ) {
    if (!Number.isInteger(intervalMs) || intervalMs <= 0 || intervalMs > maxTimerMs)
      throw new Error("Invalid background interval.");
    this.#intervalMs = intervalMs;
    this.#run = run;
    this.#onError = onError;
  }

  start(): void {
    if (this.#timer || this.#active) return;
    this.#timer = setInterval(() => this.#tick(), this.#intervalMs).unref();
    this.#tick();
  }

  async stop(): Promise<void> {
    clearInterval(this.#timer);
    this.#timer = undefined;
    const active = this.#active;
    active?.controller.abort();
    await active?.done;
  }

  #tick(): void {
    if (!this.#timer || this.#active) return;
    const controller = new AbortController();
    const { signal } = controller;
    const done = Promise.resolve().then(async () => {
      try {
        if (!signal.aborted) await this.#run(signal);
      } catch (error) {
        if (!signal.aborted) {
          try {
            this.#onError(error);
          } catch {
            // A failing reporter must not stop the timer either.
          }
        }
      } finally {
        this.#active = undefined;
      }
    });
    this.#active = { controller, done };
  }
}
