import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import {
  ConsolidationConflictError,
  SQLiteMemoryStore,
} from "../../../src/memory/storage/store.ts";

function job(id, overrides = {}) {
  return {
    id,
    sessionId: "session-" + id,
    sessionFile: null,
    leafId: "leaf-" + id,
    cwd: process.cwd(),
    sourceKeys: [id + ":entry-1"],
    ...overrides,
  };
}

function commit(jobId, owner, overrides = {}) {
  return { jobId, owner, now: 100, creates: [], updates: [], deletes: [], ...overrides };
}

function usage(root, ownerId, overrides = {}) {
  return {
    sessionId: "session-shared",
    sessionFile: join(root, "shared-session.jsonl"),
    cwd: root,
    leafId: "leaf-one",
    ownerPid: process.pid,
    ownerId,
    processToken: "process-token-" + ownerId,
    state: "active",
    ...overrides,
  };
}

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "pi-distill-session-usage-"));
  const stores = [];
  t.after(async () => {
    for (const store of stores) store.close();
    await rm(root, { recursive: true, force: true });
  });
  const path = join(root, "memories.sqlite");
  function open() {
    const store = new SQLiteMemoryStore(path);
    stores.push(store);
    return store;
  }
  return { root, path, open };
}

function database(path) {
  return new DatabaseSync(path);
}

test("session usage registrations are independent by owner across SQLite connections and survive reopen", async (t) => {
  const f = await fixture(t);
  const firstStore = f.open();
  const secondStore = f.open();
  const first = usage(f.root, "owner-a", { processToken: "process-token-shared" });
  const second = usage(f.root, "owner-b", { processToken: "process-token-shared" });

  firstStore.saveSessionUsage(first);
  secondStore.saveSessionUsage(second);
  secondStore.saveSessionUsage(structuredClone(second));
  const closingFirst = { ...first, state: "closing" };
  secondStore.saveSessionUsage(closingFirst);

  assert.deepEqual(firstStore.listSessionUsages(), [closingFirst, second]);
  assert.deepEqual(secondStore.listSessionUsages(), [closingFirst, second]);
  firstStore.close();
  secondStore.close();
  assert.deepEqual(f.open().listSessionUsages(), [closingFirst, second]);
});

test("session usage text uses the database byte boundary for embedded NUL values", async (t) => {
  const f = await fixture(t);
  const store = f.open();
  const record = usage(f.root, "owner\u0000tail", {
    processToken: "process\u0000tail",
    sessionId: "session\u0000tail",
    leafId: "leaf\u0000tail",
  });
  store.saveSessionUsage(record);
  assert.deepEqual(store.listSessionUsages(), [record]);
  store.close();
  assert.deepEqual(f.open().listSessionUsages(), [record]);
});

test("session usage identity is immutable and owner checkpoint state is fenced", async (t) => {
  const f = await fixture(t);
  const store = f.open();
  const initial = usage(f.root, "owner-fenced");
  store.saveSessionUsage(initial);

  for (const changed of [
    { processToken: "other-process" },
    { sessionId: "other-session" },
    { sessionFile: join(f.root, "other-session.jsonl") },
    { cwd: join(f.root, "other-cwd") },
    { ownerPid: process.pid + 1 },
  ]) {
    assert.throws(
      () => store.saveSessionUsage({ ...initial, ...changed }),
      ConsolidationConflictError,
    );
  }

  const activeAtNextLeaf = { ...initial, leafId: "leaf-two" };
  store.saveSessionUsage(activeAtNextLeaf);
  const closing = { ...activeAtNextLeaf, leafId: "leaf-final", state: "closing" };
  store.saveSessionUsage(closing);
  store.saveSessionUsage(structuredClone(closing));
  assert.throws(
    () => store.saveSessionUsage({ ...closing, leafId: "late-leaf" }),
    ConsolidationConflictError,
  );
  const released = { ...closing, state: "released" };
  store.saveSessionUsage(released);
  store.saveSessionUsage(structuredClone(released));
  assert.throws(
    () => store.saveSessionUsage({ ...released, state: "active" }),
    ConsolidationConflictError,
  );
  assert.throws(
    () => store.saveSessionUsage({ ...released, leafId: "new-checkpoint" }),
    ConsolidationConflictError,
  );
  assert.deepEqual(store.listSessionUsages(), [released]);
});

