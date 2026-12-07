import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { test } from "node:test";
import { SQLiteContentLibrary } from "../../../src/reading/library/store.ts";
import { discoverReading } from "../../../src/reading/reading/discover.ts";
import { mockPages } from "../helpers/page-harness.mjs";

const feedMime = "application/rss+xml; charset=utf-8";

function item({
  id,
  title = id,
  link = `https://articles.example.test/${id}`,
  summary,
  body,
  publishedAt,
}) {
  return `<item><title>${title}</title><guid>${id}</guid><link>${link}</link>${summary === undefined ? "" : `<description>${summary}</description>`}${body === undefined ? "" : `<content:encoded><![CDATA[${body}]]></content:encoded>`}${publishedAt === undefined ? "" : `<pubDate>${publishedAt}</pubDate>`}</item>`;
}

function rss(items) {
  return `<?xml version="1.0"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel>${items.join("")}</channel></rss>`;
}

function source(name, url, enabled = true) {
  return { name, url, enabled };
}

function sourceIdFor(url) {
  return `feed-${createHash("sha256").update(`feed\0${url}`).digest("hex").slice(0, 40)}`;
}

async function setup(t) {
  const root = await mkdtemp(join(tmpdir(), "pi-current-reading-discover-"));
  const library = new SQLiteContentLibrary(root);
  t.after(async () => {
    await library.close();
    await rm(root, { recursive: true, force: true });
  });
  return { root, library };
}

function feedPages(t, feeds) {
  return mockPages(t, {
    response: ({ url, options }) => {
      const value = feeds.get(url.href);
      if (!value) return { status: 404, body: "Not found" };
      if (typeof value === "function") return value({ url, options });
      return typeof value === "string"
        ? { body: value, headers: { "content-type": feedMime } }
        : value;
    },
  });
}

test("a matching candidate at position 20 can win when the result limit is one", async (t) => {
  const f = await setup(t);
  const url = "https://feeds.example.test/late.xml";
  const xml = rss([
    ...Array.from({ length: 19 }, (_, index) => item({ id: `unmatched-${index + 1}` })),
    item({ id: "late-match", title: "Target phrase arrives late" }),
  ]);
  const { requests } = feedPages(t, new Map([[url, xml]]));

  const result = await discoverReading(f.library, [source("Late feed", url)], {
    terms: ["target phrase"],
    limit: 1,
  });

  assert.deepEqual(
    result.items.map(({ item: saved }) => saved.externalId),
    ["late-match"],
  );
  assert.equal(result.items[0].sourceName, "Late feed");
  assert.equal(requests.length, 1);
});

test("mixed discovery balances freshness and source diversity without history", async (t) => {
  const f = await setup(t);
  const firstUrl = "https://feeds.example.test/first.xml";
  const secondUrl = "https://feeds.example.test/second.xml";
  const feeds = new Map([
    [
      firstUrl,
      rss([
        item({ id: "first-missing-a" }),
        item({ id: "first-new", publishedAt: "Wed, 03 Jan 2024 00:00:00 GMT" }),
        item({ id: "first-missing-b" }),
      ]),
    ],
    [
      secondUrl,
      rss([
        item({ id: "second-old", publishedAt: "Tue, 02 Jan 2024 00:00:00 GMT" }),
        item({ id: "second-new", publishedAt: "Thu, 04 Jan 2024 00:00:00 GMT" }),
      ]),
    ],
  ]);
  feedPages(t, feeds);

  const result = await discoverReading(
    f.library,
    [source("First", firstUrl), source("Second", secondUrl)],
    {},
  );

  assert.deepEqual(
    result.items.map(({ item: saved, sourceName }) => [sourceName, saved.externalId]),
    [
      ["Second", "second-new"],
      ["First", "first-new"],
      ["Second", "second-old"],
      ["First", "first-missing-a"],
      ["First", "first-missing-b"],
    ],
  );
});

async function expose(library, items) {
  return library.recordReadingDecision({
    terms: [],
    limit: items.length,
    references: items.map(({ itemId, versionId }) => ({ itemId, versionId })),
  });
}

