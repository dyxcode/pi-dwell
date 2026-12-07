import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { DefaultResourceLoader } from "@earendil-works/pi-coding-agent";
import { openContentLibrary } from "../../../src/reading/library/index.ts";
import { readSources, writeSources } from "../../../src/reading/reading/sources.ts";

const adapter = fileURLToPath(new URL("../../../src/reading/index.ts", import.meta.url));

test("Reading exposes one browser/RPC tool surface and never appends Library cards", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "dwell-reading-rpc-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const agentDir = join(root, "agent");
  await mkdir(agentDir);
  process.env.XDG_DATA_HOME = root;
  process.env.HOME = root;
  process.env.PI_OFFLINE = "1";
  const libraryRoot =
    process.platform === "darwin"
      ? join(root, "Library/Application Support/pi-current")
      : join(root, "pi-current");
  const source = { name: "Fixture", url: "https://example.test/feed", enabled: false };
  await writeSources(libraryRoot, [source]);
  const library = openContentLibrary({ root: libraryRoot });
  const title = "Synthetic RPC article title";
  const text = "Stored article text does not enter the chat.";
  const now = new Date().toISOString();
  const item = (
    await library.save({
      batch: {
        id: randomUUID(),
        sourceId: "reading-fixture",
        collectedAt: now,
        items: [
          {
            sourceId: "reading-fixture",
            externalId: "one",
            url: "https://example.test/article",
            title,
            text,
            discoveredAt: now,
            retrievedAt: now,
            sourceCompleteness: "unknown",
            truncated: false,
          },
        ],
        failures: [],
        stopReason: "complete",
      },
      requestedCount: 1,
      startedAt: now,
    })
  ).items[0];
  await library.close();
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
  const [extension] = loaded.extensions;
  assert.deepEqual([...extension.tools.keys()].sort(), [
    "current_library_remove",
    "current_library_search",
    "current_reading_find",
    "current_reading_respond",
    "current_source_add",
    "current_web_read",
    "current_web_search",
  ]);
  for (const [name, { definition }] of extension.tools) {
    assert.equal(definition.exposure, "deferred", name);
    assert.equal(definition.namespace?.name, name.startsWith("current_web_") ? "web" : "reading");
  }
  assert.deepEqual([...extension.commands.keys()], ["reading"]);
  assert.equal(extension.entryRenderers?.size ?? 0, 0);
  const run = (name, input) => extension.tools.get(name).definition.execute("fixture", input);
  const search = await run("current_library_search", { query: title });
  assert.deepEqual(search.structuredContent.references, [
    { itemId: item.itemId, versionId: item.versionId },
  ]);
  assert.deepEqual(JSON.parse(search.content[0].text), search.structuredContent);
  assert.ok(!JSON.stringify(search).includes(text));

  const duplicate = await run("current_source_add", { name: source.name, url: source.url });
  assert.equal(duplicate.structuredContent.source.enabled, false);
  assert.equal(duplicate.structuredContent.added, false);
  assert.doesNotMatch(duplicate.structuredContent.message, /\/source\b/u);
  assert.deepEqual(await readSources(libraryRoot), [source]);
});
