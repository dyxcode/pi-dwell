import assert from "node:assert/strict";
import { test } from "node:test";
import { readPage } from "../../../src/reading/web/read.ts";
import { mockPages, assertReadError } from "../helpers/page-harness.mjs";
import { createSearchHarness } from "../helpers/search-harness.mjs";

const url = "https://articles.example.test/long-form";
const intro =
  "🧪前言: A deterministic fixture with enough text for ordinary article extraction. ".repeat(18);
const methods =
  "The experiment evaluated all input variants and measured output under reproducible conditions. ".repeat(
    15,
  );
const detail =
  "Detail paragraph: 比较多语言数据, control runs, and follow-up measurements. ".repeat(17);
const ending =
  "Final notes: the benchmark excluded unmeasured conditions; all omitted cases are limitations. ".repeat(
    14,
  );
const article = `<!doctype html><html><head><title>Section fixture</title></head><body><nav><h2>Do not index navigation</h2></nav><article><h1>Section fixture</h1><p>${intro}</p><h2><span>Methods</span></h2><p>${methods}</p><h3>Controls 🧪</h3><p>${detail}</p><h2>Limitations</h2><p>${ending}</p></article></body></html>`;

test("ordinary HTML exposes deterministic code-point offsets, including nested section spans", async (t) => {
  const net = mockPages(t, { response: () => ({ body: article }) });
  const first = await readPage({ url });
  const second = await readPage({ url });
  assert.equal(first.finalUrl, url);
  assert.equal(first.contentKind, "extracted-article");
  assert.equal(
    first.abstract,
    undefined,
    "do not fabricate an abstract from the description or lead",
  );
  assert.equal(first.truncated, false);
  assert.deepEqual(second.sectionTree, first.sectionTree);
  assert.equal(second.text, first.text);
  const selected = first.sectionTree.filter(({ level }) => level > 1);
  assert.deepEqual(
    selected.map(({ title, level }) => [title, level]),
    [
      ["Methods", 2],
      ["Controls 🧪", 3],
      ["Limitations", 2],
    ],
  );
  const chars = [...first.text];
  for (const { title, start, end } of selected) {
    assert.equal(start, [...first.text.slice(0, first.text.indexOf(title))].length);
    assert.ok(start < end && end <= chars.length);
    assert.ok(chars.slice(start, end).join("").startsWith(title));
  }
  assert.ok(selected[0].start > 1000);
  assert.equal(selected[0].end, selected[2].start);
  assert.equal(selected[1].end, selected[2].start);
  assert.equal(selected[2].end, chars.length);
  assert.doesNotMatch(first.text, /Do not index navigation/);
  assert.equal(net.requests.length, 2, "only page requests, no model or subresource requests");
});

test("section reads return only the requested bounded slice and retain full-body coordinates", async (t) => {
  mockPages(t, { response: () => ({ body: article }) });
  const { tool } = await createSearchHarness(t, "current_web_read");
  const full = await readPage({ url });
  const index = full.sectionTree?.findIndex(({ title }) => title === "Controls 🧪") ?? 1;
  const result = await tool.execute("section-fixture", {
    url,
    section: index,
    maxCharacters: 1000,
  });
  const data = result.structuredContent;
  assert.equal(data.section, index);
  assert.equal(data.textStart, full.sectionTree[index].start);
  assert.equal(data.text, [...full.text].slice(data.textStart, data.textStart + 1000).join(""));
  assert.equal(data.truncated, true);
  assert.doesNotMatch(data.text, /Final notes|The experiment evaluated/);
  assert.match(result.content[0].text, /Controls 🧪/);
  assert.deepEqual(data.sectionTree, full.sectionTree);
  const prefix = await readPage({ url, maxCharacters: 1000 });
  assert.deepEqual(
    prefix.sectionTree,
    full.sectionTree,
    "the outline includes sections outside the returned prefix",
  );
  assert.ok(prefix.sectionTree[index].start > [...prefix.text].length);
  const { sliceSection } = await import("../../../src/reading/web/sections.ts");
  assert.deepEqual(sliceSection(full, index, 12), { text: "Controls 🧪\n\n", truncated: true });
  assert.equal(sliceSection(full, 31, 12), undefined);
  await assert.rejects(readPage({ url, section: 31 }), assertReadError("INVALID_INPUT"));
});

test("long outlines cap heading count and Unicode title length without cutting section spans early", async (t) => {
  const chapters = Array.from(
    { length: 37 },
    (_, index) => `<h2>${index} ${"界🧪".repeat(100)}</h2><p>${methods.slice(0, 250)}</p>`,
  ).join("");
  mockPages(t, {
    response: () => ({
      body: `<!doctype html><title>Fixture</title><article>${chapters}</article>`,
    }),
  });
  const result = await readPage({ url, maxCharacters: 50000 });
  assert.equal(result.truncated, false);
  assert.equal(result.sectionTree.length, 32);
  assert.ok(result.sectionTree.every(({ title }) => [...title].length === 96));
  assert.equal(
    result.sectionTree[31].end,
    [...result.text.slice(0, result.text.indexOf(`32 ${"界🧪".repeat(100)}`))].length,
  );
});
