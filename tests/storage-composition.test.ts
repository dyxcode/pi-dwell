import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { isHistoryPage } from "../src/shared/history.ts";
import { join } from "node:path";
import { test } from "node:test";
import { openHostStorageV1, type HostStorageV1 } from "../src/memory/host-storage.ts";
import { SQLiteMemoryStore } from "../src/memory/storage/store.ts";
import { type ContentLibrary, openContentLibrary } from "../src/reading/library/index.ts";
import { writeSources } from "../src/reading/reading/sources.ts";
import { startHost, type RunningHost } from "../src/server/http.ts";
import { isSessionInfo } from "../src/shared/sessions.ts";
import { isTurnInfo, type TurnInfo } from "../src/shared/turns.ts";
import { createPiEnvironment, piTestLauncher } from "./fixtures/pi-environment.ts";

interface CompositionCase {
  name: string;
  withDistill: boolean;
  withCurrent: boolean;
}

const cases: CompositionCase[] = [
  { name: "standalone", withDistill: false, withCurrent: false },
  { name: "Distill only", withDistill: true, withCurrent: false },
  { name: "Current only", withDistill: false, withCurrent: true },
  { name: "Distill and Current", withDistill: true, withCurrent: true },
];

for (const configuration of cases) {
  test(`storage composition: ${configuration.name} supports native sessions and restart`, async (t) => {
    const environment = await createPiEnvironment();
    const dataDir = join(environment.root, `dwell-${configuration.name.replaceAll(" ", "-")}`);
    const currentRoot = join(environment.root, "current-library");
    const distillDatabase = join(environment.root, "distill.sqlite");
    let writer: ContentLibrary | undefined;
    let inspector: HostStorageV1 | undefined;
    let host: RunningHost | undefined;

    t.after(async () => {
      try {
        await host?.close();
      } finally {
        try {
          inspector?.close();
        } finally {
          try {
            await writer?.close();
          } finally {
            await environment.cleanup();
          }
        }
      }
    });

    await mkdir(dataDir, { recursive: true, mode: 0o700 });
    let exactReference: { binding: string; itemId: string; versionId: string } | undefined;
    let latestVersionId: string | undefined;
    if (configuration.withCurrent) {
      await writeSources(currentRoot, []);
      writer = openContentLibrary({ root: currentRoot });
      const original = await saveCurrentVersion(writer, "article-one", "Original exact version.");
      const latest = await saveCurrentVersion(writer, "article-one", "Newer current version.");
      latestVersionId = latest.versionId;
      exactReference = {
        binding: "composition-current",
        itemId: original.itemId,
        versionId: original.versionId,
      };
    }
    if (configuration.withDistill) {
      const store = new SQLiteMemoryStore(distillDatabase);
      try {
        store.save({
          id: "legacy-memory",
          content: "Memory in the configured database.",
          createdAt: "2026-11-17T00:00:00.000Z",
        });
      } finally {
        store.close();
      }
      inspector = openHostStorageV1(distillDatabase);
    }

    const integrations = {
      version: 1,
      ...(configuration.withDistill
        ? {
            distill: {
              module: join(environment.root, "missing-distill.js"),
              database: distillDatabase,
            },
          }
        : {}),
      ...(configuration.withCurrent
        ? {
            current: {
              module: join(environment.root, "missing-current.js"),
              root: currentRoot,
              binding: "composition-current",
            },
          }
        : {}),
    };
    if (configuration.withDistill || configuration.withCurrent)
      await writeFile(join(dataDir, "integrations.json"), JSON.stringify(integrations), {
        mode: 0o600,
      });

    const settingsPath = join(environment.agentDir, "settings.json");
    const initialSettings: unknown = JSON.parse(await readFile(settingsPath, "utf8"));
    assert.ok(isRecord(initialSettings));
    const settings = JSON.stringify({ ...initialSettings, defaultProjectTrust: "always" });
    await writeFile(settingsPath, settings);
    const globalExtensions = join(environment.agentDir, "extensions");
    const projectExtensions = join(environment.cwd, ".pi", "extensions");
    const toolsPath = join(environment.root, "tools.json");
    const startupPath = join(environment.root, "startup.log");
    await mkdir(globalExtensions);
    await mkdir(projectExtensions, { recursive: true });
    await writeFile(
      join(globalExtensions, "report.ts"),
      `
      import { appendFileSync, writeFileSync } from 'node:fs';
      export default (pi) => {
        pi.on('session_start', () => appendFileSync(${JSON.stringify(startupPath)}, 'global\u005cn'));
        pi.on('before_agent_start', () => {
          writeFileSync(${JSON.stringify(toolsPath)}, JSON.stringify(pi.getAllTools().map((tool) => tool.name)));
        });
      };
    `,
    );
    await writeFile(
      join(projectExtensions, "report.ts"),
      `
      import { appendFileSync } from 'node:fs';
      export default (pi) => {
        pi.on('session_start', () => appendFileSync(${JSON.stringify(startupPath)}, 'project\u005cn'));
      };
    `,
    );

    const options = {
      port: 0,
      dataDir,
      sessions: { env: environment.env, extensions: [environment.extensionPath] },
    };
    host = await startHost(options);
    const token = (await readFile(join(dataDir, "auth-token"), "utf8")).trim();
    const request = (path: string, body?: unknown) =>
      fetch(`${host?.url}/api/v1${path}`, {
        method: body === undefined ? "GET" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });

    const configured = await request("/runtime", piTestLauncher());
    assert.equal(configured.status, 200);
    if (configuration.withCurrent && configuration.withDistill) {
      for (const name of ["pi-current", "pi-distill"]) {
        const legacy = join(environment.root, "Projects", name);
        await mkdir(join(legacy, "extensions"), { recursive: true });
        await writeFile(
          join(legacy, "extensions", "index.ts"),
          `
          import { appendFileSync } from 'node:fs';
          export default (pi) => {
            pi.on('session_start', () => appendFileSync(${JSON.stringify(startupPath)}, 'legacy\u005cn'));
          };
        `,
        );
      }
      const legacySettings = JSON.stringify({
        ...initialSettings,
        defaultProjectTrust: "always",
        packages: ["../Projects/pi-current", { source: "../Projects/pi-distill" }],
      });
      await writeFile(settingsPath, legacySettings);
      const blocked = await request("/sessions", {
        requestId: randomUUID(),
        directory: environment.cwd,
        provider: "dwell-test",
        model: "dwell-test",
      });
      assert.equal(blocked.status, 503);
      const refusal = await blocked.text();
      assert.match(refusal, /Remove.*pi-current.*pi-distill.*packages.*settings\.json/u);
      assert.equal(await readFile(settingsPath, "utf8"), legacySettings);
      await assert.rejects(readFile(startupPath, "utf8"), { code: "ENOENT" });
      await writeFile(settingsPath, settings);
    }
    const created = await request("/sessions", {
      requestId: randomUUID(),
      directory: environment.cwd,
      provider: "dwell-test",
      model: "dwell-test",
    });
    assert.equal(created.status, 201);
    const session: unknown = await created.json();
    assert.ok(isSessionInfo(session));

    if (exactReference) {
      const contextResponse = await request(`/sessions/${session.id}/context`);
      assert.equal(contextResponse.status, 200);
      const contextBefore: unknown = await contextResponse.json();
      const added = await request(`/sessions/${session.id}/library-references`, exactReference);
      assert.equal(added.status, 200);
      assert.deepEqual(await added.json(), { references: [exactReference] });
      const contextAfterResponse = await request(`/sessions/${session.id}/context`);
      assert.equal(contextAfterResponse.status, 200);
      assert.deepEqual(await contextAfterResponse.json(), contextBefore);
    }

    if (inspector) {
      const use = inspector
        .listPendingHostUses()
        .find((item) => item.sessionId === session.piSessionId);
      assert.ok(use);
      assert.equal(use.state, "attached");
      assert.ok(use.child);
    }

    const prompt = async (message: string) => {
      const admitted = await request(`/sessions/${session.id}/turns`, {
        requestId: randomUUID(),
        message,
      });
      assert.equal(admitted.status, 202);
      const turn: unknown = await admitted.json();
      assert.ok(isTurnInfo(turn));
      const completed = await waitForTurn(request, session.id, turn.runId);
      assert.equal(completed.status, "completed");
    };
    await prompt("hello");
    assert.deepEqual((await readFile(startupPath, "utf8")).trim().split("\n").sort(), [
      "global",
      "project",
    ]);
    assert.equal(await readFile(settingsPath, "utf8"), settings);
    const tools: unknown = JSON.parse(await readFile(toolsPath, "utf8"));
    assert.ok(Array.isArray(tools));
    for (const name of ["memory_read", "memory_search"])
      assert.equal(
        tools.filter((tool) => tool === name).length,
        configuration.withDistill ? 1 : 0,
        name,
      );
    for (const name of ["current_reading_find", "current_library_search"])
      assert.equal(
        tools.filter((tool) => tool === name).length,
        configuration.withCurrent ? 1 : 0,
        name,
      );
    assert.ok(!tools.includes("current_reading_interpret"));
    assert.ok(!tools.includes("current_library_read"));
    if (configuration.withDistill) await prompt("composition memory");
    if (configuration.withCurrent) await prompt("composition library");
    if (exactReference) {
      const piContext = await request(`/sessions/${session.id}/context`);
      assert.equal(piContext.status, 200);
      assert.ok(
        !(await piContext.text()).includes("Original exact version."),
        "saved Current text is not injected into Pi context",
      );
    }

    const history = await request(`/sessions/${session.id}/history`);
    assert.equal(history.status, 200);
    const historyValue: unknown = await history.json();
    assert.ok(isHistoryPage(historyValue));
    assert.ok(historyValue.entries.length > 0);
    const toolResult = (name: string) => {
      const results = historyValue.entries.filter(
        (entry) => entry.toolName === name && entry.role === "toolResult",
      );
      assert.equal(results.length, 1);
      assert.notEqual(results[0]?.error, true);
      return results[0]?.blocks.map((block) => block.text).join("\n") ?? "";
    };
    if (configuration.withDistill)
      assert.match(toolResult("memory_read"), /Memory in the configured database\./u);
    if (exactReference) {
      const result = toolResult("current_library_search");
      assert.ok(latestVersionId && result.includes(latestVersionId));
      assert.ok(result.includes(exactReference.itemId));
      assert.ok(!result.includes("Newer current version."));
      const webSearch = await request("/library/search", {
        query: "Synthetic composition fixture",
      });
      assert.equal(webSearch.status, 200);
      assert.match(await webSearch.text(), /Newer current version\./u);
    }

    const renamed = await request(`/sessions/${session.id}/name`, {
      displayName: "Shared composition session",
      expectedRevision: 0,
    });
    assert.equal(renamed.status, 200);
    const renamedSession: unknown = await renamed.json();
    assert.ok(isSessionInfo(renamedSession));
    assert.equal(renamedSession.displayName, "Shared composition session");
    assert.equal(renamedSession.metadataRevision, 1);

    const closed = await request(`/sessions/${session.id}/close`, {});
    assert.equal(closed.status, 200);
    const closedSession: unknown = await closed.json();
    assert.ok(isSessionInfo(closedSession));
    assert.equal(closedSession.runtimeState, "closed");
    if (inspector) assert.deepEqual(inspector.listPendingHostUses(), []);

    await host.close();
    host = undefined;
    host = await startHost(options);
    const afterRestart = await request(`/sessions/${session.id}`);
    assert.equal(afterRestart.status, 200);
    const persisted: unknown = await afterRestart.json();
    assert.ok(isSessionInfo(persisted));
    assert.equal(persisted.displayName, "Shared composition session");
    assert.equal(persisted.metadataRevision, 1);
    assert.equal(persisted.runtimeState, "closed");

    const savedHistory = await request(`/sessions/${session.id}/history`);
    assert.equal(savedHistory.status, 200);
    const savedHistoryValue: unknown = await savedHistory.json();
    assert.ok(isRecord(savedHistoryValue) && Array.isArray(savedHistoryValue.entries));
    assert.ok(savedHistoryValue.entries.length > 0);

    if (exactReference) {
      const references = await request(`/sessions/${session.id}/library-references`);
      assert.equal(references.status, 200);
      assert.deepEqual(await references.json(), { references: [exactReference] });
      const exact = await request(
        `/library/${exactReference.binding}/items/${exactReference.itemId}/versions/${exactReference.versionId}`,
      );
      assert.equal(exact.status, 200);
      const exactView: unknown = await exact.json();
      assert.ok(isRecord(exactView));
      assert.equal(
        exactView.reference && isRecord(exactView.reference) && exactView.reference.versionId,
        exactReference.versionId,
      );
      assert.equal(exactView.text, "Original exact version.");
    }

    if (configuration.withDistill || configuration.withCurrent) {
      assert.equal(
        await readFile(join(dataDir, "integrations.json"), "utf8"),
        JSON.stringify(integrations),
      );
    }
    if (inspector) {
      const memory = await request("/memory/read", { id: "legacy-memory", expectedRevision: 1 });
      assert.equal(memory.status, 200);
      assert.deepEqual(await memory.json(), {
        id: "legacy-memory",
        revision: 1,
        text: "Memory in the configured database.",
      });
      const opened = await request(`/sessions/${session.id}/open`, {});
      assert.equal(opened.status, 200);
      const use = inspector
        .listPendingHostUses()
        .find((item) => item.sessionId === session.piSessionId);
      assert.ok(use?.child && use.sessionFile);
      const read = inspector.acquireSourceRead({
        sessionId: session.piSessionId,
        sessionFile: use.sessionFile,
        cwd: use.cwd,
        ...(use.sourceGeneration === null ? {} : { sourceGeneration: use.sourceGeneration }),
      });
      assert.ok(read, "a short source read can join the reopened session identity");
      read.release();
      const closedAgain = await request(`/sessions/${session.id}/close`, {});
      assert.equal(closedAgain.status, 200);
      assert.deepEqual(inspector.listPendingHostUses(), []);
    }
  });
}

