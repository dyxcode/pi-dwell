import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { access, mkdir, readFile, realpath, unlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import { fileURLToPath } from "node:url";
import { rpcExtensions } from "../src/integrations/rpc-extensions.ts";
import { openContentLibrary } from "../src/reading/library/index.ts";
import { writeSources } from "../src/reading/reading/sources.ts";
import { sourceIdFor } from "../src/reading/sources/import.ts";
import { PiProcess } from "../src/runtime/pi-process.ts";
import { isRecord } from "../src/runtime/pi-rpc.ts";
import { createPiEnvironment, piTestLauncher } from "./fixtures/pi-environment.ts";
const handledExtension = fileURLToPath(
  new URL("./fixtures/pi-handled-extension.ts", import.meta.url),
);
const eventRaceEntry = fileURLToPath(new URL("./fixtures/pi-event-race.ts", import.meta.url));

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((resolvePromise) => {
    resolve = resolvePromise;
  });
  return { promise, resolve };
}

async function waitForFile(path: string, timeoutMs = 5000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      await access(path);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  }
  assert.fail(`Timed out waiting for ${path}.`);
}

async function runtime(
  t: TestContext,
  resumeFile?: string,
  configureEnvironment?: (
    environment: Awaited<ReturnType<typeof createPiEnvironment>>,
  ) => void | Promise<void>,
  extraExtensions: readonly string[] = [],
) {
  const environment = await createPiEnvironment();
  try {
    await configureEnvironment?.(environment);
  } catch (error) {
    await environment.cleanup();
    throw error;
  }
  const options = {
    ...piTestLauncher(),
    cwd: environment.cwd,
    env: environment.env,
    sessionDirectory: environment.sessionDir,
    extensions: [environment.extensionPath, ...extraExtensions],
    provider: "dwell-test",
    model: "dwell-test",
    ...(resumeFile ? { resumeFile } : {}),
  };
  let pi: PiProcess;
  try {
    pi = await PiProcess.start(options);
  } catch (error) {
    await environment.cleanup();
    throw error;
  }
  t.after(async () => {
    await pi.stop();
    await environment.cleanup();
  });
  return { pi, environment, options };
}

async function setProjectTrustDefault(
  environment: Awaited<ReturnType<typeof createPiEnvironment>>,
  defaultProjectTrust: "always" | "never",
  extra: Record<string, unknown> = {},
): Promise<void> {
  const settingsPath = join(environment.agentDir, "settings.json");
  const settings: unknown = JSON.parse(await readFile(settingsPath, "utf8"));
  assert.ok(isRecord(settings));
  await writeFile(
    settingsPath,
    `${JSON.stringify({ ...settings, ...extra, defaultProjectTrust }, null, 2)}\n`,
  );
}

function resourceExtensionSource(marker: string): string {
  return `import { appendFile } from "node:fs/promises";

export default function (pi) {
  pi.on("session_start", async () => {
    const path = process.env.DWELL_TEST_RESOURCE_LOG;
    if (path) await appendFile(path, "${marker}\\n", { mode: 0o600 });
  });
}
`;
}

function resourceSkillSource(name: string, description: string, body: string): string {
  return `---\nname: ${name}\ndescription: ${description}\n---\n\n${body}\n`;
}

function resourcePromptSource(description: string, body: string): string {
  return `---\ndescription: ${description}\n---\n\n${body}\n`;
}

async function writeFixtureFiles(files: Record<string, string>): Promise<void> {
  await Promise.all(
    Object.entries(files).map(async ([path, contents]) => {
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, contents);
    }),
  );
}

