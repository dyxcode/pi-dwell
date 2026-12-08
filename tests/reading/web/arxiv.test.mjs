import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchFeed } from "../../../src/reading/sources/feed.ts";
import { readPage } from "../../../src/reading/web/read.ts";
import { assertReadError, mockPages } from "../helpers/page-harness.mjs";

const abstract =
  "Synthetic abstract: the study compares two algorithms without reporting all of the evidence.";
const absHtml = `<!doctype html><title>Fixture paper</title><main><h1 class="title"><span>Title:</span> Fixture paper</h1><blockquote class="abstract"><span>Abstract:</span> ${abstract}</blockquote><a href="/pdf/2612.01234">PDF</a></main>`;
const fullHtml = `<!doctype html><title>Fixture paper</title><nav class="ltx_page_navbar">TABLE OF CONTENTS</nav><main><article class="ltx_document"><h1 class="ltx_title_document">Fixture paper</h1><div class="ltx_abstract"><h6 class="ltx_title_abstract">Abstract</h6><p>${abstract}</p></div><section class="ltx_section"><h2 class="ltx_title_section">1 Results</h2><div class="ltx_para"><p>Full findings are here: 🧪 the measured scores changed at every observed stage in the evaluation, and the authors confirmed the full set of controls.</p></div></section></article></main>`;

test("arXiv abs links prefer version-matched HTML and retain URL provenance", async (t) => {
  const net = mockPages(t, {
    response: ({ url }) => ({ body: url.pathname.startsWith("/html/") ? fullHtml : absHtml }),
  });
  for (const id of ["2612.01234v2", "hep-th/9901001v3"]) {
    const url = `https://arxiv.org/abs/${id}?from=fixture`;
    const result = await readPage({ url });
    assert.equal(result.requestedUrl, url);
    assert.equal(result.finalUrl, `https://arxiv.org/html/${id}`);
    assert.match(result.text, /Full findings are here/);
    assert.doesNotMatch(result.text, /TABLE OF CONTENTS/);
    assert.equal(result.sourceCompleteness, "unknown");
    assert.equal(result.abstract, abstract);
    assert.deepEqual(
      result.sectionTree.map(({ title, level }) => [title, level]),
      [["1 Results", 2]],
    );
  }
  assert.deepEqual(
    net.requests.map(({ url }) => url.pathname),
    ["/html/2612.01234v2", "/html/hep-th/9901001v3"],
  );
});

test("arXiv HTML 404 or redirect to the abstract returns only the abstract, explicitly partial", async (t) => {
  for (const status of [404, 302, 200]) {
    await t.test(`HTML status ${status}`, async (st) => {
      const url = "https://arxiv.org/abs/2612.01234v2";
      const net = mockPages(st, {
        response: (request) =>
          request.url.pathname.startsWith("/html/")
            ? status === 200
              ? { body: absHtml }
              : { status, headers: { location: url } }
            : { body: absHtml },
      });
      const result = await readPage({ url });
      assert.equal(result.requestedUrl, url);
      assert.equal(result.finalUrl, url);
      assert.equal(result.abstract, abstract);
      assert.equal(result.text, abstract);
      assert.equal(result.sourceCompleteness, "known-partial");
      assert.match(result.warnings.join(" "), /HTML.*unavailable.*abstract/i);
      assert.deepEqual(
        net.requests.map(({ url }) => url.pathname),
        ["/html/2612.01234v2", "/abs/2612.01234v2"],
      );
    });
  }
});

test("arXiv HTML does not fall back after a blocked redirect", async (t) => {
  const net = mockPages(t, {
    response: () => ({ status: 302, headers: { location: "https://127.0.0.1/blocked" } }),
  });
  await assert.rejects(
    readPage({ url: "https://arxiv.org/abs/2612.01234v2" }),
    assertReadError("BLOCKED_URL"),
  );
  assert.deepEqual(
    net.requests.map(({ url }) => url.pathname),
    ["/html/2612.01234v2"],
  );
});

test("arXiv RSS and Atom entries keep abstract links and resolve to HTML only when read", async (t) => {
  const abs = "https://arxiv.org/abs/2612.01234v2";
  const rss = `<rss version="2.0"><channel><item><guid>${abs}</guid><title>Paper</title><link>${abs}</link><description>RSS abstract</description></item></channel></rss>`;
  const atom = `<feed xmlns="http://www.w3.org/2005/Atom"><entry><id>${abs}</id><title>Paper</title><link rel="related" type="application/pdf" href="https://arxiv.org/pdf/2612.01234v2"/><link rel="alternate" type="text/html" href="${abs}"/><summary>Atom abstract</summary></entry></feed>`;
  const feeds = [
    "https://rss.arxiv.org/rss/cs.AI",
    "https://export.arxiv.org/api/query?search_query=all:fixture",
  ];
  const net = mockPages(t, {
    response: ({ url }) => {
      if (url.href === feeds[0])
        return { body: rss, headers: { "content-type": "application/rss+xml" } };
      if (url.href === feeds[1])
        return { body: atom, headers: { "content-type": "application/atom+xml" } };
      return { body: fullHtml };
    },
  });
  for (const url of feeds) {
    const feed = await fetchFeed({ url }, new AbortController().signal);
    assert.equal(feed.items[0].url, abs);
    assert.match(feed.items[0].summary, /abstract/);
    assert.equal(feed.items[0].text, undefined);
    assert.match((await readPage({ url: feed.items[0].url })).text, /Full findings/);
  }
  assert.deepEqual(
    net.requests.map(({ url }) => url.href),
    [
      feeds[0],
      "https://arxiv.org/html/2612.01234v2",
      feeds[1],
      "https://arxiv.org/html/2612.01234v2",
    ],
  );
});