async function waitForTurn(
  request: (path: string, body?: unknown) => Promise<Response>,
  sessionId: string,
  runId: string,
): Promise<TurnInfo> {
  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    const response = await request(`/sessions/${sessionId}/turns/${runId}`);
    assert.equal(response.status, 200);
    const value: unknown = await response.json();
    assert.ok(isTurnInfo(value));
    if (["completed", "failed", "aborted", "interrupted"].includes(value.status)) return value;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error(`Pi turn ${runId} did not finish before the deadline.`);
}

async function saveCurrentVersion(
  writer: ContentLibrary,
  externalId: string,
  text: string,
): Promise<{ itemId: string; versionId: string }> {
  const now = new Date().toISOString();
  const saved = await writer.save({
    batch: {
      id: randomUUID(),
      sourceId: "composition-test",
      collectedAt: now,
      items: [
        {
          sourceId: "composition-test",
          externalId,
          url: "https://example.test/composition-fixture",
          title: "Synthetic composition fixture",
          text,
          retrievedAt: now,
          discoveredAt: now,
          sourceCompleteness: "unknown",
          truncated: false,
        },
      ],
      failures: [],
      stopReason: "complete",
    },
    requestedCount: 1,
    startedAt: now,
  });
  const item = saved.items[0];
  assert.ok(item);
  return { itemId: item.itemId, versionId: item.versionId };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