test("a second five-item slate cools recent exposures and backfills when supply is thin", async (t) => {
  const { library } = await setup(t);
  const url = "https://feeds.example.test/rotation.xml";
  feedPages(
    t,
    new Map([[url, rss(Array.from({ length: 11 }, (_, i) => item({ id: `entry-${i}` })))]]),
  );
  const find = () => discoverReading(library, [source("Rotation", url)], { limit: 5 });
  const first = (await find()).items.map(({ item: saved }) => saved);
  await expose(library, first);
  const second = (await find()).items.map(({ item: saved }) => saved);
  assert.equal(second.length, 5);
  assert.ok(second.every((picked) => first.every((shown) => picked.itemId !== shown.itemId)));
  await expose(library, second);
  const third = (await find()).items.map(({ item: saved }) => saved);
  assert.equal(third.length, 5);
  assert.ok([...first, ...second].every((shown) => shown.itemId !== third[0].itemId));
});

test("disliked items are excluded even from a one-item topic slate", async (t) => {
  const { library } = await setup(t);
  const url = "https://feeds.example.test/feedback.xml";
  feedPages(
    t,
    new Map([[url, rss([item({ id: "target", title: "Exact query" }), item({ id: "other" })])]]),
  );
  const find = () =>
    discoverReading(library, [source("Feedback", url)], { terms: ["exact query"], limit: 1 });
  const [first] = (await find()).items;
  assert.equal(first.item.externalId, "target");
  const decisionId = await expose(library, [first.item]);
  await library.recordReadingResponse({ decisionId, rank: 1, action: "choose" });
  await library.recordReadingResponse({ decisionId, rank: 1, action: "dislike" });
  assert.deepEqual((await find()).items, []);
});

test("positive history lifts a source without beating the current intent or filling exploration slots", async (t) => {
  const { library } = await setup(t);
  const newUrl = "https://feeds.example.test/new.xml";
  const likedUrl = "https://feeds.example.test/liked.xml";
  const known = Array.from({ length: 9 }, (_, i) =>
    item({ id: `known-${i}`, title: `Target favorite ${i}` }),
  );
  feedPages(
    t,
    new Map([
      [
        newUrl,
        rss([
          item({ id: "cold", title: "Target fresh" }),
          item({ id: "exact", title: "Target exact" }),
        ]),
      ],
      [
        likedUrl,
        rss([...known, ...Array.from({ length: 11 }, (_, i) => item({ id: `history-${i}` }))]),
      ],
    ]),
  );
  const sources = [source("Unfamiliar", newUrl), source("Liked", likedUrl)];
  await discoverReading(library, sources, { limit: 1 });
  const history = (await library.prepared(sourceIdFor(likedUrl))).batch.items.filter(
    ({ externalId }) => externalId.startsWith("history"),
  );
  for (const group of [history.slice(0, 10), history.slice(10)]) {
    const decisionId = await expose(library, group);
    for (const [i] of group.entries()) {
      await library.recordReadingResponse({ decisionId, rank: i + 1, action: "choose" });
      await library.recordReadingResponse({ decisionId, rank: i + 1, action: "like" });
    }
  }
  const single = await discoverReading(library, sources, { terms: ["target"], limit: 1 });
  assert.equal(single.items.length, 1);
  assert.equal(single.items[0].sourceName, "Liked");
  const intent = await discoverReading(library, sources, { terms: ["target", "exact"], limit: 1 });
  assert.equal(intent.items[0].item.externalId, "exact");
  const slate = await discoverReading(library, sources, { terms: ["target"], limit: 5 });
  assert.deepEqual(
    slate.items.map(({ sourceName }) => sourceName),
    ["Liked", "Liked", "Liked", "Liked", "Unfamiliar"],
  );
  const again = await discoverReading(library, sources, { terms: ["target"], limit: 5 });
  assert.deepEqual(
    again.items.map(({ item: saved }) => saved.itemId),
    slate.items.map(({ item: saved }) => saved.itemId),
  );
});

