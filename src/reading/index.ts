import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { registerReadingMode } from "./pi/reading-mode.ts";
import { registerReadingTools } from "./pi/tools.ts";
import { registerWebTools } from "./pi/web-tools.ts";
import { dataRoot } from "./sources/paths.ts";

export default function registerReading(pi: ExtensionAPI, root = dataRoot()): void {
  registerReadingTools(pi, root);
  registerWebTools(pi);
  registerReadingMode(pi);
  // Do not register interpretation until Dwell provides an explicit consent flow.
}