test("native Pi resource loading discovers trusted global and project resources and refreshes on reopen", async (t) => {
  const { pi, environment, options } = await runtime(t, undefined, async (env) => {
    await setProjectTrustDefault(env, "always", {
      extensions: ["-extensions/dwell-disabled-resource.ts"],
    });
    const resourceLog = join(env.root, "resource-starts.txt");
    const turnLog = join(env.root, "turns.txt");
    await writeFile(resourceLog, "", { mode: 0o600 });
    await writeFixtureFiles({
      [join(env.agentDir, "extensions", "dwell-global-resource.ts")]:
        resourceExtensionSource("global-resource-v1"),
      [join(env.agentDir, "extensions", "dwell-disabled-resource.ts")]:
        resourceExtensionSource("disabled-resource"),
      [join(env.cwd, ".pi/extensions/dwell-project-resource.ts")]:
        resourceExtensionSource("project-resource-v1"),
      [join(env.agentDir, "skills/dwell-global-resource/SKILL.md")]: resourceSkillSource(
        "dwell-global-resource",
        "global-resource-skill-description-v1",
        "global-resource-skill-body-v1",
      ),
      [join(env.cwd, ".pi/skills/dwell-project-resource/SKILL.md")]: resourceSkillSource(
        "dwell-project-resource",
        "project-resource-skill-description-v1",
        "project-resource-skill-body-v1",
      ),
      [join(env.agentDir, "prompts/global-resource.md")]: resourcePromptSource(
        "global-resource-prompt",
        "global-resource-prompt-body-v1",
      ),
      [join(env.cwd, ".pi/prompts/project-resource.md")]: resourcePromptSource(
        "project-resource-prompt",
        "project-resource-prompt-body-v1",
      ),
    });
    env.env.DWELL_TEST_RESOURCE_LOG = resourceLog;
    env.env.DWELL_TEST_TURN_LOG = turnLog;
  });

  assert.deepEqual(
    (await readFile(environment.env.DWELL_TEST_RESOURCE_LOG ?? "", "utf8"))
      .split("\n")
      .filter(Boolean)
      .sort(),
    ["global-resource-v1", "project-resource-v1"],
  );

  // The RPC fixture has no read/bash tool, so Pi omits skill summaries from its system prompt.
  for (const command of [
    "/skill:dwell-global-resource",
    "/skill:dwell-project-resource",
    "/global-resource",
    "/project-resource",
  ])
    assert.equal((await pi.run(command)).outcome, "completed");
  const initialTurns = await readFile(environment.env.DWELL_TEST_TURN_LOG ?? "", "utf8");
  for (const marker of [
    "global-resource-skill-body-v1",
    "project-resource-skill-body-v1",
    "global-resource-prompt-body-v1",
    "project-resource-prompt-body-v1",
  ])
    assert.ok(
      initialTurns.includes(marker),
      `${marker} must be sent to the offline fixture provider`,
    );

  const globalPrompt = join(environment.agentDir, "prompts", "global-resource.md");
  const globalSkill = join(environment.agentDir, "skills", "dwell-global-resource", "SKILL.md");
  const globalExtension = join(environment.agentDir, "extensions", "dwell-global-resource.ts");
  await Promise.all([
    writeFile(
      globalPrompt,
      resourcePromptSource("global-resource-prompt", "global-resource-prompt-body-v2"),
    ),
    writeFile(
      globalSkill,
      resourceSkillSource(
        "dwell-global-resource",
        "global-resource-skill-description-v2",
        "global-resource-skill-body-v2",
      ),
    ),
    writeFile(globalExtension, resourceExtensionSource("global-resource-v2")),
  ]);

  assert.equal((await pi.run("/global-resource")).outcome, "completed");
  const activeTurns = await readFile(environment.env.DWELL_TEST_TURN_LOG ?? "", "utf8");
  assert.ok(activeTurns.includes("global-resource-prompt-body-v1"));
  assert.ok(!activeTurns.includes("global-resource-prompt-body-v2"));
  assert.ok(!activeTurns.includes("global-resource-v2"));
  assert.ok(
    !(await readFile(environment.env.DWELL_TEST_RESOURCE_LOG ?? "", "utf8")).includes(
      "global-resource-v2",
    ),
  );

  const initialState = await pi.getState();
  assert.ok(initialState.sessionFile);
  await pi.stop();
  const reopened = await PiProcess.start({ ...options, resumeFile: initialState.sessionFile });
  t.after(() => reopened.stop());
  const reopenedResourceLog = await readFile(environment.env.DWELL_TEST_RESOURCE_LOG ?? "", "utf8");
  assert.ok(reopenedResourceLog.includes("global-resource-v2"));
  assert.ok(reopenedResourceLog.includes("project-resource-v1"));
  assert.equal((await reopened.run("/global-resource")).outcome, "completed");
  assert.equal((await reopened.run("/project-resource")).outcome, "completed");
  assert.equal((await reopened.run("/skill:dwell-global-resource")).outcome, "completed");
  const reopenedTurns = await readFile(environment.env.DWELL_TEST_TURN_LOG ?? "", "utf8");
  assert.ok(reopenedTurns.includes("global-resource-prompt-body-v2"));
  assert.ok(reopenedTurns.includes("project-resource-prompt-body-v1"));
  assert.ok(reopenedTurns.includes("global-resource-skill-body-v2"));
});

test("native Pi project trust excludes project resources when the global default is never", async (t) => {
  const { pi, environment } = await runtime(t, undefined, async (env) => {
    await setProjectTrustDefault(env, "never");
    const resourceLog = join(env.root, "resource-starts.txt");
    const turnLog = join(env.root, "turns.txt");
    await writeFile(resourceLog, "", { mode: 0o600 });
    await writeFixtureFiles({
      [join(env.agentDir, "extensions/dwell-global-resource.ts")]:
        resourceExtensionSource("global-resource"),
      [join(env.cwd, ".pi/extensions/dwell-project-resource.ts")]: resourceExtensionSource(
        "untrusted-project-resource",
      ),
      [join(env.cwd, ".pi/skills/dwell-untrusted-resource/SKILL.md")]: resourceSkillSource(
        "dwell-untrusted-resource",
        "untrusted-project-skill-description",
        "untrusted-project-skill-body",
      ),
      [join(env.cwd, ".pi/prompts/untrusted-resource.md")]: resourcePromptSource(
        "untrusted-project-prompt",
        "untrusted-project-prompt-body",
      ),
    });
    env.env.DWELL_TEST_RESOURCE_LOG = resourceLog;
    env.env.DWELL_TEST_TURN_LOG = turnLog;
  });

  assert.deepEqual(
    (await readFile(environment.env.DWELL_TEST_RESOURCE_LOG ?? "", "utf8"))
      .split("\n")
      .filter(Boolean),
    ["global-resource"],
  );
  assert.equal((await pi.run("/untrusted-resource")).outcome, "completed");
  assert.equal((await pi.run("/skill:dwell-untrusted-resource")).outcome, "completed");
  const turns = await readFile(environment.env.DWELL_TEST_TURN_LOG ?? "", "utf8");
  assert.ok(turns.includes("/untrusted-resource"));
  assert.ok(turns.includes("/skill:dwell-untrusted-resource"));
  assert.ok(!turns.includes("untrusted-project-prompt-body"));
});