test("new owners can only be created active and malformed usage inputs are rejected", async (t) => {
  const f = await fixture(t);
  const store = f.open();
  const valid = usage(f.root, "owner-valid");

  for (const state of ["closing", "released"]) {
    assert.throws(() => store.saveSessionUsage({ ...valid, state }), ConsolidationConflictError);
  }
  for (const invalid of [
    null,
    { ...valid, extra: "transcript content is not metadata" },
    { ...valid, ownerId: "" },
    { ...valid, processToken: "\ud800" },
    { ...valid, sessionFile: "relative/session.jsonl" },
    { ...valid, cwd: f.root + "\u0000invalid" },
    { ...valid, ownerPid: 0 },
    { ...valid, ownerPid: 1.5 },
    { ...valid, leafId: "\ud800" },
    { ...valid, state: "paused" },
  ])
    assert.throws(() => store.saveSessionUsage(invalid), TypeError);

  assert.deepEqual(store.listSessionUsages(), []);
});

test("stored usage rows are validated when read without rejecting unrelated rows on reopen", async (t) => {
  const f = await fixture(t);
  const store = f.open();
  store.saveSessionUsage(usage(f.root, "owner-stored"));
  const raw = database(f.path);
  try {
    raw
      .prepare("UPDATE session_usages SET session_file = ? WHERE owner_id = ?")
      .run("relative/session.jsonl", "owner-stored");
    assert.throws(() => store.listSessionUsages(), TypeError);
  } finally {
    raw.close();
  }
  store.close();
  const reopened = f.open();
  assert.throws(() => reopened.listSessionUsages(), TypeError);
});

test("consolidation status reads usages and observations from one read snapshot", async (t) => {
  const f = await fixture(t);
  const reader = f.open();
  const active = usage(f.root, "owner-snapshot");
  const observation = {
    sessionId: active.sessionId,
    sessionFile: active.sessionFile,
    cwd: active.cwd,
    leafId: active.leafId,
    ownerPid: active.ownerPid,
  };
  reader.saveSessionUsage(active);
  reader.observeSession(observation);

  const writer = database(f.path);
  try {
    writer.exec("BEGIN IMMEDIATE");
    writer
      .prepare("UPDATE session_usages SET state = 'closing', leaf_id = ? WHERE owner_id = ?")
      .run("leaf-uncommitted", active.ownerId);
    writer
      .prepare("UPDATE session_observations SET leaf_id = ? WHERE session_id = ?")
      .run("leaf-uncommitted", observation.sessionId);

    assert.deepEqual(reader.readConsolidationStatus([]), {
      processedSources: [],
      pendingJobs: [],
      pendingTriggers: [],
      observations: [observation],
      usages: [active],
    });
    writer.exec("ROLLBACK");
  } finally {
    if (writer.isTransaction) writer.exec("ROLLBACK");
    writer.close();
  }
  assert.deepEqual(reader.readConsolidationStatus([]).usages, [active]);
});

test("known session files include completed jobs, all observations and retained released usages", async (t) => {
  const f = await fixture(t);
  const store = f.open();
  const paths = [
    join(f.root, "a-complete.jsonl"),
    join(f.root, "b-pending.jsonl"),
    join(f.root, "c-observed.jsonl"),
    join(f.root, "d-released.jsonl"),
  ];
  const complete = job("known-complete", { sessionFile: paths[0] });
  store.enqueueConsolidation(complete);
  store.claimConsolidation(complete.id, "worker", 100, 100);
  store.commitConsolidation(commit(complete.id, "worker"));
  store.enqueueConsolidation(job("known-pending", { sessionFile: paths[1] }));
  store.observeSession({
    sessionId: "known-observed",
    sessionFile: paths[2],
    cwd: f.root,
    leafId: "captured-leaf",
    ownerPid: process.pid,
  });
  store.acknowledgeObservation("known-observed", "captured-leaf");
  store.observeSession({
    sessionId: "known-duplicate-observed",
    sessionFile: paths[0],
    cwd: f.root,
    leafId: null,
    ownerPid: process.pid,
  });
  const released = usage(f.root, "owner-released", {
    sessionFile: paths[3],
    state: "active",
  });
  store.saveSessionUsage(released);
  store.saveSessionUsage({ ...released, state: "closing" });
  store.saveSessionUsage({ ...released, state: "closing", leafId: released.leafId });
  store.saveSessionUsage({ ...released, state: "released" });

  const expected = [...paths].sort();
  assert.deepEqual(store.listKnownSessionFiles(), expected);
  assert.deepEqual(store.listKnownSessionFiles(2), expected.slice(0, 2));
  for (const limit of [0, -1, 1.5, 1025, Infinity, NaN, "2"]) {
    assert.throws(() => store.listKnownSessionFiles(limit), TypeError);
  }
});

