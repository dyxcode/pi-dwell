import type { ContentLibrary, LibraryItem, ReadingSignals } from "../library/types.ts";
import { prepareSources, type PreparationResult } from "../sources/prepare.ts";
import type { ReadingSource } from "./sources.ts";

const policyId = "level1-sr-v1";
const day = 86_400_000;
const exposureWindow = 2 * day;
const feedbackWindow = 90 * day;
const freshnessHalfLife = 7 * day;
const emptySignals: ReadingSignals = {
  recentExposures: [],
  dislikedItemIds: [],
  sourceFeedback: [],
};

export type DiscoveryInput = { terms?: string[]; limit?: number };
export type DiscoveryItem = { item: LibraryItem; sourceName: string; matchedTerms: string[] };
export type DiscoveryIssue = { source: string; message: string };
export type DiscoveryResult = {
  items: DiscoveryItem[];
  issues: DiscoveryIssue[];
  enabledSources: number;
  policyId: string;
};

type RankedCandidate = DiscoveryItem & {
  key: string;
  titleMatches: number;
  summaryMatches: number;
  /** Zero for an article not exposed in the cooldown window. */
  exposedAt: number;
  publishedAt: number | undefined;
  score: number;
  feedbackCount: number;
};
type SearchTerm = { original: string; normalized: string };

function normalizedText(value: string): string {
  return value.normalize("NFKC").toLowerCase();
}

function searchTerms(values: string[] | undefined): SearchTerm[] {
  const distinct = new Map<string, SearchTerm>();
  for (const original of values ?? []) {
    const normalized = normalizedText(original.trim());
    if (normalized && !distinct.has(normalized)) distinct.set(normalized, { original, normalized });
  }
  return [...distinct.values()];
}

function discoveryLimit(input: DiscoveryInput): number {
  const limit = input.limit ?? 5;
  if (!Number.isInteger(limit) || limit < 1 || limit > 10) {
    throw new Error("Invalid reading input: limit must be an integer from 1 to 10.");
  }
  return limit;
}

function publishedTime(item: LibraryItem, now: number): number | undefined {
  const value = item.metadata?.publishedAt;
  if (typeof value !== "string") return undefined;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) && parsed <= now ? parsed : undefined;
}

function articleKey(content: LibraryItem): string {
  const url = new URL(content.url);
  url.hash = "";
  return url.href;
}

function rankCandidates(
  items: { item: LibraryItem; sourceName: string; key: string }[],
  terms: SearchTerm[],
  signals: ReadingSignals,
  now: number,
): RankedCandidate[] {
  const byItem = new Map(
    signals.recentExposures.map(({ itemId, exposedAt }) => [itemId, Date.parse(exposedAt)]),
  );
  const bySource = new Map(signals.sourceFeedback.map((feedback) => [feedback.sourceId, feedback]));
  const disliked = new Set(signals.dislikedItemIds);
  const dislikedUrls = new Set<string>();
  const exposedUrls = new Map<string, number>();
  for (const { item, key } of items) {
    if (disliked.has(item.itemId)) dislikedUrls.add(key);
    const last = byItem.get(item.itemId);
    if (last !== undefined) exposedUrls.set(key, Math.max(last, exposedUrls.get(key) ?? 0));
  }
  const candidates: RankedCandidate[] = [];
  for (const { item, sourceName, key } of items) {
    if (dislikedUrls.has(key)) continue;
    const title = normalizedText(item.title);
    const summary = normalizedText(item.summary ?? "");
    const titleTerms = terms.filter(({ normalized }) => title.includes(normalized));
    const summaryTerms = terms.filter(({ normalized }) => summary.includes(normalized));
    if (terms.length && !titleTerms.length && !summaryTerms.length) continue;
    const matched = new Set([...titleTerms, ...summaryTerms]);

    const { likes, dislikes, chosen } = bySource.get(item.sourceId) ?? {
      likes: 0,
      dislikes: 0,
      chosen: 0,
    };
    const positive = likes + chosen / 4;
    // Beta(2,2) prior; a choice has a quarter of the weight of an explicit like.
    const affinity = (2 + positive) / (4 + positive + dislikes);
    const publishedAt = publishedTime(item, now);
    const freshness =
      publishedAt === undefined ? 0 : 0.5 ** ((now - publishedAt) / freshnessHalfLife);
    candidates.push({
      item,
      sourceName,
      key,
      publishedAt,
      titleMatches: titleTerms.length,
      summaryMatches: summaryTerms.length,
      matchedTerms: terms.filter((term) => matched.has(term)).map(({ original }) => original),
      exposedAt: exposedUrls.get(key) ?? 0,
      score: 2 * (affinity - 0.5) + 0.5 * freshness,
      feedbackCount: likes + dislikes + chosen,
    });
  }
  return candidates;
}

