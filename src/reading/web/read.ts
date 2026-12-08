import { fetchPublicPage, type DownloadedPage } from "./http-page.ts";
import { arxivPaper, sameArxivPaper } from "./arxiv.ts";
import { extractDocument } from "./extract.ts";
import { sliceSection } from "./sections.ts";
import {
  abortFailure,
  READ_TIMEOUT_MS,
  ReadError,
  validateReadInput,
  type ReadResult,
} from "./read-types.ts";

const arxivFallbackWarning = "arXiv full HTML is unavailable; only the abstract was retrieved.";

async function extractPage(page: DownloadedPage, signal: AbortSignal) {
  const paper = arxivPaper(page.finalUrl);
  const retrievedAt = new Date().toISOString();
  const article = await extractDocument(
    {
      bytes: page.bytes,
      url: page.finalUrl,
      contentType: page.contentType,
      ...(paper ? { arxiv: paper.kind } : {}),
    },
    signal,
  );
  return { page, article, retrievedAt, abstractOnly: paper?.kind === "abs" };
}

async function retrieveArticle(url: string, signal: AbortSignal) {
  const paper = arxivPaper(url);
  if (!paper) return extractPage(await fetchPublicPage(url, signal), signal);
  try {
    const page = await fetchPublicPage(`https://arxiv.org/html/${paper.id}`, signal);
    const final = arxivPaper(page.finalUrl);
    if (!final || !sameArxivPaper(paper.id, final.id)) {
      throw new ReadError(
        "NO_READABLE_CONTENT",
        "arXiv did not return HTML for the requested paper.",
      );
    }
    // Some arXiv HTML links already redirect to their abstract. Do not fetch it twice.
    return await extractPage(page, signal);
  } catch (error) {
    if (
      signal.aborted ||
      !(error instanceof ReadError) ||
      ![
        "HTTP_ERROR",
        "ACCESS_DENIED",
        "ACCESS_REQUIRED",
        "UNSUPPORTED_CONTENT",
        "NO_READABLE_CONTENT",
      ].includes(error.code)
    )
      throw error;
  }
  const fallback = await fetchPublicPage(`https://arxiv.org/abs/${paper.id}`, signal);
  const final = arxivPaper(fallback.finalUrl);
  if (final?.kind !== "abs" || !sameArxivPaper(paper.id, final.id)) {
    throw new ReadError(
      "NO_READABLE_CONTENT",
      "arXiv did not return the requested paper's abstract.",
    );
  }
  return extractPage(fallback, signal);
}

export async function readPage(input: unknown, signal?: AbortSignal): Promise<ReadResult> {
  const request = validateReadInput(input);
  const lifetime = new AbortController();
  const combined = signal ? AbortSignal.any([signal, lifetime.signal]) : lifetime.signal;
  if (combined.aborted) throw abortFailure(combined);
  const timer = setTimeout(
    () => lifetime.abort(new ReadError("TIMEOUT", "Page reading exceeded 30 seconds.")),
    READ_TIMEOUT_MS,
  );
  try {
    const { page, article, retrievedAt, abstractOnly } = await retrieveArticle(
      request.url,
      combined,
    );
    if (combined.aborted) throw abortFailure(combined);
    const result = {
      ...article,
      requestedUrl: request.url,
      finalUrl: page.finalUrl,
      retrievedAt,
      retrievalMethod: "direct-http",
      contentType: page.contentType,
      sourceCompleteness: page.partial || abstractOnly ? "known-partial" : "unknown",
      warnings: abstractOnly ? [...article.warnings, arxivFallbackWarning] : article.warnings,
    } as const;
    const index = request.section;
    if (index !== undefined) {
      const section = article.sectionTree?.[index];
      const excerpt = sliceSection(article, index, request.maxCharacters);
      if (!section || !excerpt)
        throw new ReadError(
          "INVALID_INPUT",
          "The requested section is not in the page's extracted outline.",
        );
      return { ...result, ...excerpt, section: index, textStart: section.start };
    }
    const characters = [...article.text];
    return {
      ...result,
      text: characters.slice(0, request.maxCharacters).join(""),
      truncated: characters.length > request.maxCharacters,
    };
  } catch (error) {
    if (combined.aborted) throw abortFailure(combined);
    if (error instanceof ReadError) throw error;
    throw new ReadError("PARSE_ERROR", "Could not read the page.");
  } finally {
    clearTimeout(timer);
    lifetime.abort();
  }
}
