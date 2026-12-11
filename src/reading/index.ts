import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { registerReadingMode } from "./pi/reading-mode.ts";
import { type ReadingOptions, registerReadingTools } from "./pi/tools.ts";
import { registerWebTools } from "./pi/web-tools.ts";
import { dataRoot } from "./sources/paths.ts";

export default function registerReading(
  pi: ExtensionAPI,
  root = dataRoot(),
  options?: ReadingOptions,
): void {
  registerReadingTools(pi, root, options);
  registerWebTools(pi);
  registerReadingMode(pi);
  // Do not register interpretation until Dwell provides an explicit consent flow.
}
