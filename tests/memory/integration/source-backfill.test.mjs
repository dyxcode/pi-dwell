import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import { SQLiteMemoryStore } from "../../../src/memory/storage/store.ts";

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "pi-distill-source-backfill-"));
  const path = join(root, "memories.sqlite");
  const stores = [];
  t.after(async () => {
    for (const store of stores) store.close();
    await rm(root, { recursive: true, force: true });
  });
  return {
    root,
    path,
    open() {
      const store = new SQLiteMemoryStore(path);
      stores.push(store);
      return store;
    },
  };
}

function legacyJob(id, root, index) {
  return {
    id,
    sessionId: `legacy-session-${String(index).padStart(3, "0")}`,
    sessionFile: join(root, `legacy-session-${String(index).padStart(3, "0")}.jsonl`),
    leafId: `leaf-${index}`,
    cwd: root,
    sourceKeys: [`legacy-source-${index}`],
  };
}

function listSources(store) {
  const result = [];
  let afterRowId;
  for (;;) {
    const page = store.sources.listPage({
      limit: 128,
      ...(afterRowId === undefined ? {} : { afterRowId }),
    });
    result.push(...page.items);
    if (page.nextCursor === null) return result;
    afterRowId = page.nextCursor;
  }
}

test("v16 source registry backfill resumes in bounded passes across reopen and preserves current work", async (t) => {
  const f = await fixture(t);
  let store = f.open();
  const memory = {
    id: "preserved-memory",
    content: "Current memory survives source-registry backfill.",
    createdAt: "2026-10-23T00:00:00.000Z",
  };
  store.save(memory);
  const jobs = Array.from({ length: 130 }, (_, index) =>
    legacyJob(`legacy-job-${index}`, f.root, index),
  );
  for (const job of jobs) store.enqueueConsolidation(job);
  store.close();

  const raw = new DatabaseSync(f.path);
  // Model a v16 store whose source references still await registry backfill.
  raw.exec(`
      DELETE FROM managed_sources;
      UPDATE source_registry_state SET backfill_complete = 0;
      UPDATE source_backfill SET phase = 0, cursor_row = 0;
    `);
  raw.close();
  store = f.open();
  assert.equal(listSources(store).length, 0, "open does not run a backfill pass");
  assert.equal(store.backfillSources(128), false);
  assert.deepEqual(store.get(memory.id), { ...memory, revision: 1, updatedAt: memory.createdAt });
  assert.deepEqual(store.listConsolidationJobs(), jobs);
  assert.equal(store.sources.isTopologyComplete(), false);
  assert.equal(listSources(store).length, 128, "one backfill pass is bounded to 128 rows");
  store.close();

  store = f.open();
  assert.equal(store.sources.isTopologyComplete(), false);
  assert.equal(store.backfillSources(1), false);
  assert.equal(listSources(store).length, 129, "the resumed pass advances its durable row cursor");
  store.close();

  store = f.open();
  assert.equal(store.backfillSources(128), true);
  let sources = listSources(store);
  assert.equal(sources.length, jobs.length);
  assert.equal(
    store.sources.isTopologyComplete(),
    false,
    "backfill completion does not bless unvalidated headers",
  );
  for (const source of sources) {
    assert.equal(
      store.sources.recordHeader({
        sessionFile: source.sessionFile,
        sessionId: source.sessionId,
        fileVersion: `1:${source.rowId}:0:1:1`,
      }),
      true,
    );
  }
  assert.equal(store.sources.isTopologyComplete(), true);
  const topologyVersion = store.sources.topologyVersion();
  const generations = sources.map((source) => source.generation);

  assert.equal(store.backfillSources(128), true);
  sources = listSources(store);
  assert.deepEqual(
    sources.map((source) => source.generation),
    generations,
  );
  assert.equal(
    store.sources.topologyVersion(),
    topologyVersion,
    "repeating completed backfill is idempotent",
  );
  assert.deepEqual(store.get(memory.id), { ...memory, revision: 1, updatedAt: memory.createdAt });
  assert.deepEqual(store.listConsolidationJobs(), jobs);
});
