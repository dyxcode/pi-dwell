import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { DefaultResourceLoader } from "@earendil-works/pi-coding-agent";
import { SQLiteMemoryStore } from "../../../src/memory/storage/store.ts";

const adapter = fileURLToPath(new URL("../../../src/integrations/rpc-memory.ts", import.meta.url));

test("the hosted Memory adapter returns exact JSON text and matching details without custom renderers", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "dwell-memory-rpc-"));
  let extension;
  t.after(async () => {
    try {
      for (const stop of extension?.handlers.get("session_shutdown") ?? []) {
        await stop(
          { type: "session_shutdown", reason: "reload" },
          {
            sessionManager: { getSessionFile: () => undefined },
          },
        );
      }
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
  const agentDir = join(root, "agent");
  await mkdir(agentDir);
  const database = join(root, "memories.sqlite");
  process.env.PI_CODING_AGENT_DIR = agentDir;
  process.env.DWELL_RPC_MEMORY_DATABASE = database;
  process.env.PI_OFFLINE = "1";
  const store = new SQLiteMemoryStore(database);
  const text = "River 的迁移已取消。每周日志检查继续。\n第二行 🧠";
  try {
    store.save({ id: "memory-fixture", content: text, createdAt: "2026-11-17T00:00:00.000Z" });
  } finally {
    store.close();
  }
  const loader = new DefaultResourceLoader({
    cwd: root,
    agentDir,
    additionalExtensionPaths: [adapter],
    noExtensions: true,
  });
  await loader.reload();
  const loaded = loader.getExtensions();
  assert.deepEqual(loaded.errors, []);
  assert.equal(loaded.extensions.length, 1);
  extension = loaded.extensions[0];
  assert.deepEqual([...extension.tools.keys()].sort(), ["memory_read", "memory_search"]);
  const search = extension.tools.get("memory_search").definition;
  const read = extension.tools.get("memory_read").definition;
  function payload(result) {
    assert.equal(result.content.length, 1);
    assert.equal(result.content[0].type, "text");
    assert.deepEqual(JSON.parse(result.content[0].text), result.details);
    return result.details;
  }
  const hits = payload(await search.execute("search", { terms: ["River"] }));
  assert.equal(hits.status, "ok");
  assert.equal(hits.hasMore, false);
  assert.deepEqual(hits.candidates[0].preview, {
    text,
    omittedBefore: false,
    omittedAfter: false,
  });
  const { id, revision } = hits.candidates[0];
  const recalled = payload(await read.execute("read", { id, expectedRevision: revision }));
  assert.equal(recalled.status, "ok");
  assert.equal(recalled.content, text);
  assert.equal(
    payload(await read.execute("stale", { id, expectedRevision: revision + 1 })).status,
    "stale",
  );

  for (const tool of [search, read]) {
    assert.equal(tool.renderCall, undefined);
    assert.equal(tool.renderResult, undefined);
  }
});
