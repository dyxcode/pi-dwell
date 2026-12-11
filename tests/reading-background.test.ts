import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer, type ServerResponse } from "node:http";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { CurrentLibraryError } from "../src/integrations/current.ts";
import { openContentLibrary } from "../src/reading/library/index.ts";
import { writeSources } from "../src/reading/reading/sources.ts";
import { sourceIdFor } from "../src/reading/sources/import.ts";
import * as preparation from "../src/reading/sources/prepare.ts";
import { type HostOptions, type RunningHost, startHost } from "../src/server/http.ts";
import { isSessionInfo } from "../src/shared/sessions.ts";
import { isTurnInfo } from "../src/shared/turns.ts";
import { createPiEnvironment, piTestLauncher } from "./fixtures/pi-environment.ts";
import { installFeedNetwork } from "./fixtures/reading-feed-network.ts";

const oldSource = {
  name: "Existing fixture",
  url: "https://feeds.example.test/old.xml",
  enabled: true,
};
const newSource = { name: "New fixture", url: "https://feeds.example.test/new.xml", enabled: true };
const title = "Host prepared synthetic recommendation";

function feed(response: ServerResponse, id: string, title: string): void {
  response.writeHead(200, { "Content-Type": "application/rss+xml", ETag: `"${id}-v1"` });
  response.end(
    `<rss version="2.0"><channel><item><guid>${id}</guid><title>${title}</title><link>https://article.example.test/${id}</link></item></channel></rss>`,
  );
}

async function until<T>(
  read: () => Promise<T>,
  predicate: (value: T) => boolean,
  label: string,
): Promise<T> {
  const deadline = Date.now() + 5_000;
  for (;;) {
    const value = await read();
    if (predicate(value)) return value;
    if (Date.now() >= deadline) throw new Error(`Timed out waiting for ${label}.`);
    await sleep(20);
  }
}

