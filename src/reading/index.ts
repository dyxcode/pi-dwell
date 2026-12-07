import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { registerReadingMode } from "./pi/reading-mode.ts";
import { registerSources, type SourceToolOptions } from "./pi/sources.ts";
import { registerWebTools } from "./pi/web-tools.ts";

export default async function piCurrent(pi: ExtensionAPI): Promise<void> {
  registerReading(pi);
}

export function registerReading(pi: ExtensionAPI, options?: SourceToolOptions): void {
  registerSources(pi, options);
  registerWebTools(pi);
  registerReadingMode(pi, options?.presentation === "hosted");
}