test("English and CJK phrases match title and summary only", async (t) => {
  const f = await setup(t);
  const url = "https://feeds.example.test/languages.xml";
  feedPages(
    t,
    new Map([
      [
        url,
        rss([
          item({ id: "english", title: "RETRIEVAL augmented systems" }),
          item({ id: "chinese", summary: "基于用户行为的推荐系统" }),
          item({
            id: "body-only",
            title: "Unrelated",
            summary: "Also unrelated",
            body: "privacy appears only in article text",
            link: "https://articles.example.test/body-only",
          }),
        ]),
      ],
    ]),
  );

  const result = await discoverReading(f.library, [source("Language feed", url)], {
    terms: ["RETRIEVAL augmented", "推荐系统", "privacy"],
    limit: 5,
  });

  assert.deepEqual(
    result.items.map(({ item: saved, matchedTerms }) => [saved.externalId, matchedTerms]),
    [
      ["english", ["RETRIEVAL augmented"]],
      ["chinese", ["推荐系统"]],
    ],
  );
});

test("article URLs deduplicate without dropping queries and keep the winning feed identity", async (t) => {
  const f = await setup(t);
  const firstUrl = "https://feeds.example.test/first.xml";
  const secondUrl = "https://feeds.example.test/second.xml";
  const articleUrl = "https://articles.example.test/shared?edition=2";
  feedPages(
    t,
    new Map([
      [
        firstUrl,
        rss([
          item({ id: "first-copy", title: "Graph neural article", link: `${articleUrl}#first` }),
        ]),
      ],
      [
        secondUrl,
        rss([
          item({
            id: "second-copy",
            title: "Graph",
            summary: "Graph neural article",
            link: `${articleUrl}#second`,
          }),
        ]),
      ],
    ]),
  );

  const result = await discoverReading(
    f.library,
    [source("First", firstUrl), source("Second", secondUrl)],
    { terms: ["graph neural"], limit: 5 },
  );

  assert.equal(result.items.length, 1);
  assert.equal(result.items[0].sourceName, "First");
  assert.equal(result.items[0].item.url, articleUrl);
  assert.equal(result.items[0].item.sourceId, sourceIdFor(firstUrl));
});

test("zero title or summary matches are not selected from the refreshed snapshot", async (t) => {
  const f = await setup(t);
  const url = "https://feeds.example.test/no-match.xml";
  feedPages(
    t,
    new Map([[url, rss([item({ id: "body-only", title: "Other", summary: "Still other" })])]]),
  );

  const result = await discoverReading(f.library, [source("No match", url)], {
    terms: ["not present"],
    limit: 5,
  });

  assert.deepEqual(result.items, []);
  assert.deepEqual(
    (await f.library.prepared(sourceIdFor(url)))?.batch?.items.map(({ externalId }) => externalId),
    ["body-only"],
  );
});

test("full feed snapshots are stored and normalized identity remains stable", async (t) => {
  const f = await setup(t);
  const url = "https://feeds.example.test/selected.xml";
  const xml = rss([
    item({ id: "top", title: "Target top" }),
    item({ id: "also-match", title: "Target secondary" }),
    item({ id: "not-selected", title: "Unrelated" }),
  ]);
  const { requests } = feedPages(t, new Map([[url, xml]]));

  const first = await discoverReading(
    f.library,
    [source("Selected", "HTTPS://Feeds.Example.test:443/selected.xml#configured")],
    { terms: ["target"], limit: 1 },
  );
  const stored = await f.library.latest(sourceIdFor(url));
  const second = await discoverReading(f.library, [source("Selected", `${url}#again`)], {
    terms: ["target"],
    limit: 1,
  });

  assert.deepEqual(
    first.items.map(({ item: saved }) => saved.externalId),
    ["top"],
  );
  assert.deepEqual(
    stored?.items.map(({ externalId }) => externalId),
    ["top", "also-match", "not-selected"],
  );
  assert.equal(stored?.items[0]?.metadata?.sourceUrl, url);
  assert.equal(second.items[0]?.item.sourceId, first.items[0]?.item.sourceId);
  assert.equal(second.items[0]?.item.itemId, first.items[0]?.item.itemId);
  assert.equal(requests.length, 2);
});

