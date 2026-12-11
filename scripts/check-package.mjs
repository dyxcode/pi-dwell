import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const handbookFiles = [
  "docs/handbook/README.md",
  "docs/handbook/implementation/README.md",
  "docs/handbook/implementation/host-service.md",
  "docs/handbook/implementation/browser-access.md",
  "docs/handbook/implementation/session-lifecycle.md",
  "docs/handbook/implementation/session-names.md",
  "docs/handbook/implementation/models.md",
  "docs/handbook/implementation/send-message.md",
  "docs/handbook/implementation/stop-work.md",
  "docs/handbook/implementation/reconnect.md",
  "docs/handbook/implementation/saved-history.md",
  "docs/handbook/implementation/compose-message.md",
  "docs/handbook/implementation/read-conversation.md",
  "docs/handbook/implementation/memory.md",
  "docs/handbook/implementation/library.md",
  "docs/handbook/implementation/history-retirement.md",
  "docs/handbook/cli-service.md",
  "docs/handbook/contracts.md",
  "docs/handbook/development.md",
  "docs/handbook/errors.md",
  "docs/handbook/examples.md",
  "docs/handbook/glossary.md",
  "docs/handbook/guide.md",
  "docs/handbook/http-auth.md",
  "docs/handbook/quick-start.md",
  "docs/handbook/reference.md",
  "docs/handbook/runtime.md",
  "docs/handbook/sessions-storage.md",
  "docs/handbook/source-map.md",
  "docs/handbook/system.md",
  "docs/handbook/test-map.md",
  "docs/handbook/tutorials.md",
  "docs/handbook/web-client.md",
];

const translatedHandbookFiles = handbookFiles.map((path) =>
  path.replace("docs/handbook/", "docs/i18n/zh-CN/handbook/"),
);

const readingJavaScript = [
  "src/reading/library/schema.mjs",
  "src/reading/library/validation.mjs",
  "src/reading/library/worker.mjs",
  "src/reading/sources/content-limits.mjs",
  "src/reading/web/extract-worker.mjs",
];

const root = fileURLToPath(new URL("../", import.meta.url));
const temporary = mkdtempSync(join(tmpdir(), "pi-dwell-pack-"));
try {
  const output = execFileSync(
    "npm",
    ["pack", "--dry-run", "--json", "--ignore-scripts", "--cache", temporary],
    {
      cwd: root,
      encoding: "utf8",
    },
  );
  /** @type {unknown} */
  const entries = JSON.parse(output);
  assert.ok(Array.isArray(entries) && entries.length === 1);
  /** @type {unknown} */
  const entry = entries[0];
  assert.ok(entry && typeof entry === "object" && "files" in entry && Array.isArray(entry.files));
  /** @type {unknown[]} */
  const files = entry.files;
  const paths = files.map((file) => {
    assert.ok(file && typeof file === "object" && "path" in file && typeof file.path === "string");
    return file.path;
  });
  for (const path of paths) {
    assert.ok(
      /^src\/(?:[a-z-]+\/)*[a-z-]+\.ts$/.test(path) ||
        [
          "package.json",
          "LICENSE",
          "README.md",
          "docs/i18n/zh-CN/README.md",
          ...handbookFiles,
          ...translatedHandbookFiles,
          ...readingJavaScript,
        ].includes(path),
      `Unexpected package file: ${path}`,
    );
  }
  for (const required of [
    ...handbookFiles,
    ...translatedHandbookFiles,
    "LICENSE",
    "src/cli.ts",
    "src/server/http.ts",
    "src/server/access.ts",
    "src/server/sse.ts",
    "src/scheduler/background.ts",
    "src/runtime/pi-process.ts",
    "src/runtime/pi-rpc.ts",
    "src/runtime/pi-history.ts",
    "src/sessions/service.ts",
    "src/sessions/events.ts",
    "src/sessions/history.ts",
    "src/storage/catalog.ts",
    "src/shared/sessions.ts",
    "src/shared/turns.ts",
    "src/shared/events.ts",
    "src/shared/history.ts",
    "src/clients/cli/runtime.ts",
    "src/clients/web/client.ts",
    "src/clients/web/input.ts",
    "src/clients/web/events.ts",
    "src/clients/web/transport.ts",
    "src/clients/web/page.ts",
    "src/clients/web/script.ts",
    "src/server/session-discovery.ts",
    "src/shared/discovery.ts",
    "src/integrations/rpc-extensions.ts",
    "src/integrations/rpc-memory.ts",
    "src/integrations/rpc-reading.ts",
    "src/memory/host-storage.ts",
    "src/memory/index.ts",
    "src/reading/index.ts",
    "src/reading/library/index.ts",
    "src/reading/pi/tools.ts",
    "src/reading/pi/tool-results.ts",
    ...readingJavaScript,
    "README.md",
    "docs/i18n/zh-CN/README.md",
  ]) {
    assert.ok(paths.includes(required), `Missing package file: ${required}`);
  }
  console.log(`Package boundary checked: ${paths.length} files; local agent records excluded.`);
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
