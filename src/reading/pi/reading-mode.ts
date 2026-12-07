import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const modeEntry = "pi-current-reading-mode";
const evidenceEntry = "pi-current-model-visible-reading-evidence";
const offlineTool = "current_library_search";
const readingWorkflowTools = new Set([
  offlineTool,
  "current_reading_find",
  "current_reading_interpret",
  "current_reading_respond",
]);

function readingState({ sessionManager }: ExtensionContext): {
  manual: boolean;
  evidence: boolean;
} {
  // These are session controls, not messages. Neither compaction nor navigating
  // to an earlier branch should restore broader tool access within the session.
  let manual: boolean | undefined;
  let evidence = false;
  const entries = sessionManager.getEntries();
  for (let i = entries.length - 1; i >= 0; i--) {
    const entry = entries[i];
    if (entry?.type !== "custom") continue;
    if (entry.customType === evidenceEntry && entry.data === true) evidence = true;
    if (entry.customType === modeEntry && typeof entry.data === "boolean" && manual === undefined)
      manual = entry.data;
    if (evidence && manual !== undefined) break;
  }
  return { manual: manual ?? false, evidence };
}

function activateTools(pi: ExtensionAPI, names: Iterable<string>): void {
  const active = pi.getActiveTools();
  const registered = new Set(pi.getAllTools().map((tool) => tool.name));
  const missing = [...names].filter((name) => registered.has(name) && !active.includes(name));
  if (missing.length > 0) pi.setActiveTools([...active, ...missing]);
}

/** Call before returning untrusted reading evidence in a model-visible result. */
export function markReadingEvidence(pi: ExtensionAPI, ctx: ExtensionContext): void {
  const { manual, evidence } = readingState(ctx);
  if (!evidence) pi.appendEntry(evidenceEntry, true);
  if (!manual) activateTools(pi, readingWorkflowTools);
}

export function registerReadingMode(pi: ExtensionAPI): void {
  const offlineDescription =
    "search the local library. Read saved articles in Dwell's Library view.";
  const restoreReadingTools = (ctx: ExtensionContext) => {
    const { manual, evidence } = readingState(ctx);
    if (manual) activateTools(pi, [offlineTool]);
    else if (evidence) activateTools(pi, readingWorkflowTools);
    else activateTools(pi, ["tool_search"]);
  };
  // Pi's CLI registers its generic discovery tool inactive. Explicitly enable
  // it for normal chat, but never let protected turns discover unrelated tools.
  pi.on("session_start", (_event, ctx) => restoreReadingTools(ctx));
  pi.on("session_tree", (_event, ctx) => restoreReadingTools(ctx));
  pi.registerCommand("reading", {
    description: "Toggle offline reading tool access: /reading [on|off|status]",
    async handler(args, ctx) {
      const action = args.trim();
      const { manual, evidence } = readingState(ctx);
      let next: boolean;
      switch (action) {
        case "":
          next = !manual;
          break;
        case "on":
          next = true;
          break;
        case "off":
          next = false;
          break;
        case "status":
          next = manual;
          break;
        default:
          ctx.ui.notify("Usage: /reading [on|off|status]", "warning");
          return;
      }
      if (next !== manual) {
        pi.appendEntry(modeEntry, next);
        restoreReadingTools(ctx);
      }
      const message = next
        ? `Reading mode is on. The agent can only ${offlineDescription}`
        : evidence
          ? "Manual reading mode is off. Automatic reading protection is still active in this session. Start a fresh session for normal tool access."
          : "Reading mode is off. Normal tool access has resumed.";
      ctx.ui.notify(message, "info");
    },
  });

  pi.on("tool_call", (event, ctx) => {
    if (event.toolName === offlineTool) return;
    const { manual, evidence } = readingState(ctx);
    if (manual)
      return {
        block: true,
        reason: `Reading mode is on. The agent can only ${offlineDescription}`,
      };
    if (evidence && !readingWorkflowTools.has(event.toolName))
      return {
        block: true,
        reason:
          "Automatic reading protection restricts the agent to reading tools after retrieved evidence enters the session. Start a fresh session for normal tool access.",
      };
  });
}