test("disabled sources are excluded from requests and enabled-source count", async (t) => {
  const f = await setup(t);
  const enabledUrl = "https://feeds.example.test/enabled.xml";
  const disabledUrl = "https://feeds.example.test/disabled.xml";
  const { requests } = feedPages(
    t,
    new Map([[enabledUrl, rss([item({ id: "enabled-item", title: "Target" })])]]),
  );

  const result = await discoverReading(
    f.library,
    [source("Disabled", disabledUrl, false), source("Enabled", enabledUrl)],
    { terms: ["target"], limit: 1 },
  );

  assert.equal(result.enabledSources, 1);
  assert.deepEqual(
    requests.map(({ url }) => url.href),
    [enabledUrl],
  );
  assert.equal(result.items[0]?.sourceName, "Enabled");
});

test("feed failures are source-labeled while successful snapshots remain useful", async (t) => {
  const f = await setup(t);
  const fetchFailureUrl = "https://feeds.example.test/fetch-failure.xml";
  const parseFailureUrl = "https://feeds.example.test/parse-failure.xml";
  const successUrl = "https://feeds.example.test/success.xml";
  const feeds = new Map([
    [
      fetchFailureUrl,
      { status: 503, body: "Service unavailable", headers: { "content-type": feedMime } },
    ],
    [
      parseFailureUrl,
      { body: "<html>Not a feed</html>", headers: { "content-type": "text/html; charset=utf-8" } },
    ],
    [successUrl, rss([item({ id: "saved", title: "Target" })])],
  ]);
  feedPages(t, feeds);

  const result = await discoverReading(
    f.library,
    [
      source("Fetch failure", fetchFailureUrl),
      source("Parse failure", parseFailureUrl),
      source("Success", successUrl),
    ],
    { terms: ["target"], limit: 1 },
  );

  assert.deepEqual(
    result.items.map(({ sourceName, item: saved }) => [sourceName, saved.externalId]),
    [["Success", "saved"]],
  );
  assert.deepEqual(
    result.issues.map(({ source }) => source),
    ["Fetch failure", "Parse failure"],
  );
  assert.equal((await f.library.latest(sourceIdFor(successUrl)))?.items[0]?.externalId, "saved");
});

test("caller cancellation aborts an in-flight feed request without saving", async (t) => {
  const f = await setup(t);
  const controller = new AbortController();
  const stream = new Readable({ read() {} });
  const { requests } = mockPages(t, {
    response: () => ({ stream, headers: { "content-type": feedMime } }),
  });
  const url = "https://feeds.example.test/slow.xml";
  const pending = discoverReading(
    f.library,
    [source("Slow", url)],
    {
      terms: ["target"],
      limit: 1,
    },
    controller.signal,
  );

  for (let attempt = 0; attempt < 200 && !requests[0]?.response; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  assert.ok(requests[0]?.response, "the HTTP response should be open before cancellation");
  controller.abort();

  await assert.rejects(pending, /CANCELLED|cancel/i);
  assert.equal(requests[0].destroyed, true);
  assert.equal(await f.library.latest(), undefined);
});

test("same-name source failures identify the source's position in the /source menu", async (t) => {
  const f = await setup(t);
  const { requests } = feedPages(t, new Map());
  const result = await discoverReading(
    f.library,
    [
      source("Shared", "https://feeds.example.test/first.xml"),
      source("Disabled", "https://feeds.example.test/disabled.xml", false),
      source("Shared", "https://feeds.example.test/third.xml"),
    ],
    {},
  );
  assert.deepEqual(
    result.issues.map(({ source }) => source),
    ["1. Shared", "3. Shared"],
  );
  assert.equal(requests.length, 2);
});
