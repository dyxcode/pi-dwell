import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { registerReading } from "../reading/index.ts";
import { rpcStorePath } from "./rpc-extensions.ts";

export default function hostedReading(pi: ExtensionAPI): void {
  registerReading(pi, { root: rpcStorePath("reading"), presentation: "hosted" });
}