function compareRank(
  a: RankedCandidate,
  b: RankedCandidate,
  sourceUsage: ReadonlyMap<string, number>,
  explore: boolean,
): number {
  const aUses = sourceUsage.get(a.item.sourceId) ?? 0;
  const bUses = sourceUsage.get(b.item.sourceId) ?? 0;
  return (
    b.titleMatches - a.titleMatches ||
    b.summaryMatches - a.summaryMatches ||
    // Unexposed (or cooled down) articles win within a relevance tier. When
    // reusing a recent item is unavoidable, rotate to the least recent first.
    a.exposedAt - b.exposedAt ||
    (explore ? a.feedbackCount - b.feedbackCount || aUses - bUses : 0) ||
    b.score - 0.15 * bUses - (a.score - 0.15 * aUses) ||
    (b.publishedAt ?? -Infinity) - (a.publishedAt ?? -Infinity) ||
    0
  );
}

/** Select deterministically from the saved snapshot and a read-only ledger view. */
export function selectPreparedReading(
  preparation: PreparationResult,
  input: DiscoveryInput = {},
  signals = emptySignals,
  now = Date.now(),
): DiscoveryResult {
  const limit = discoveryLimit(input);
  const items = preparation.feeds.flatMap(({ batch, source }) =>
    (batch?.items ?? []).map((item) => ({ item, sourceName: source.name, key: articleKey(item) })),
  );
  const candidates = rankCandidates(items, searchTerms(input.terms), signals, now);
  const sourceUsage = new Map<string, number>();
  const seen = new Set<string>();
  const selected: DiscoveryItem[] = [];
  for (let slot = 1; slot <= limit; slot++) {
    const explore = slot % 5 === 0;
    let best: RankedCandidate | undefined;
    for (const candidate of candidates) {
      if (seen.has(candidate.key)) continue;
      if (!best || compareRank(candidate, best, sourceUsage, explore) < 0) best = candidate;
    }
    if (!best) break;
    seen.add(best.key);
    const { item, sourceName, matchedTerms } = best;
    sourceUsage.set(item.sourceId, (sourceUsage.get(item.sourceId) ?? 0) + 1);
    selected.push({ item, sourceName, matchedTerms });
  }
  return {
    items: selected,
    issues: preparation.feeds.flatMap(({ source, issues }) =>
      issues.map((message) => ({ source: source.name, message })),
    ),
    enabledSources: preparation.enabledSources,
    policyId,
  };
}

/** Read signals only for the current pool; preparation and selection never rewrite history. */
export async function rankPreparedReading(
  library: Pick<ContentLibrary, "readReadingSignals">,
  preparation: PreparationResult,
  input: DiscoveryInput = {},
  signal?: AbortSignal,
): Promise<DiscoveryResult> {
  discoveryLimit(input);
  if (signal?.aborted) throw new Error("CANCELLED");
  const items = preparation.feeds.flatMap(({ batch }) => batch?.items ?? []);
  const now = Date.now();
  const signals = items.length
    ? await library.readReadingSignals(
        {
          itemIds: [...new Set(items.map((item) => item.itemId))],
          sourceIds: [...new Set(items.map((item) => item.sourceId))],
          asOf: new Date(now).toISOString(),
          exposedSince: new Date(now - exposureWindow).toISOString(),
          feedbackSince: new Date(now - feedbackWindow).toISOString(),
        },
        signal,
      )
    : emptySignals;
  if (signal?.aborted) throw new Error("CANCELLED");
  return selectPreparedReading(preparation, input, signals, now);
}

/** Refresh enabled feeds, then select current local items for existing callers. */
export async function discoverReading(
  library: Pick<ContentLibrary, "prepare" | "prepared" | "readReadingSignals">,
  sources: ReadingSource[],
  input: DiscoveryInput = {},
  signal?: AbortSignal,
): Promise<DiscoveryResult> {
  discoveryLimit(input);
  if (signal?.aborted) throw new Error("CANCELLED");
  const preparation = await prepareSources(library, sources, signal);
  return rankPreparedReading(library, preparation, input, signal);
}
