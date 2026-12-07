import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { registerDistill } from "../memory/index.ts";
import { rpcStorePath } from "./rpc-extensions.ts";

export default function hostedMemory(pi: ExtensionAPI): void {
  registerDistill(pi, rpcStorePath("memory"));
}