async function setup(t: TestContext, holdFeed = false) {
  const environment = await createPiEnvironment();
  const dataDir = join(environment.root, "dwell");
  const root = join(environment.root, "reading");
  await mkdir(dataDir, { mode: 0o700 });
  await writeSources(root, [oldSource]);
  const config = JSON.stringify({
    version: 1,
    current: { root, binding: "scheduled-fixture", module: join(environment.root, "legacy.js") },
  });
  await writeFile(join(dataDir, "integrations.json"), config, { mode: 0o600 });
  const requests: { path: string | undefined; owner: string | string[] | undefined }[] = [];
  let disconnected = 0;
  const feedServer = createServer((request, response) => {
    requests.push({ path: request.url, owner: request.headers["x-fixture-owner"] });
    if (holdFeed) {
      response.once("close", () => disconnected++);
      return;
    }
    if (request.url === "/old.xml") feed(response, "old", title);
    else if (request.url === "/new.xml") feed(response, "new", "New source title");
    else response.writeHead(404).end();
  });
  await new Promise<void>((resolve, reject) => {
    feedServer.once("error", reject);
    feedServer.listen(0, "127.0.0.1", resolve);
  });
  const address = feedServer.address();
  assert.ok(address && typeof address !== "string");
  const feedOrigin = `http://127.0.0.1:${address.port}`;
  const restore = installFeedNetwork(feedOrigin, "host");
  const networkExtension = fileURLToPath(
    new URL("./fixtures/reading-feed-network.ts", import.meta.url),
  );
  const library = openContentLibrary({ root });
  let host: RunningHost | undefined;
  t.after(async () => {
    try {
      await host?.close();
    } finally {
      restore();
      feedServer.closeAllConnections();
      await new Promise<void>((resolve) => feedServer.close(() => resolve()));
      await library.close();
      await environment.cleanup();
    }
  });
  const start = async (options: HostOptions = {}) => {
    host = await startHost({
      port: 0,
      dataDir,
      sessions: {
        env: {
          ...environment.env,
          DWELL_TEST_FEED_ORIGIN: feedOrigin,
        },
        extensions: [environment.extensionPath, networkExtension],
      },
      ...options,
    });
    const url = host.url;
    const token = (await readFile(join(dataDir, "auth-token"), "utf8")).trim();
    const request = (path: string, body?: unknown) =>
      fetch(`${url}/api/v1${path}`, {
        method: body === undefined ? "GET" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
    return { host, request };
  };
  return {
    environment,
    library,
    requests,
    start,
    dataDir,
    root,
    config,
    disconnected: () => disconnected,
  };
}

test("the configured Host prepares Reading with zero sessions and keeps fresh sources local on later ticks", {
  timeout: 20_000,
}, async (t) => {
  const f = await setup(t);
  const { request } = await f.start({ readingPreparation: { intervalMs: 25 } });
  assert.deepEqual(await (await request("/sessions")).json(), []);
  const sourceId = sourceIdFor(oldSource.url);
  const prepared = await until(
    () => f.library.prepared(sourceId),
    (value) => value?.batch !== undefined,
    "Host preparation",
  );
  assert.equal(prepared?.batch?.items[0]?.title, title);
  assert.equal((await request("/library/latest")).status, 200);
  await sleep(100);
  assert.deepEqual(f.requests, [{ owner: "host", path: "/old.xml" }]);
  assert.deepEqual(await f.library.prepared(sourceId), prepared);
  assert.equal(await readFile(join(f.dataDir, "integrations.json"), "utf8"), f.config);
});

test("a failed background tick leaves the Host alive; later ticks do not overlap and close aborts the feed", {
  timeout: 20_000,
}, async (t) => {
  const f = await setup(t, true);
  let runs = 0;
  let cancelled = false;
  const { host, request } = await f.start({
    integrationOpeners: {
      library: async () => {
        throw new CurrentLibraryError("library_unavailable");
      },
    },
    readingPreparation: {
      intervalMs: 15,
      prepare: async (library, sources, options, signal) => {
        runs++;
        if (runs === 1) throw new Error("synthetic scheduler failure");
        try {
          return await preparation.prepareDueSources(library, sources, options, signal);
        } finally {
          cancelled = signal?.aborted ?? false;
        }
      },
    },
  });
  await until(
    async () => f.requests.length,
    (value) => value === 1,
    "the feed after the failed tick",
  );
  await sleep(80);
  assert.equal(runs, 2, "ticks must not run another pass while the fetch is active");
  assert.equal(f.requests.length, 1);
  assert.equal((await request("/sessions")).status, 200);
  assert.equal((await request("/library/latest")).status, 503);
  await host.close();
  assert.equal(cancelled, true);
  await until(
    async () => f.disconnected(),
    (value) => value === 1,
    "the aborted HTTP request to close",
  );
  await sleep(40);
  assert.equal(runs, 2, "stopped scheduler must not start new ticks");
  assert.equal(await f.library.prepared(sourceIdFor(oldSource.url)), undefined);
});

test("two hosted Pi sessions consume the shared prepared snapshot without fetching; explicit add initializes only its new feed", {
  timeout: 35_000,
}, async (t) => {
  const f = await setup(t);
  const { request } = await f.start({ readingPreparation: { intervalMs: 150 } });
  const sourceId = sourceIdFor(oldSource.url);
  const initial = await until(
    () => f.library.prepared(sourceId),
    (value) => value?.batch !== undefined,
    "Host snapshot for RPC",
  );
  const saved = initial?.batch?.items[0];
  assert.ok(initial && saved);
  assert.equal((await request("/runtime", piTestLauncher())).status, 200);
  const createSession = async () => {
    const result = await request("/sessions", {
      requestId: randomUUID(),
      directory: f.environment.cwd,
      provider: "dwell-test",
      model: "dwell-test",
    });
    assert.equal(result.status, 201);
    const value: unknown = await result.json();
    assert.ok(isSessionInfo(value) && value.status === "ready");
    return value.id;
  };
  const sessionIds = await Promise.all([createSession(), createSession()]);
  const run = async (id: string, message: string) => {
    const response = await request(`/sessions/${id}/turns`, { requestId: randomUUID(), message });
    assert.equal(response.status, 202);
    const turn: unknown = await response.json();
    assert.ok(isTurnInfo(turn));
    const settled = await until(
      async () => {
        const value: unknown = await (await request(`/sessions/${id}/turns/${turn.runId}`)).json();
        assert.ok(isTurnInfo(value));
        return value;
      },
      ({ status }) => !["accepted", "dispatching", "running"].includes(status),
      message,
    );
    assert.equal(settled.status, "completed", message);
    const history = await request(`/sessions/${id}/turns/${turn.runId}/result`);
    assert.equal(history.status, 200);
    return history.text();
  };
  const results = await Promise.all(sessionIds.map((id) => run(id, "composition recommendations")));
  for (const result of results) {
    assert.ok(result.includes(saved.versionId));
    assert.ok(result.includes(title));
  }
  assert.deepEqual(
    f.requests,
    [{ owner: "host", path: "/old.xml" }],
    "no network at hosted startup or recommendation",
  );
  assert.deepEqual(await f.library.prepared(sourceId), initial);
  const db = new DatabaseSync(join(f.root, "content.sqlite"), { readOnly: true });
  try {
    assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 5);
    assert.equal(
      db.prepare("SELECT count(*) AS n FROM decisions WHERE policy_id = 'level1-sr-v1'").get()?.n,
      2,
    );
  } finally {
    db.close();
  }
  // Recommendation evidence intentionally blocks source subscriptions in that chat.
  const id = await createSession();
  const added = await run(id, "composition add reading source");
  assert.match(added, /Added the verified feed/u);
  const preparedNew = await f.library.prepared(sourceIdFor(newSource.url));
  assert.equal(preparedNew?.batch?.items[0]?.title, "New source title");
  assert.deepEqual(f.requests, [
    { owner: "host", path: "/old.xml" },
    { owner: "rpc", path: "/new.xml" },
  ]);
  const duplicate = await run(id, "composition add reading source");
  assert.match(duplicate, /This source is already enabled/u);
  await sleep(320);
  assert.equal(
    f.requests.length,
    2,
    "neither Host ticks nor repeat adds refresh a fresh subscription",
  );
  assert.deepEqual(await f.library.prepared(sourceId), initial);
});