test("native context loading includes global and ancestors across a Git root once, in order", async (t) => {
  const markers = [
    "DWELL_GLOBAL_CONTEXT",
    "DWELL_ANCESTOR_CONTEXT",
    "DWELL_HOME_CONTEXT",
    "DWELL_PROJECTS_CONTEXT",
    "DWELL_REPO_OVERRIDE_CONTEXT",
    "DWELL_SUBDIR_CLAUDE_CONTEXT",
  ];
  const excluded = ["DWELL_REPO_BASE_CONTEXT", "DWELL_SIBLING_CONTEXT", "DWELL_CHILD_CONTEXT"];
  const { pi, environment } = await runtime(t, undefined, async (env) => {
    const home = env.env.HOME;
    assert.ok(home);
    const projects = join(home, "Projects");
    const repo = join(projects, "example");
    env.cwd = join(repo, "src");
    const sibling = join(projects, "sibling");
    const child = join(env.cwd, "child");
    await Promise.all(
      [join(repo, ".git"), sibling, child].map((path) => mkdir(path, { recursive: true })),
    );
    await writeFile(join(repo, ".git", "HEAD"), "ref: refs/heads/main\n");
    const paths = [
      join(env.agentDir, "AGENTS.md"),
      join(env.root, "AGENTS.md"),
      join(home, "AGENTS.md"),
      join(projects, "AGENTS.md"),
      join(repo, "AGENTS.override.md"),
      join(env.cwd, "CLAUDE.md"),
      join(repo, "AGENTS.md"),
      join(sibling, "AGENTS.md"),
      join(child, "AGENTS.md"),
    ];
    const contents = [...markers, ...excluded];
    await Promise.all(
      paths.map((path, index) => {
        const content = contents[index];
        assert.ok(content);
        return writeFile(path, content);
      }),
    );
    env.env.DWELL_TEST_SYSTEM_PROMPT = join(env.root, "prompt.txt");
  });
  assert.equal((await pi.run("hello")).outcome, "completed");
  const prompt = await readFile(join(environment.root, "prompt.txt"), "utf8");
  let previous = -1;
  for (const marker of markers) {
    const position = prompt.indexOf(marker);
    assert.ok(position > previous, `${marker} must follow its parent context`);
    assert.equal(prompt.split(marker).length - 1, 1, `${marker} must appear once`);
    previous = position;
  }
  for (const marker of excluded) assert.ok(!prompt.includes(marker), `${marker} must be excluded`);
});

test("native context loading deduplicates the agent directory when it is also an ancestor", async (t) => {
  const { pi, environment } = await runtime(t, undefined, async (env) => {
    // Pi deduplicates by path; use the same canonical path as the runtime cwd.
    env.agentDir = await realpath(env.agentDir);
    env.env.PI_CODING_AGENT_DIR = env.agentDir;
    env.cwd = join(env.agentDir, "project");
    await mkdir(env.cwd);
    await writeFile(join(env.agentDir, "AGENTS.override.md"), "DWELL_GLOBAL_OVERRIDE_CONTEXT");
    await writeFile(join(env.agentDir, "AGENTS.md"), "DWELL_GLOBAL_SHADOWED_CONTEXT");
    env.env.DWELL_TEST_SYSTEM_PROMPT = join(env.root, "prompt.txt");
  });
  assert.equal((await pi.run("hello")).outcome, "completed");
  const prompt = await readFile(join(environment.root, "prompt.txt"), "utf8");
  assert.equal(prompt.split("DWELL_GLOBAL_OVERRIDE_CONTEXT").length - 1, 1);
  assert.ok(!prompt.includes("DWELL_GLOBAL_SHADOWED_CONTEXT"));
});

test("sessions without context files retain Pi's default prompt and complete turns", async (t) => {
  const { pi, environment } = await runtime(t, undefined, (env) => {
    env.env.DWELL_TEST_SYSTEM_PROMPT = join(env.root, "prompt.txt");
  });
  assert.equal((await pi.run("hello")).outcome, "completed");
  const prompt = await readFile(join(environment.root, "prompt.txt"), "utf8");
  assert.match(prompt, /You are a coding assistant running inside pi, a coding agent harness/);
});

test("native context remains additive to global SYSTEM and APPEND_SYSTEM customization", async (t) => {
  const { pi, environment } = await runtime(t, undefined, async (env) => {
    await writeFile(join(env.agentDir, "SYSTEM.md"), "DWELL_CUSTOM_SYSTEM");
    await writeFile(join(env.agentDir, "APPEND_SYSTEM.md"), "DWELL_APPEND_SYSTEM");
    await writeFile(join(env.cwd, "AGENTS.md"), "DWELL_CUSTOM_PROJECT_CONTEXT");
    env.env.DWELL_TEST_SYSTEM_PROMPT = join(env.root, "prompt.txt");
  });
  assert.equal((await pi.run("hello")).outcome, "completed");
  const prompt = await readFile(join(environment.root, "prompt.txt"), "utf8");
  for (const marker of [
    "DWELL_CUSTOM_SYSTEM",
    "DWELL_APPEND_SYSTEM",
    "DWELL_CUSTOM_PROJECT_CONTEXT",
  ])
    assert.equal(prompt.split(marker).length - 1, 1);
  assert.ok(!prompt.includes("You are an expert coding assistant operating inside pi"));
});

test("native defaults and model changes work without changing global Pi settings", async (t) => {
  const { pi, environment, options } = await runtime(t);
  await pi.stop();
  const { provider, model, ...nativeOptions } = options;
  const before = await readFile(join(environment.agentDir, "settings.json"), "utf8");
  const native = await PiProcess.start(nativeOptions);
  t.after(() => native.stop());
  const initial = await native.getState();
  assert.equal(initial.model?.provider, provider);
  assert.equal(initial.model?.id, model);
  await native.setModel(provider, "dwell-test-alt");
  const changed = await native.getState();
  assert.equal(changed.model?.provider, provider);
  assert.equal(changed.model?.id, "dwell-test-alt");
  assert.equal(await readFile(join(environment.agentDir, "settings.json"), "utf8"), before);
  await native.stop();
});

test("Pi thinking capabilities are model-specific, clamped, and restored from the session transcript", async (t) => {
  const { pi, environment, options } = await runtime(t);
  const settings = await readFile(join(environment.agentDir, "settings.json"), "utf8");
  await pi.setModel("dwell-test", "dwell-test-reasoning");
  const levels = await pi.getAvailableThinkingLevels();
  assert.deepEqual(levels, ["low", "medium", "high", "xhigh"]);
  assert.equal(await pi.setThinkingLevel("high"), "high");
  assert.equal(await pi.setThinkingLevel("max"), "xhigh");
  assert.equal(await readFile(join(environment.agentDir, "settings.json"), "utf8"), settings);
  assert.equal((await pi.run("hello")).outcome, "completed");

  const state = await pi.getState();
  assert.ok(state.sessionFile);
  await pi.stop();
  const reopened = await PiProcess.start({
    ...options,
    provider: "dwell-test",
    model: "dwell-test-reasoning",
    resumeFile: state.sessionFile,
  });
  t.after(() => reopened.stop());
  assert.equal((await reopened.getState()).thinkingLevel, "xhigh");
  assert.deepEqual(await reopened.getAvailableThinkingLevels(), levels);
  assert.equal(await readFile(join(environment.agentDir, "settings.json"), "utf8"), settings);
});