test("known session file results stay bounded and malformed stored job paths fail closed", async (t) => {
  const f = await fixture(t);
  const store = f.open();
  const first = job("path-first", { sessionFile: join(f.root, "a-session.jsonl") });
  const malformed = job("path-malformed", { sessionFile: join(f.root, "z-session.jsonl") });
  store.enqueueConsolidation(first);
  store.enqueueConsolidation(malformed);

  const raw = database(f.path);
  raw
    .prepare("UPDATE consolidation_jobs SET job_json = ? WHERE id = ?")
    .run(JSON.stringify({ ...malformed, sessionFile: "relative/session.jsonl" }), malformed.id);
  raw.close();
  assert.deepEqual(store.listKnownSessionFiles(1), [first.sessionFile]);
  assert.throws(() => store.listConsolidationJobs(), TypeError);
});

test("source discovery pages beyond the old global metadata ceiling while status snapshots remain bounded", async (t) => {
  const f = await fixture(t);
  const store = f.open();
  const raw = database(f.path);
  const insertSource = raw.prepare(
    "INSERT INTO managed_sources " +
      "(generation, session_file, session_id, cwd, file_version, physical_identity, header_state, reserved, parent_path, deleted) " +
      "VALUES (?, ?, ?, ?, NULL, NULL, 'unknown', 0, NULL, 0)",
  );
  const insert = raw.prepare(
    "INSERT INTO session_usages " +
      "(owner_id, process_token, session_id, session_file, cwd, leaf_id, owner_pid, state) " +
      "VALUES (?, ?, ?, ?, ?, ?, ?, 'active')",
  );
  const expectedPaths = [];
  try {
    raw.exec("BEGIN IMMEDIATE");
    for (let index = 0; index < 16_384; index += 1) {
      const suffix = String(index).padStart(5, "0");
      const sessionFile = join(f.root, "session-" + suffix + ".jsonl");
      expectedPaths.push(sessionFile);
      insertSource.run("generation-" + suffix, sessionFile, "registered-" + suffix, f.root);
      insert.run(
        "owner-" + suffix,
        "process-shared",
        "session-shared",
        sessionFile,
        f.root,
        "leaf-shared",
        process.pid,
      );
    }
    raw.exec("COMMIT");
  } finally {
    if (raw.isTransaction) raw.exec("ROLLBACK");
    raw.close();
  }

  assert.deepEqual(store.listKnownSessionFiles(17), expectedPaths.sort().slice(0, 17));
  assert.equal(store.readConsolidationStatus([]).usages.length, 16_384);

  assert.deepEqual(store.listKnownSessionFiles(1), [expectedPaths[0]]);
  assert.equal(store.readConsolidationStatus([]).usages.length, 16_384);

  const extra = database(f.path);
  try {
    extra
      .prepare(
        "INSERT INTO session_usages " +
          "(owner_id, process_token, session_id, session_file, cwd, leaf_id, owner_pid, state) " +
          "VALUES (?, ?, ?, ?, ?, ?, ?, 'active')",
      )
      .run(
        "owner-over-cap",
        "process-shared",
        "session-shared",
        join(f.root, "over-cap.jsonl"),
        f.root,
        "leaf-shared",
        process.pid,
      );
  } finally {
    extra.close();
  }
  assert.throws(() => store.readConsolidationStatus([]), RangeError);
  assert.deepEqual(store.listKnownSessionFiles(1), [expectedPaths[0]]);
});
