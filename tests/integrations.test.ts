import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { readIntegrations } from "../src/integrations/configuration.ts";

test("optional integrations normalize legacy and store-only configuration", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "dwell-integrations-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  assert.deepEqual(await readIntegrations(root), {});
  const stores = {
    distill: { database: join(root, "memories.sqlite") },
    current: { root: join(root, "library"), binding: "Existing.binding" },
  };
  const legacy = {
    version: 1,
    distill: { ...stores.distill, module: join(root, "host-storage.js") },
    current: { ...stores.current, module: join(root, "library-entry.js") },
  };
  for (const config of [legacy, { version: 2, ...stores }]) {
    await writeFile(join(root, "integrations.json"), JSON.stringify(config), { mode: 0o600 });
    assert.deepEqual(await readIntegrations(root), stores);
  }
  for (const invalid of [
    { ...legacy, version: 2 },
    { version: 1, ...stores },
    { version: 3, ...stores },
    { ...legacy, distill: { ...legacy.distill, module: "https://example.com/module.js" } },
    { version: 2, distill: { database: "memories.sqlite" } },
    { version: 2, current: { ...stores.current, binding: "42/invalid" } },
    { version: 2, distill: { ...stores.distill, extra: true } },
  ]) {
    await writeFile(join(root, "integrations.json"), JSON.stringify(invalid));
    await assert.rejects(readIntegrations(root), /Invalid integrations.json/);
  }
});