test("reopening a saved Pi transcript keeps its native model and thinking despite stale launch selections", async (t) => {
  const { pi, options } = await runtime(t);
  await pi.setModel("dwell-test", "dwell-test-reasoning");
  await pi.setThinkingLevel("high");
  assert.equal((await pi.run("hello")).outcome, "completed");
  const saved = await pi.getState();
  assert.ok(saved.sessionFile);

  await pi.stop();
  const reopened = await PiProcess.start({ ...options, resumeFile: saved.sessionFile });
  t.after(() => reopened.stop());
  const resumed = await reopened.getState();
  assert.equal(resumed.model?.provider, "dwell-test");
  assert.equal(resumed.model?.id, "dwell-test-reasoning");
  assert.equal(resumed.thinkingLevel, "high");
});

test("real Pi performs a tool turn, saves history, and reopens the same session", async (t) => {
  const { pi, options } = await runtime(t);
  const initial = await pi.getState();
  assert.equal(pi.state, "ready");
  assert.equal(initial.messageCount, 0);
  assert.ok(initial.sessionFile);
  const initialEntries = await pi.getEntries();
  assert.ok(initialEntries.entries.length > 0);
  assert.equal(initialEntries.leafId, initialEntries.entries.at(-1)?.id);
  await assert.rejects(access(initial.sessionFile));
  const events: string[] = [];
  pi.subscribe((event) => {
    events.push(event.type);
  });
  const result = await pi.run("tool");
  assert.equal(result.outcome, "completed");
  assert.ok(events.includes("tool_execution_end"));
  assert.equal(events.at(-1), "agent_settled");
  const before = await pi.getMessages();
  assert.ok(before.some((message) => message.role === "toolResult"));
  const history = await pi.getEntries();
  assert.ok(history.entries.length > 0);
  assert.ok(history.entries.length > initialEntries.entries.length);
  assert.deepEqual(history.entries.slice(0, initialEntries.entries.length), initialEntries.entries);
  assert.ok(history.entries.every((entry) => entry.id.length > 0 && entry.type.length > 0));
  assert.equal(history.leafId, history.entries.at(-1)?.id);
  await pi.stop();
  assert.equal(pi.state, "exited");
  const reopened = await PiProcess.start({ ...options, resumeFile: initial.sessionFile });
  t.after(() => reopened.stop());
  assert.equal((await reopened.getState()).sessionId, initial.sessionId);
  assert.deepEqual(await reopened.getMessages(), before);
  assert.deepEqual(await reopened.getEntries(), history);
  await reopened.stop();
  await unlink(initial.sessionFile);
  await assert.rejects(
    PiProcess.start({ ...options, resumeFile: initial.sessionFile }),
    /session|ENOENT/i,
  );
});

test("startRun exposes prompt acceptance separately from settled outcome", async (t) => {
  const { pi } = await runtime(t);
  let streaming!: () => void;
  const started = new Promise<void>((resolve) => {
    streaming = resolve;
  });
  const unsubscribe = pi.subscribe((event) => {
    if (event.type === "message_update") streaming();
  });

  const run = pi.startRun("slow");
  assert.deepEqual(pi.activeExecution, { source: "dwell" });
  assert.equal(pi.state, "running");
  await started;
  assert.equal(await run.accepted, "started");
  assert.equal(pi.state, "running");
  unsubscribe();
  await pi.abort();
  assert.equal((await run.settled).outcome, "aborted");
  assert.equal(pi.activeExecution, undefined);
});

test("extension-handled no-op and custom input stay truthful without a model turn", async (t) => {
  const { pi, environment } = await runtime(
    t,
    undefined,
    (env) => {
      env.env.DWELL_TEST_TURN_LOG = join(env.root, "provider-turns.txt");
    },
    [handledExtension],
  );
  const noOp = await pi.run("handled-noop");
  assert.equal(noOp.outcome, "handled");
  assert.equal(pi.state, "ready");
  await assert.rejects(access(environment.env.DWELL_TEST_TURN_LOG ?? ""), { code: "ENOENT" });

  const custom = await pi.run("handled-custom");
  assert.equal(custom.outcome, "handled");
  assert.equal(pi.state, "ready");
  const history = await pi.getEntries();
  const serialized = JSON.stringify(history.entries);
  assert.match(serialized, /The extension handled this input/u);
  assert.doesNotMatch(serialized, /"role":"assistant"/u);
  await assert.rejects(access(environment.env.DWELL_TEST_TURN_LOG ?? ""), { code: "ENOENT" });
});

test("a handled input that starts native work before acknowledgement transfers run ownership", {
  timeout: 10_000,
}, async (t) => {
  const { pi } = await runtime(t, undefined, undefined, [handledExtension]);
  const nativeStarted = deferred<string>();
  const nativeSettled = deferred<{ executionId: string; outcome: string }>();
  pi.subscribeNativeExecution((event) => {
    if (event.type === "started") nativeStarted.resolve(event.executionId);
    else nativeSettled.resolve({ executionId: event.executionId, outcome: event.result.outcome });
  });

  const handled = pi.startRun("handled-followup-before");
  assert.equal(await handled.accepted, "handled");
  assert.equal((await handled.settled).outcome, "handled");
  const executionId = await nativeStarted.promise;
  assert.deepEqual(pi.activeExecution, { source: "native", executionId });
  assert.equal(pi.state, "running");
  await pi.abort();
  assert.deepEqual(await nativeSettled.promise, { executionId, outcome: "aborted" });
  assert.equal(pi.state, "ready");
});

