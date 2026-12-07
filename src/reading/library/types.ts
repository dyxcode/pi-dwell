import type { Batch, FeedValidators, SourceItem } from "../sources/types.js";

/** A discovery observation without acquired article text or body provenance. */
export type LibraryCandidate = Omit<
  SourceItem,
  "text" | "retrievedAt" | "sourceCompleteness" | "truncated" | "discoveredAt"
> & {
  discoveredAt: string;
  text?: never;
  retrievedAt?: never;
  sourceCompleteness?: never;
  truncated?: never;
};
export type LibraryContent = SourceItem | LibraryCandidate;
export type LibraryItem = LibraryContent & {
  itemId: string;
  versionId: string;
  displayTruncated?: boolean;
};
export type LibraryBatch = Omit<Batch, "items"> & { items: LibraryItem[] };
export type SaveRequest = {
  batch: Omit<Batch, "items"> & { items: LibraryContent[] };
  requestedCount: number;
  startedAt: string;
};
export type PreparationRequest = {
  sourceId: string;
  attemptedAt: string;
  issues: string[];
  validators?: FeedValidators;
  /** ID of the saved batch whose representation received a conditional 304 response. */
  notModified?: string;
  save?: SaveRequest;
};
export type PreparedSource = {
  sourceId: string;
  attemptedAt: string;
  issues: string[];
  validators?: FeedValidators;
  batch?: LibraryBatch;
};
export type SearchRequest = { query: string; source?: string; limit?: number };
export type ReadRequest = { itemId: string; versionId?: string; maxCharacters?: number };
export type ReadingReference = { itemId: string; versionId: string };
export type ReadingDecision = {
  terms: string[];
  limit: number;
  references: ReadingReference[];
  policyId?: string;
};
export type ReadingSignalsRequest = {
  itemIds: string[];
  sourceIds: string[];
  /** Canonical UTC timestamps as stored in the ledger. Both windows include their endpoints. */
  asOf: string;
  exposedSince: string;
  feedbackSince: string;
};
export type ReadingSignals = {
  recentExposures: { itemId: string; exposedAt: string }[];
  dislikedItemIds: string[];
  sourceFeedback: { sourceId: string; chosen: number; likes: number; dislikes: number }[];
};
export const readingActions = ["choose", "like", "dislike"] as const;
export type ReadingSelection = { decisionId: string; rank: number };
export type ReadingResponse = ReadingSelection & { action: (typeof readingActions)[number] };
export type ChosenReadingRequest = ReadingSelection & { maxCharacters: number };
export type ReadingDigestKey = { versionId: string; readerKey: string; recipe: number };
export type SaveReadingDigest = ReadingDigestKey & { digest: string };
/** Domain boundary for a future database extension; no SQL or Pi objects cross it. */
export interface ContentLibrary {
  save(request: SaveRequest, signal?: AbortSignal): Promise<LibraryBatch>;
  prepare(request: PreparationRequest, signal?: AbortSignal): Promise<PreparedSource>;
  prepared(sourceId: string, signal?: AbortSignal): Promise<PreparedSource | undefined>;
  latest(sourceId?: string, signal?: AbortSignal): Promise<LibraryBatch | undefined>;
  search(request: SearchRequest, signal?: AbortSignal): Promise<LibraryItem[]>;
  read(request: ReadRequest, signal?: AbortSignal): Promise<LibraryItem | undefined>;
  remove(itemId: string, signal?: AbortSignal): Promise<boolean>;
  readChosenReading(
    request: ChosenReadingRequest,
    signal?: AbortSignal,
  ): Promise<LibraryItem | undefined>;
  readDigest(key: ReadingDigestKey, signal?: AbortSignal): Promise<string | undefined>;
  saveDigest(request: SaveReadingDigest, signal?: AbortSignal): Promise<string>;
  readReadingSignals(request: ReadingSignalsRequest, signal?: AbortSignal): Promise<ReadingSignals>;
  recordReadingDecision(request: ReadingDecision, signal?: AbortSignal): Promise<string>;
  recordReadingResponse(
    request: ReadingResponse,
    signal?: AbortSignal,
  ): Promise<ReadingReference | undefined>;
  close(): Promise<void>;
}
