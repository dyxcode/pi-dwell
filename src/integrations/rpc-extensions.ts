import { readFile } from "node:fs/promises";
import { basename, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { hasCode } from "../local/paths.ts";
import { isRecord } from "../runtime/pi-rpc.ts";

export interface RpcStores {
  memory?: string;
  reading?: string;
}

const storeEnvironment = {
  memory: "DWELL_RPC_MEMORY_DATABASE",
  reading: "DWELL_RPC_LIBRARY_ROOT",
} as const;

const extensionPaths = {
  memory: fileURLToPath(new URL("./rpc-memory.ts", import.meta.url)),
  reading: fileURLToPath(new URL("./rpc-reading.ts", import.meta.url)),
};

export function rpcExtensions(stores: RpcStores) {
  const paths: string[] = [];
  const env: NodeJS.ProcessEnv = {};
  for (const name of ["memory", "reading"] as const) {
    const path = stores[name];
    if (path === undefined) continue;
    paths.push(extensionPaths[name]);
    env[storeEnvironment[name]] = path;
  }
  return { paths, env };
}

export function rpcStorePath(name: keyof RpcStores): string {
  const path = process.env[storeEnvironment[name]];
  if (!path || !isAbsolute(path) || path.includes("\0"))
    throw new Error(`Dwell did not provide an absolute store path for hosted ${name}.`);
  return path;
}

/** Check direct legacy checkout entries only; Pi still owns resource resolution. */
export async function requireLegacyPackagesRemoved(agentDirectory: string): Promise<void> {
  let settings: unknown;
  try {
    const text = await readFile(join(agentDirectory, "settings.json"), "utf8");
    settings = JSON.parse(text.replace(/^\uFEFF/u, ""));
  } catch (error) {
    if (hasCode(error, "ENOENT")) return;
    throw new Error(
      "Dwell could not read the Pi profile's settings.json. Check the file before opening a session.",
    );
  }
  if (!isRecord(settings) || !Array.isArray(settings.packages)) return;
  const legacy = new Set<string>();
  for (const entry of settings.packages) {
    const source = isRecord(entry) ? entry.source : entry;
    if (typeof source !== "string" || !/^(?:\.{1,2}\/|~\/|\/)/u.test(source)) continue;
    const name = basename(resolve(agentDirectory, source));
    if (name === "pi-current" || name === "pi-distill") legacy.add(name);
  }
  if (legacy.size > 0)
    throw new Error(
      `Remove the legacy ${[...legacy].sort().join(" and ")} checkout entries from packages in the Pi profile's settings.json before opening a Dwell session. Dwell loads its configured adapters directly.`,
    );
}