test("a native follow-up before prompt acknowledgement keeps native run ownership", async (t) => {
  const environment = await createPiEnvironment();
  let pi: PiProcess | undefined;
  t.after(async () => {
    await pi?.stop();
    await environment.cleanup();
  });
  pi = await PiProcess.start({
    executable: process.execPath,
    entryPoint: eventRaceEntry,
    cwd: environment.cwd,
    env: environment.env,
    sessionDirectory: environment.sessionDir,
  });
  const nativeStarted = deferred<string>();
  const nativeSettled = deferred<{ executionId: string; outcome: string }>();
  pi.subscribeNativeExecution((event) => {
    if (event.type === "started") nativeStarted.resolve(event.executionId);
    else nativeSettled.resolve({ executionId: event.executionId, outcome: event.result.outcome });
  });

  const run = pi.startRun("hello");
  assert.equal(await run.accepted, "started");
  assert.equal((await run.settled).outcome, "completed");
  const active = pi.activeExecution;
  assert.ok(active?.source === "native");
  assert.equal(await nativeStarted.promise, active.executionId);
  assert.equal(pi.state, "running");

  await pi.abort();
  assert.deepEqual(await nativeSettled.promise, {
    executionId: active.executionId,
    outcome: "aborted",
  });
  assert.equal(pi.state, "ready");
});

test("an extension can start a new idle execution without losing Pi runtime health", {
  timeout: 10_000,
}, async (t) => {
  const { pi } = await runtime(t, undefined, (environment) => {
    environment.env.DWELL_TEST_NATIVE_PROMPT = "slow";
  });
  const nativeStarted = deferred<string>();
  const nativeSettled = deferred<{
    executionId: string;
    outcome: string;
    error?: string;
  }>();
  pi.subscribeNativeExecution((event) => {
    if (event.type === "started") nativeStarted.resolve(event.executionId);
    else nativeSettled.resolve({ executionId: event.executionId, ...event.result });
  });

  assert.equal((await pi.run("hello")).outcome, "completed");
  const executionId = await nativeStarted.promise;
  assert.equal(pi.state, "running");
  assert.deepEqual(pi.activeExecution, { source: "native", executionId });
  await assert.rejects(pi.run("competing prompt"), /busy/i);
  await pi.abort();
  assert.deepEqual(await nativeSettled.promise, { executionId, outcome: "aborted" });
  assert.equal(pi.activeExecution, undefined);
  assert.equal(pi.state, "ready");
});

test("a native extension execution reports normal completion", { timeout: 10_000 }, async (t) => {
  const { pi } = await runtime(t, undefined, (environment) => {
    environment.env.DWELL_TEST_NATIVE_PROMPT = "native complete";
  });
  const nativeSettled = deferred<{ executionId: string; outcome: string }>();
  assert.equal((await pi.run("hello")).outcome, "completed");
  pi.subscribeNativeExecution((event) => {
    if (event.type === "settled")
      nativeSettled.resolve({ executionId: event.executionId, outcome: event.result.outcome });
  });

  const result = await nativeSettled.promise;
  assert.equal(result.outcome, "completed");
  assert.equal(pi.activeExecution, undefined);
  assert.equal(pi.state, "ready");
});

test("a native extension provider failure is observed without failing RPC transport", {
  timeout: 10_000,
}, async (t) => {
  const { pi } = await runtime(t, undefined, (environment) => {
    environment.env.DWELL_TEST_NATIVE_PROMPT = "fail";
  });
  const nativeSettled = deferred<{
    executionId: string;
    outcome: string;
    error?: string;
  }>();
  pi.subscribeNativeExecution((event) => {
    if (event.type === "settled")
      nativeSettled.resolve({ executionId: event.executionId, ...event.result });
  });

  assert.equal((await pi.run("hello")).outcome, "completed");
  const result = await nativeSettled.promise;
  assert.equal(result.outcome, "failed");
  assert.match(result.error ?? "", /synthetic scripted provider failure/i);
  assert.equal(pi.activeExecution, undefined);
  assert.equal(pi.state, "ready");
});

test("stopping Pi reports a native execution as interrupted", { timeout: 10_000 }, async (t) => {
  const { pi } = await runtime(t, undefined, (environment) => {
    environment.env.DWELL_TEST_NATIVE_PROMPT = "slow";
  });
  const nativeStarted = deferred<void>();
  const nativeSettled = deferred<string>();
  pi.subscribeNativeExecution((event) => {
    if (event.type === "started") nativeStarted.resolve();
    else nativeSettled.resolve(event.result.outcome);
  });

  assert.equal((await pi.run("hello")).outcome, "completed");
  await nativeStarted.promise;
  await pi.stop();
  assert.equal(await nativeSettled.promise, "interrupted");
  assert.equal(pi.state, "exited");
});

test("real Pi observers detach without stopping work, busy runs reject, and abort settles", async (t) => {
  const { pi } = await runtime(t);
  let started!: () => void;
  const streaming = new Promise<void>((resolve) => {
    started = resolve;
  });
  const unsubscribe = pi.subscribe((event) => {
    if (event.type === "message_update") started();
  });
  const run = pi.run("slow");
  await streaming;
  unsubscribe();
  assert.equal(pi.state, "running");
  assert.equal((await pi.getState()).isStreaming, true);
  await assert.rejects(pi.run("hello"), /busy/i);
  pi.subscribe(() => {
    throw new Error("observer failure");
  });
  pi.subscribe(async () => {
    throw new Error("async observer failure");
  });
  await pi.abort();
  assert.equal((await run).outcome, "aborted");
  assert.equal(pi.state, "ready");
  assert.equal((await pi.run("hello")).outcome, "completed");
});

test("runtime state subscribers receive initial state and child lifecycle transitions", async (t) => {
  const { pi } = await runtime(t);
  const states: string[] = [];
  const unsubscribe = pi.subscribeState((state) => {
    states.push(state);
  });
  pi.subscribeState(async (state) => {
    if (state === "running") throw new Error("async state observer failure");
  });
  assert.deepEqual(states, ["ready"]);

  const run = pi.startRun("hello");
  assert.deepEqual(states, ["ready", "running"]);
  assert.equal(await run.accepted, "started");
  assert.equal((await run.settled).outcome, "completed");
  assert.deepEqual(states, ["ready", "running", "ready"]);

  await pi.stop();
  assert.deepEqual(states, ["ready", "running", "ready", "stopping", "exited"]);
  unsubscribe();
});

