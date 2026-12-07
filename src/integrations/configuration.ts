import { isAbsolute, join } from "node:path";
import { readPrivateFile } from "../local/files.ts";
import { hasCode } from "../local/paths.ts";
import { isRecord } from "../runtime/pi-rpc.ts";
import { isLibraryBinding } from "../shared/library.ts";
import type { CurrentLibraryConfig } from "./current.ts";
import type { DistillConfiguration } from "./distill.ts";

export interface IntegrationsConfiguration {
  distill?: DistillConfiguration;
  current?: CurrentLibraryConfig;
}

function absolutePath(value: unknown): value is string {
  return typeof value === "string" && isAbsolute(value) && !value.includes("\0");
}

export async function readIntegrations(dataDir: string): Promise<IntegrationsConfiguration> {
  let text: string;
  try {
    text = await readPrivateFile(join(dataDir, "integrations.json"));
  } catch (error) {
    if (hasCode(error, "ENOENT")) return {};
    throw error;
  }
  const invalid = () =>
    new Error(
      "Invalid integrations.json. Use version 2, absolute local store paths, and a Current binding name.",
    );
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    throw invalid();
  }
  if (
    !isRecord(value) ||
    (value.version !== 1 && value.version !== 2) ||
    Object.keys(value).some((key) => !["version", "distill", "current"].includes(key))
  )
    throw invalid();
  const configuration: IntegrationsConfiguration = {};
  // Version 1 named external builds. Validate the legacy shape, but never load or rewrite those paths.
  const legacy = value.version === 1;
  if (value.distill !== undefined) {
    const distill = value.distill;
    if (
      !isRecord(distill) ||
      !absolutePath(distill.database) ||
      (legacy && !absolutePath(distill.module)) ||
      Object.keys(distill).length !== (legacy ? 2 : 1)
    )
      throw invalid();
    configuration.distill = { database: distill.database };
  }
  if (value.current !== undefined) {
    const current = value.current;
    if (
      !isRecord(current) ||
      !absolutePath(current.root) ||
      !isLibraryBinding(current.binding) ||
      (legacy && !absolutePath(current.module)) ||
      Object.keys(current).length !== (legacy ? 3 : 2)
    )
      throw invalid();
    configuration.current = {
      root: current.root,
      binding: current.binding,
    };
  }
  return configuration;
}
