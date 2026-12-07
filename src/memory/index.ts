import { LocalDiagnostics } from "./diagnostics/recorder.ts";
import { getAgentDir, VERSION, type ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { existsSync, readFileSync } from "node:fs";
import { ConsolidationCoordinator } from "./distill/coordinator.ts";
import { MemoryTools } from "./memory/retrieval.ts";
import { registerLifecycle } from "./pi/lifecycle.ts";
import { registerMemoryTools } from "./pi/tools.ts";
import { CleanupCoordinator } from "./retention/coordinator.ts";
import { SessionUsageCoordinator } from "./retention/usage.ts";
import { openMemoryStore, resolveMemoryDatabasePath } from "./storage/path.ts";
import { SQLiteMemoryStore } from "./storage/store.ts";

export default function piDistill(pi: ExtensionAPI): void {
  registerDistill(pi);
}

export function registerDistill(pi: ExtensionAPI, database?: string): void {
  const agentDir = getAgentDir();
  const openStore =
    database === undefined
      ? () => openMemoryStore(agentDir)
      : () => new SQLiteMemoryStore(database);
  const hasStore = () => existsSync(database ?? resolveMemoryDatabasePath(agentDir));
  const diagnostics = new LocalDiagnostics({
    agentDir,
    piVersion: VERSION,
    extensionVersion: extensionVersion(),
  });
  const memoryTools = new MemoryTools(openStore, diagnostics);
  const cleanup = new CleanupCoordinator({ diagnostics, openStore, hasStore });
  const consolidation = new ConsolidationCoordinator({
    diagnostics,
    openStore,
    hasStore,
    onProgress: () => cleanup.wake(),
  });
  const usage = new SessionUsageCoordinator({
    diagnostics,
    namespace: database ?? agentDir,
    openStore,
  });

  registerMemoryTools(pi, memoryTools);
  registerLifecycle(pi, memoryTools, consolidation, usage, cleanup, diagnostics);
}

function extensionVersion(): string {
  try {
    const manifest: unknown = JSON.parse(
      readFileSync(new URL("../../package.json", import.meta.url), "utf8"),
    );
    return typeof manifest === "object" &&
      manifest !== null &&
      "version" in manifest &&
      typeof manifest.version === "string"
      ? manifest.version
      : "unknown";
  } catch {
    return "unknown";
  }
}