test("runtime state subscribers observe an unexpected real Pi child exit", async (t) => {
  const { pi } = await runtime(t);
  const failed = deferred<void>();
  const unsubscribe = pi.subscribeState((state) => {
    if (state === "failed") failed.resolve();
  });
  const pid = pi.pid;
  assert.ok(pid);
  process.kill(pid, "SIGKILL");
  await failed.promise;
  assert.equal(pi.state, "failed");
  await pi.stop();
  unsubscribe();
});

test("passive Pi observers do not keep dialogs open without an interactive observer", async (t) => {
  const { pi } = await runtime(t);
  const passiveCancelled = deferred<number>();
  const requestStarted = { at: 0, id: "" };
  const passive = pi.subscribe(
    (event) => {
      if (event.type !== "extension_ui_request") return;
      if (event.method === "confirm") {
        requestStarted.at = performance.now();
        requestStarted.id = String(event.id);
      }
      if (event.method === "notify" && event.message === "dwell-confirm: cancelled")
        passiveCancelled.resolve(performance.now() - requestStarted.at);
    },
    { interactive: false },
  );

  assert.equal((await pi.run("/dwell-confirm")).outcome, "handled");
  const passiveDelay = await passiveCancelled.promise;
  assert.ok(passiveDelay < 500, `passive-only confirmation took ${passiveDelay}ms`);
  await assert.rejects(
    pi.respondToUi({ id: requestStarted.id, confirmed: true }),
    /Unknown or already answered/,
  );
  passive();

  const activeRequest = deferred<void>();
  const passiveActiveRequest = deferred<void>();
  const confirmedNotice = deferred<void>();
  const active = pi.subscribe((event) => {
    if (event.type !== "extension_ui_request") return;
    if (event.method === "confirm") {
      activeRequest.resolve();
      void pi.respondToUi({ id: String(event.id), confirmed: true }).catch(() => {});
    }
    if (event.method === "notify" && event.message === "dwell-confirm: confirmed")
      confirmedNotice.resolve();
  });
  const observingPassive = pi.subscribe(
    (event) => {
      if (event.type === "extension_ui_request" && event.method === "confirm")
        passiveActiveRequest.resolve();
    },
    { interactive: false },
  );
  assert.equal((await pi.run("/dwell-confirm")).outcome, "handled");
  await Promise.all([activeRequest.promise, passiveActiveRequest.promise, confirmedNotice.promise]);
  active();
  observingPassive();

  const detachingRequest = deferred<void>();
  const detachedNotice = deferred<number>();
  let detachedRequestId = "";
  let unsubscribeLastInteractive = () => {};
  unsubscribeLastInteractive = pi.subscribe((event) => {
    if (event.type === "extension_ui_request" && event.method === "confirm") {
      unsubscribeLastInteractive();
      detachingRequest.resolve();
    }
  });
  const remainingPassive = pi.subscribe(
    (event) => {
      if (event.type !== "extension_ui_request") return;
      if (event.method === "confirm") {
        detachedRequestId = String(event.id);
        requestStarted.at = performance.now();
      }
      if (event.method === "notify" && event.message === "dwell-confirm: cancelled")
        detachedNotice.resolve(performance.now() - requestStarted.at);
    },
    { interactive: false },
  );
  assert.equal((await pi.run("/dwell-confirm")).outcome, "handled");
  await detachingRequest.promise;
  const detachedDelay = await detachedNotice.promise;
  assert.ok(detachedDelay < 500, `last-interactive removal took ${detachedDelay}ms`);
  await assert.rejects(
    pi.respondToUi({ id: detachedRequestId, confirmed: true }),
    /Unknown or already answered/,
  );
  remainingPassive();
});

test("real Pi stream fixture waits for a release barrier and aborts while waiting", async (t) => {
  let releasePath = "";
  let startedPath = "";
  const { pi } = await runtime(t, undefined, (value) => {
    releasePath = join(value.root, "stream-release");
    startedPath = join(value.root, "stream-started");
    value.env.DWELL_TEST_STREAM_RELEASE = releasePath;
    value.env.DWELL_TEST_STREAM_STARTED = startedPath;
  });
  const deltas: string[] = [];
  const firstChunk = deferred<void>();
  const unsubscribe = pi.subscribe((event) => {
    if (event.type !== "message_update" || !isRecord(event.assistantMessageEvent)) return;
    const update = event.assistantMessageEvent;
    if (update.type !== "text_delta" || typeof update.delta !== "string") return;
    deltas.push(update.delta);
    if (update.delta === "stream-first-") firstChunk.resolve();
  });

  const run = pi.startRun("stream");
  await firstChunk.promise;
  assert.equal(await run.accepted, "started");
  assert.equal(deltas.includes("stream-second"), false);
  await waitForFile(startedPath);
  await writeFile(releasePath, "release\n", { mode: 0o600 });
  assert.equal((await run.settled).outcome, "completed");
  assert.ok(deltas.includes("stream-second"));

  await unlink(releasePath);
  await unlink(startedPath);
  const secondFirstChunk = deferred<void>();
  const unsubscribeAbortObserver = pi.subscribe((event) => {
    if (
      event.type === "message_update" &&
      isRecord(event.assistantMessageEvent) &&
      event.assistantMessageEvent.type === "text_delta" &&
      event.assistantMessageEvent.delta === "stream-first-"
    )
      secondFirstChunk.resolve();
  });
  const abortingRun = pi.startRun("stream");
  await secondFirstChunk.promise;
  await abortingRun.accepted;
  await pi.abort();
  assert.equal((await abortingRun.settled).outcome, "aborted");
  unsubscribeAbortObserver();
  unsubscribe();
});

test("real Pi burst fixture streams large tool updates with a bounded final message", async (t) => {
  const { pi } = await runtime(t);
  let updateBytes = 0;
  let updateCount = 0;
  const unsubscribe = pi.subscribe((event) => {
    if (event.type !== "tool_execution_update" || !isRecord(event.partialResult)) return;
    const content = event.partialResult.content;
    if (!Array.isArray(content)) return;
    for (const item of content) {
      if (isRecord(item) && item.type === "text" && typeof item.text === "string") {
        updateBytes += Buffer.byteLength(item.text);
        updateCount += 1;
      }
    }
  });

  const result = await pi.run("burst");
  assert.equal(result.outcome, "completed");
  assert.equal(updateCount, 128);
  assert.ok(updateBytes > 2 * 1024 * 1024);
  const messages = await pi.getMessages();
  const latestAssistant = messages
    .slice()
    .reverse()
    .find((message) => message.role === "assistant");
  assert.ok(latestAssistant);
  assert.ok(Buffer.byteLength(JSON.stringify(latestAssistant)) < 1024);
  unsubscribe();
});

test("real Pi reports provider failures rather than successful settlement", async (t) => {
  const { pi } = await runtime(t);
  const result = await pi.run("fail");
  assert.equal(result.outcome, "failed");
  assert.match(result.error ?? "", /scripted|synthetic|failure/i);
  assert.equal(pi.state, "ready");
});

test("real Pi extension commands handle confirmation, cancellation, timeout and notification", async (t) => {
  const { pi } = await runtime(t);
  const notices: string[] = [];
  let answer = true;
  const unsubscribe = pi.subscribe((event) => {
    if (event.type !== "extension_ui_request") return;
    if (event.method === "notify" && typeof event.message === "string") notices.push(event.message);
    if (event.method === "confirm") {
      void pi.respondToUi({ id: String(event.id), confirmed: answer }).catch(() => {});
    }
  });
  assert.equal((await pi.run("/dwell-confirm")).outcome, "handled");
  assert.ok(notices.some((message) => /confirmed/i.test(message)));
  answer = false;
  await pi.run("/dwell-confirm");
  assert.ok(notices.some((message) => /cancelled/i.test(message)));
  unsubscribe();
  const timeoutNotices: string[] = [];
  const silent = pi.subscribe((event) => {
    if (event.type === "extension_ui_request" && typeof event.message === "string")
      timeoutNotices.push(event.message);
  });
  assert.equal((await pi.run("/dwell-confirm")).outcome, "handled");
  assert.ok(timeoutNotices.includes("dwell-confirm: cancelled"));
  silent();
  assert.equal((await pi.run("/dwell-confirm")).outcome, "handled");
  await assert.rejects(pi.respondToUi({ id: "missing", confirmed: true }), /Unknown/);
  const custom = pi.subscribe((event) => {
    if (event.type === "extension_ui_request" && typeof event.message === "string")
      timeoutNotices.push(event.message);
  });
  await pi.run("/dwell-custom");
  assert.ok(timeoutNotices.includes("dwell-custom: unavailable"));
  custom();
  assert.equal((await pi.run("/dwell-notify")).outcome, "handled");
});

test("real Pi RPC defers Reading and Web until tool_search loads each capability", async (t) => {
  const environment = await createPiEnvironment();
  let running: PiProcess | undefined;
  t.after(async () => {
    try {
      await running?.stop();
    } finally {
      await environment.cleanup();
    }
  });
  const reading = join(environment.root, "library");
  await writeSources(reading, []);
  const adapter = rpcExtensions({ reading });
  const report = join(environment.root, "loadouts.jsonl");
  const options = {
    ...piTestLauncher(),
    cwd: environment.cwd,
    sessionDirectory: environment.sessionDir,
    env: { ...environment.env, ...adapter.env, DWELL_TEST_LOADOUT_LOG: report },
    extensions: [environment.extensionPath, ...adapter.paths],
    provider: "dwell-test",
    model: "dwell-test",
  };
  const start = async (resumeFile?: string) => {
    running = await PiProcess.start({ ...options, ...(resumeFile ? { resumeFile } : {}) });
    return running;
  };
  const snapshots = async () => {
    const lines = (await readFile(report, "utf8")).trim().split("\n");
    return lines.map((line) => {
      const row: unknown = JSON.parse(line);
      assert.ok(isRecord(row) && typeof row.prompt === "string" && Array.isArray(row.names));
      const names = row.names.filter((name): name is string => typeof name === "string");
      return { names, prompt: row.prompt };
    });
  };
  const pi = await start();
  assert.equal((await pi.run("hello")).outcome, "completed");
  const [first] = await snapshots();
  assert.ok(first);
  assert.deepEqual(
    first.names.filter((name) => name.startsWith("current_")),
    [],
  );
  assert.ok(first.names.includes("tool_search"), "enable Pi discovery without editing settings");
  assert.doesNotMatch(first.prompt, /current_(?:source|reading|library|web)_/u);
  assert.doesNotMatch(first.prompt, /Article bodies|RSS\/Atom|\bExa\b|Keep library-only/u);

  assert.equal((await pi.run("composition library")).outcome, "completed");
  assert.equal((await pi.run("composition web")).outcome, "completed");
  assert.equal((await pi.run("composition web search")).outcome, "completed");
  const afterDiscovery = await snapshots();
  assert.match(afterDiscovery.at(-1)?.prompt ?? "", /Keep library-only requests offline/u);
  const loadouts = afterDiscovery.map(({ names }) =>
    names
      .filter((name) => name.startsWith("current_"))
      .sort()
      .join(","),
  );
  assert.deepEqual(
    loadouts.filter((names, i) => names !== loadouts[i - 1]),
    [
      "",
      "current_library_search",
      "current_library_search,current_web_read",
      "current_library_search,current_web_read,current_web_search",
    ],
  );
  const results = (await pi.getMessages()).filter((message) => message.role === "toolResult");
  assert.deepEqual(
    results.map(({ toolName }) => toolName),
    [
      "tool_search",
      "current_library_search",
      "tool_search",
      "current_web_read",
      "tool_search",
      "current_web_search",
    ],
  );
  assert.equal(results[1]?.isError, false);
  assert.match(JSON.stringify(results[1]?.content), /Found 0 matching saved item/u);
  assert.equal(results[3]?.isError, true);
  assert.match(JSON.stringify(results[3]?.content), /BLOCKED_URL/u);
  assert.equal(results[5]?.isError, true);
  assert.match(JSON.stringify(results[5]?.content), /Query must contain/u);

  const { sessionFile } = await pi.getState();
  assert.ok(sessionFile);
  await pi.stop();
  const resumed = await start(sessionFile);
  assert.equal((await resumed.run("hello")).outcome, "completed");
  assert.deepEqual(
    (await snapshots())
      .at(-1)
      ?.names.filter((name) => name.startsWith("current_"))
      .sort(),
    ["current_library_search", "current_web_read", "current_web_search"],
  );
  await resumed.stop();

  const offline = await start();
  assert.equal((await offline.run("/reading on")).outcome, "handled");
  assert.equal((await offline.run("composition library")).outcome, "completed");
  const offlineLoadout = (await snapshots()).at(-1);
  assert.deepEqual(
    offlineLoadout?.names.filter((name) => name.startsWith("current_")),
    ["current_library_search"],
  );
  assert.equal((await offline.run("composition web")).outcome, "failed");
  const blocked = (await offline.getMessages())
    .filter((message) => message.role === "toolResult")
    .at(-1);
  assert.equal(blocked?.toolName, "tool_search");
  assert.equal(blocked.isError, true);
  assert.match(JSON.stringify(blocked.content), /Reading mode is on/u);
  await offline.stop();

  // The loopback feed cannot be fetched; preparation must use its saved snapshot.
  const url = "http://127.0.0.1/feed";
  const sourceId = sourceIdFor(url);
  await writeSources(reading, [{ name: "Fixture", url, enabled: true }]);
  const library = openContentLibrary({ root: reading });
  const now = new Date().toISOString();
  try {
    await library.prepare({
      sourceId,
      attemptedAt: now,
      issues: [],
      save: {
        requestedCount: 1,
        startedAt: now,
        batch: {
          id: randomUUID(),
          sourceId,
          collectedAt: now,
          failures: [],
          stopReason: "complete",
          items: [
            {
              sourceId,
              externalId: "fixture",
              url: "https://example.test/article",
              title: "Fixture recommendation",
              text: "Private synthetic article body",
              discoveredAt: now,
              retrievedAt: now,
              sourceCompleteness: "unknown",
              truncated: false,
            },
          ],
        },
      },
    });
  } finally {
    await library.close();
  }
  const recommendations = await start();
  assert.equal((await recommendations.run("composition recommendations")).outcome, "completed");
  const feedback = (await recommendations.getMessages()).filter(
    (message) => message.role === "toolResult",
  );
  assert.deepEqual(
    feedback.map(({ toolName }) => toolName),
    ["tool_search", "current_reading_find", "current_reading_respond"],
  );
  assert.match(JSON.stringify(feedback[1]?.content), /Fixture recommendation/u);
  assert.doesNotMatch(JSON.stringify(feedback[1]?.content), /Private synthetic article body/u);
  assert.equal(feedback[2]?.isError, false);
  assert.match(JSON.stringify(feedback[2]?.content), /Recorded the selected recommendation/u);
  const ledger = new DatabaseSync(join(reading, "content.sqlite"), { readOnly: true });
  try {
    assert.equal(
      ledger.prepare("SELECT policy_id FROM decisions").get()?.policy_id,
      "level1-sr-v1",
    );
    assert.equal(ledger.prepare("PRAGMA user_version").get()?.user_version, 5);
  } finally {
    ledger.close();
  }
  assert.equal((await recommendations.run("composition web")).outcome, "failed");
  const protectedResult = (await recommendations.getMessages())
    .filter((message) => message.role === "toolResult")
    .at(-1);
  assert.equal(protectedResult?.toolName, "tool_search");
  assert.equal(protectedResult.isError, true);
  assert.match(JSON.stringify(protectedResult.content), /Automatic reading protection/u);
});

test("real Pi closes after its owner disappears and receives stdin EOF", {
  timeout: 15_000,
}, async (t) => {
  const environment = await createPiEnvironment();
  t.after(() => environment.cleanup());
  const launcher = piTestLauncher();
  const owner = spawn(
    process.execPath,
    [fileURLToPath(new URL("./fixtures/pi-owner.ts", import.meta.url)), environment.root],
    {
      stdio: ["pipe", "pipe", "pipe"],
      env: {
        ...environment.env,
        DWELL_TEST_PI_EXECUTABLE: launcher.executable,
        DWELL_TEST_PI_ENTRY: launcher.entryPoint ?? "",
      },
    },
  );
  let piPid: number | undefined;
  t.after(() => {
    owner.kill("SIGKILL");
    if (piPid) {
      try {
        process.kill(piPid, "SIGKILL");
      } catch {}
    }
  });
  const lines = createInterface({ input: owner.stdout });
  const ownerExit = once(owner, "exit");
  let readyTimer: ReturnType<typeof setTimeout> | undefined;
  const readiness = new Promise<never>((_resolve, reject) => {
    readyTimer = setTimeout(() => reject(new Error("Pi owner readiness timed out.")), 5000);
  });
  let line: unknown;
  try {
    [line] = await Promise.race([
      once(lines, "line"),
      ownerExit.then(() => {
        throw new Error("Pi owner exited before readiness.");
      }),
      readiness,
    ]);
  } finally {
    clearTimeout(readyTimer);
    lines.close();
  }
  assert.equal(typeof line, "string");
  piPid = Number(line);
  assert.ok(Number.isSafeInteger(piPid) && piPid > 0);
  owner.kill("SIGKILL");
  await ownerExit;
  // Poll the OS exit state with a deadline; no timing assumption about Pi cleanup.
  const deadline = Date.now() + 5000;
  while (Date.now() < deadline) {
    try {
      process.kill(piPid, 0);
    } catch (error) {
      assert.ok(error instanceof Error && "code" in error && error.code === "ESRCH");
      piPid = undefined;
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.fail("Pi remained alive after its owner disappeared.");
});
