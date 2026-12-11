/// <reference lib="dom" />

import {
  isHostDirectoryListing,
  isSessionModelsResponse,
  type PiModelOption,
} from "../../shared/discovery.ts";
import type { LiveMessage } from "../../shared/events.ts";
import { type ContextSource, type HistoryEntry, isHistoryPage } from "../../shared/history.ts";
import type { ImageContent } from "../../shared/images.ts";
import {
  isLibraryItemsResponse,
  isLibraryItemView,
  isLibraryLatestResponse,
  isLibraryReferencesResponse,
  type LibraryItemView,
  type LibraryReference,
  libraryItemPath,
} from "../../shared/library.ts";
import {
  type ClientCapabilities,
  isClientCapabilities,
  MEMORY_QUERY_CODEPOINTS,
} from "../../shared/memory.ts";
import { isHostStatus } from "../../shared/protocol.ts";
import { isSessionInfo, mergeSessionMetadata, type SessionInfo } from "../../shared/sessions.ts";
import {
  isModelCapabilitiesResponse,
  type ModelCapabilitiesResponse,
  type ThinkingLevel,
} from "../../shared/thinking.ts";
import { isTurnInfo, type TurnInfo } from "../../shared/turns.ts";
import { Attachments } from "./attachments.ts";
import {
  groupActivity,
  renderLiveMessageBlock,
  SavedConversationRenderer,
  thinkingDisclosureKey,
} from "./conversation.ts";
import { reconcileChildren } from "./dom.ts";
import {
  emptyConversationState,
  mergeHistoryEntries,
  reconcileHistory,
  reduceFrame,
  SSEDecoder,
  visibleLiveContent,
} from "./events.ts";
import { actionIcon, labelWithIcon } from "./icons.ts";
import { setupComposer } from "./input.ts";
import { renderMarkdown } from "./markdown.ts";
import { MemoryPanel, type MemoryPanelState } from "./memory.ts";
import { appendToolCommand } from "./tool-command.ts";
import { ApiError, api, headers, message, responseError } from "./transport.ts";

function el<T extends HTMLElement>(id: string, type: { new (): T }): T {
  const node = document.getElementById(id);
  if (!(node instanceof type)) throw new Error(`Missing ${id}`);
  return node;
}
function node<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text = "",
  className = "",
): HTMLElementTagNameMap[K] {
  const result = document.createElement(tag);
  result.textContent = text;
  result.className = className;
  return result;
}
const input = el("message", HTMLTextAreaElement);
const form = el("composer", HTMLFormElement);
const rail = el("rail", HTMLElement),
  main = el("chat-main", HTMLElement);
const gate = el("gate", HTMLElement),
  app = el("app", HTMLElement);
const scroll = el("scroll", HTMLElement),
  conversation = el("conversation", HTMLElement);
const composer = setupComposer(input, form, scroll);
const savedRenderer = new SavedConversationRenderer();
let imageGeneration = 0;
const send = el("send", HTMLButtonElement),
  notice = el("notice", HTMLElement);
const dialog = el("new-dialog", HTMLDialogElement);
const directory = el("directory", HTMLInputElement);
const createButton = el("create-button", HTMLButtonElement);
const closeDialog = el("close-session-dialog", HTMLDialogElement);
const closeDirectory = el("close-session-number", HTMLElement);
const closeTitle = el("close-session-title", HTMLElement);
const closeCopy = el("close-session-copy", HTMLElement);
const closeError = el("close-session-error", HTMLElement);
const cancelClose = el("cancel-session-close", HTMLButtonElement);
const confirmClose = el("confirm-session-close", HTMLButtonElement);

const modelDialog = el("model-dialog", HTMLDialogElement);
const modelSearch = el("model-search", HTMLInputElement);
const chooseModel = el("choose-model", HTMLButtonElement);
const libraryView = el("library-view", HTMLElement);
const libraryQuery = el("library-query", HTMLInputElement);
const knowledgeTabs = el("knowledge-tabs", HTMLElement);
const memoryTab = el("memory-tab", HTMLButtonElement);
const libraryTab = el("library-tab", HTMLButtonElement);
const openNav = el("open-nav", HTMLButtonElement);
const closeNav = el("close-nav", HTMLButtonElement);
const viewport = matchMedia("(max-width:760px)");
type SidebarView = "conversations" | "memory" | "library";
let sidebarView: SidebarView = "conversations";
let drawerOpen = false;
const libraryItems = el("library-items", HTMLElement);
const libraryReferences = el("library-references", HTMLElement);
const libraryError = el("library-error", HTMLElement);
const libraryCapabilityStatus = el("library-capability-status", HTMLElement);
const librarySearch = el("library-search", HTMLButtonElement);
const memoryView = el("memory-view", HTMLElement);
const memoryQuery = el("memory-query", HTMLInputElement);
const memoryResults = el("memory-results", HTMLElement);
const memoryReader = el("memory-reader", HTMLElement);
const memoryText = el("memory-text", HTMLElement);
const memoryDate = el("memory-reader-date", HTMLTimeElement);
let renderedMemorySource = "";
const memorySearchMore = el("memory-search-more", HTMLButtonElement);
const memoryReadMore = el("memory-read-more", HTMLButtonElement);
const connectionBadge = el("connection-badge", HTMLButtonElement);
const hostDialog = el("host-dialog", HTMLDialogElement);
const hostRetry = el("host-retry", HTMLButtonElement);
const knowledgeReader = el("knowledge-reader", HTMLElement);
const chatContent = el("chat-content", HTMLElement);
const libraryReader = el("library-reader", HTMLElement);
const libraryReaderError = el("library-reader-error", HTMLElement);
let readerSelection: { kind: "memory" | "library"; key: string } | null = null;
let librarySearchGeneration = 0;
let libraryReadGeneration = 0;
let libraryViewGeneration = 0;
let libraryReadTitle = "";
let libraryReadPending = false;
let libraryResults: LibraryItemView[] = [];
const libraryReferenceTitles = new Map<string, string>();
let libraryReferencesSession: string | null = null;
let libraryReferencesGeneration = 0;
let libraryReferenceMutationPending = false;
let currentLibraryItem: LibraryItemView | null = null;
let currentLibraryReferences: LibraryReference[] = [];
let clientCapabilities: ClientCapabilities | null = null;
let clientCapabilityGeneration = 0;
let clientCapabilityRequestPending = false;
let clientCapabilityState: "unchecked" | "ready" | "failed" = "unchecked";
const memoryPanel = new MemoryPanel(async (path, body) => {
  try {
    return await api(path, body);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) showError(error);
    throw error;
  }
}, renderMemoryPanel);
let availableModels: PiModelOption[] = [];
const capabilities = new Map<string, ModelCapabilitiesResponse>();
const capabilityRequests = new Map<string, Promise<ModelCapabilitiesResponse>>();
const capabilityErrors = new Set<string>();
let capabilityGeneration = 0;
function resetCapabilities(): void {
  capabilityGeneration++;
  capabilities.clear();
  capabilityRequests.clear();
  capabilityErrors.clear();
}
let thinkingChoice: PiModelOption | null = null;
const levelNames: Record<ThinkingLevel, string> = {
  off: "Off",
  minimal: "Minimal",
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra high",
  max: "Max",
};
let modelSession: string | null = null,
  changingModel: string | null = null;
const older = el("load-older", HTMLButtonElement);

labelWithIcon(el("attach-image", HTMLButtonElement), "Image", "plus", true);
labelWithIcon(older, "Load earlier messages", "up");
labelWithIcon(createButton, "Start", "open");
labelWithIcon(el("new-session", HTMLButtonElement), "New conversation", "plus");
for (const id of [
  "close-nav",
  "close-new",
  "close-host",
  "close-model",
  "close-image",
  "dismiss-notice",
])
  el(id, HTMLButtonElement).replaceChildren(actionIcon("close"));
el("new-mobile", HTMLButtonElement).replaceChildren(actionIcon("plus"));

const drafts = new Map<string, string>();
const turns = new Map<string, TurnInfo>();
let sessions: SessionInfo[] = [],
  selected: string | null = null;
let state = emptyConversationState();
let contextSources: ContextSource[] = [];
let contextSourcesTruncated = false;
let entries: HistoryEntry[] = [],
  nextCursor: string | null = null;
let controller: AbortController | null = null,
  generation = 0,
  authenticated = false;
let historyGeneration = 0,
  historyRequest = 0;
let reconnectTimer: number | undefined, pollTimer: number | undefined;
let polling = false,
  suspended = false;
let streamRecoveryPending = false;
interface HistoryReadRecovery {
  failures: number;
  timer: number | undefined;
  queued: boolean;
}
const historyRecovery: Record<"latest" | "older", HistoryReadRecovery> = {
  latest: { failures: 0, timer: undefined, queued: false },
  older: { failures: 0, timer: undefined, queued: false },
};
let historyContentFailed = false;
let historyCoverageReads = 0;
let historyCoverageRun: string | null = null;
let resetHistoryPagination = false;
let historyPending = false,
  sending = false;
let pendingSend: {
  session: string;
  requestId: string;
  message: string;
  images: ImageContent[];
} | null = null;
let pendingCreate: {
  requestId: string;
  directory: string;
} | null = null;
const tabSlots = new Map<string, number>();
const openingSessions = new Set<string>();
let closeArmedSession: string | null = null;
let preparingCloseSession: string | null = null;
let closeTarget: {
  id: string;
  activeRunId: string | null;
  nativeExecutionId: string | null;
  attempted: boolean;
} | null = null;
let closingSession: string | null = null;
let closePreparationGeneration = 0;
let closeAttemptGeneration = 0;
let sessionRefreshGeneration = 0;
let sessionStateGeneration = 0;
let selectionGeneration = 0;
let openIntentGeneration = 0;
let authAttempt = 0,
  browseAttempt = 0,
  modelAttempt = 0;
type ConnectionStatus = "connecting" | "connected" | "reconnecting";
let connectionStatus: ConnectionStatus = "connecting";
let hostMode = "",
  hostInstanceId: string | null = null,
  streamConnected = false;
const imageDialog = el("image-dialog", HTMLDialogElement);
function showImage(url: string, name: string): void {
  el("preview-image", HTMLImageElement).src = url;
  el("preview-image", HTMLImageElement).alt = name;
  el("image-title", HTMLElement).textContent = name;
  imageDialog.showModal();
}
function sameLibraryReference(a: LibraryReference, b: LibraryReference): boolean {
  return a.binding === b.binding && a.itemId === b.itemId && a.versionId === b.versionId;
}
function openKnowledgeReader(kind: "memory" | "library", key: string): void {
  readerSelection = { kind, key };
  memoryReader.hidden = kind !== "memory";
  libraryReader.hidden = kind !== "library";
  if (viewport.matches) {
    drawerOpen = false;
    renderSidebar();
  }
  knowledgeReader.hidden = false;
  chatContent.inert = true;
  knowledgeReader.scrollTop = 0;
  el(kind === "memory" ? "knowledge-back" : "library-reader-title", HTMLElement).focus({
    preventScroll: true,
  });
}
function closeKnowledgeReader(restoreFocus = true): boolean {
  const reading = readerSelection;
  if (!reading) return false;
  readerSelection = null;
  knowledgeReader.hidden = true;
  memoryReader.hidden = true;
  libraryReader.hidden = true;
  chatContent.inert = false;
  if (reading.kind === "memory") memoryPanel.closeReader();
  else {
    libraryReadGeneration++;
    currentLibraryItem = null;
    libraryReadPending = false;
    libraryReadTitle = "";
    libraryReaderError.textContent = "";
    renderLibraryReader();
  }
  if (restoreFocus) {
    const row = Array.from(rail.querySelectorAll<HTMLButtonElement>("[data-reader-key]")).find(
      (button) =>
        button.dataset.readerKey === reading.key &&
        !button.disabled &&
        button.getClientRects().length > 0,
    );
    const query = reading.kind === "memory" ? memoryQuery : libraryQuery;
    (sidebarOpen() ? (row ?? (query.disabled ? closeNav : query)) : openNav).focus({
      preventScroll: true,
    });
  }
  return true;
}
function libraryFailure(error: unknown, feedback = libraryError): void {
  if (error instanceof ApiError && error.status === 401) showError(error);
  else feedback.textContent = message(error);
}
function libraryMetadata(item: LibraryItemView): string {
  const url = new URL(item.url);
  const date = item.candidate ? item.discoveredAt : item.retrievedAt;
  return [
    item.author,
    url.hostname,
    new Date(date).toLocaleDateString(undefined, { dateStyle: "medium" }),
  ]
    .filter(Boolean)
    .join(" · ");
}
function renderLibraryReferences(): void {
  libraryReferences.replaceChildren();
  el("library-attached", HTMLElement).hidden = currentLibraryReferences.length === 0;
  const previousTitles = new Map(libraryReferenceTitles);
  libraryReferenceTitles.clear();
  for (const [index, reference] of currentLibraryReferences.entries()) {
    const key = libraryItemPath(reference);
    const knownItem = [currentLibraryItem, ...libraryResults].find(
      (item) => item && sameLibraryReference(item.reference, reference),
    );
    const knownTitle = knownItem?.title || previousTitles.get(key);
    if (knownTitle) libraryReferenceTitles.set(key, knownTitle);
    const title =
      knownTitle ?? `Saved article${currentLibraryReferences.length > 1 ? ` ${index + 1}` : ""}`;
    const row = node("div", "", "library-reference-row");
    const read = node("button", title);
    read.type = "button";
    const rowKey = `attached:${key}`;
    read.dataset.readerKey = rowKey;
    read.onclick = () => void readLibraryItem(reference, title, rowKey);
    const remove = node("button", "Remove", "library-remove");
    remove.type = "button";
    remove.setAttribute("aria-label", `Remove ${title}`);
    remove.disabled = libraryReferenceMutationPending;
    remove.onclick = () => void changeLibraryReference(reference, false);
    row.append(read, remove);
    libraryReferences.append(row);
  }
}
function renderLibraryItems(items: LibraryItemView[]): void {
  libraryItems.replaceChildren();
  if (items.length === 0) {
    libraryItems.append(node("p", "No matching saved content.", "footnote"));
    return;
  }
  for (const item of items) {
    const button = node("button", "", "knowledge-item library-result");
    button.type = "button";
    const title = item.title || "Untitled";
    const key = libraryItemPath(item.reference);
    const excerpt = item.summary ?? item.text?.slice(0, 240);
    button.dataset.readerKey = key;
    button.append(node("strong", title));
    if (excerpt) button.append(node("span", excerpt));
    button.append(node("small", libraryMetadata(item), "knowledge-meta"));
    button.onclick = () => void readLibraryItem(item.reference, title, key);
    libraryItems.append(button);
  }
}
function renderLibraryReader(): void {
  const item = currentLibraryItem;
  el("library-reader-title", HTMLElement).textContent = item?.title || libraryReadTitle;
  el("library-read-status", HTMLElement).textContent = libraryReadPending ? "Loading…" : "";
  el("library-reader-actions", HTMLElement).hidden = item === null;
  el("library-summary", HTMLElement).textContent = item?.candidate ? (item.summary ?? "") : "";
  el("library-text", HTMLPreElement).textContent = item?.candidate
    ? "Article text has not been saved."
    : (item?.text ?? "");
  const completenessNode = el("library-completeness", HTMLElement);
  completenessNode.textContent =
    item && !item.candidate
      ? [
          item.sourceCompleteness === "known-partial" ? "Partial source." : "",
          item.truncated || item.displayTruncated ? "Displayed text is shortened." : "",
        ]
          .filter(Boolean)
          .join(" ")
      : "";
  completenessNode.hidden = completenessNode.textContent === "";
  if (!item) return;
  el("library-reader-meta", HTMLElement).textContent = libraryMetadata(item);
  el("library-source-link", HTMLAnchorElement).href = item.url;
  const action = el("library-reference-action", HTMLButtonElement);
  const attached = currentLibraryReferences.some((reference) =>
    sameLibraryReference(reference, item.reference),
  );
  action.disabled =
    selected === null || selected !== libraryReferencesSession || libraryReferenceMutationPending;
  action.hidden = selected === null;
  action.textContent = attached ? "Attached" : "Attach";
  action.setAttribute("aria-pressed", String(attached));
  action.onclick = () => void changeLibraryReference(item.reference, !attached);
}
async function loadLibraryReferences(): Promise<void> {
  const sessionId = selected;
  const viewAttempt = libraryViewGeneration;
  const attempt = ++libraryReferencesGeneration;
  if (libraryReferencesSession !== sessionId) {
    libraryReferencesSession = null;
    currentLibraryReferences = [];
    renderLibraryReferences();
    renderLibraryReader();
  }
  if (sessionId === null) return;
  try {
    const value = await api(`/api/v1/sessions/${sessionId}/library-references`);
    if (
      viewAttempt !== libraryViewGeneration ||
      attempt !== libraryReferencesGeneration ||
      selected !== sessionId
    )
      return;
    if (!isLibraryReferencesResponse(value)) throw new Error("Invalid saved library references.");
    libraryReferencesSession = sessionId;
    currentLibraryReferences = value.references;
    renderLibraryReferences();
    renderLibraryReader();
  } catch (error) {
    if (attempt === libraryReferencesGeneration && viewAttempt === libraryViewGeneration)
      libraryFailure(error);
  }
}
async function loadLibraryItems(query: string): Promise<void> {
  const attempt = ++librarySearchGeneration;
  libraryError.textContent = "";
  libraryItems.replaceChildren();
  if (clientCapabilities?.library.state !== "ready") return;
  try {
    const value = query
      ? await api("/api/v1/library/search", { query })
      : await api("/api/v1/library/latest");
    if (attempt !== librarySearchGeneration) return;
    const page = query
      ? isLibraryItemsResponse(value)
        ? value
        : null
      : isLibraryLatestResponse(value)
        ? value
        : null;
    if (!page) throw new Error("Invalid Current library response.");
    libraryResults = page.items;
    renderLibraryItems(page.items);
    renderLibraryReferences();
  } catch (error) {
    if (attempt === librarySearchGeneration) libraryFailure(error);
  }
}
async function readLibraryItem(
  reference: LibraryReference,
  title: string,
  key: string,
): Promise<void> {
  const attempt = ++libraryReadGeneration;
  libraryReaderError.textContent = "";
  currentLibraryItem = null;
  libraryReadTitle = title;
  libraryReadPending = true;
  renderLibraryReader();
  openKnowledgeReader("library", key);
  try {
    const value = await api(libraryItemPath(reference));
    if (attempt !== libraryReadGeneration) return;
    if (!isLibraryItemView(value) || !sameLibraryReference(value.reference, reference))
      throw new Error("The host returned a different saved item version.");
    currentLibraryItem = value;
    renderLibraryReferences();
  } catch (error) {
    if (attempt === libraryReadGeneration) libraryFailure(error, libraryReaderError);
  } finally {
    if (attempt === libraryReadGeneration) {
      libraryReadPending = false;
      renderLibraryReader();
    }
  }
}
async function changeLibraryReference(reference: LibraryReference, add: boolean): Promise<void> {
  const sessionId = selected;
  if (
    sessionId === null ||
    sessionId !== libraryReferencesSession ||
    libraryReferenceMutationPending
  )
    return;
  const viewAttempt = libraryViewGeneration;
  libraryReferenceMutationPending = true;
  renderLibraryReferences();
  renderLibraryReader();
  const feedback = readerSelection?.kind === "library" ? libraryReaderError : libraryError;
  feedback.textContent = "";
  const collection = `/api/v1/sessions/${sessionId}/library-references`;
  const path = add
    ? collection
    : `${collection}/${encodeURIComponent(reference.binding)}/items/${encodeURIComponent(reference.itemId)}/versions/${encodeURIComponent(reference.versionId)}`;
  let failed = false;
  let failure: unknown;
  try {
    const value = add ? await api(path, reference) : await api(path, undefined, "DELETE");
    if (!isLibraryReferencesResponse(value)) throw new Error("Invalid saved library references.");
  } catch (error) {
    failed = true;
    failure = error;
  }
  if (libraryActive()) await loadLibraryReferences();
  libraryReferenceMutationPending = false;
  if (libraryActive()) {
    renderLibraryReferences();
    renderLibraryReader();
  }
  if (failed && viewAttempt === libraryViewGeneration && selected === sessionId)
    libraryFailure(
      failure,
      readerSelection?.kind === "library" ? libraryReaderError : libraryError,
    );
}
function libraryActive(): boolean {
  return authenticated && sidebarView === "library";
}
function clearLibrary(): void {
  libraryViewGeneration++;
  librarySearchGeneration++;
  libraryReferencesSession = null;
  currentLibraryReferences = [];
  libraryResults = [];
  libraryItems.replaceChildren();
  renderLibraryReferences();
  libraryError.textContent = "";
  renderLibraryReader();
}
function memoryConfigured(): boolean {
  return clientCapabilities?.memory.configured === true;
}
function memoryReady(): boolean {
  return clientCapabilities?.memory.state === "ready";
}
function renderMemoryPanel(state: MemoryPanelState = memoryPanel.state): void {
  const capability = clientCapabilities?.memory;
  const available = capability?.state === "ready";
  const capabilityStatus = el("memory-capability-status", HTMLElement);
  const unavailable = capability?.state === "unavailable";
  const queryLength = Array.from(state.query.trim()).length;
  const queryTooLong = queryLength > MEMORY_QUERY_CODEPOINTS;
  const recent = queryLength === 0;
  const searchButton = el("memory-search", HTMLButtonElement);
  const searchError = el("memory-search-error", HTMLElement);
  const readError = el("memory-read-error", HTMLElement);

  capabilityStatus.hidden = !unavailable;
  capabilityStatus.textContent = unavailable ? "Memory is temporarily unavailable." : "";
  memoryQuery.disabled = !available;
  searchButton.disabled =
    !available || state.searchPending || state.query.trim().length === 0 || queryTooLong;
  memoryResults.setAttribute("aria-busy", String(state.searchPending));
  searchError.textContent = unavailable
    ? ""
    : (state.searchError ??
      (queryTooLong ? `Search queries can be at most ${MEMORY_QUERY_CODEPOINTS} characters.` : ""));
  readError.textContent = state.readError ?? "";

  const focusedResult =
    document.activeElement instanceof HTMLButtonElement &&
    memoryResults.contains(document.activeElement)
      ? document.activeElement.dataset.readerKey
      : undefined;
  memoryResults.replaceChildren();
  if (state.items.length === 0) {
    const empty =
      state.searchComplete && state.searchError === null && !state.searchPending
        ? recent
          ? "No memories saved yet."
          : state.nextCursor !== null
            ? "No matches in this batch."
            : "No matching memories."
        : "";
    if (empty) memoryResults.append(node("p", empty, "memory-empty"));
  } else {
    for (const item of state.items) {
      const result = node("button", "", "knowledge-item memory-result");
      result.type = "button";
      result.dataset.memoryId = item.id;
      result.dataset.revision = String(item.revision);
      const key = `memory:${item.id}:${item.revision}`;
      result.dataset.readerKey = key;
      result.setAttribute(
        "aria-current",
        String(state.selected?.id === item.id && state.selected.revision === item.revision),
      );
      result.setAttribute("aria-label", `Read memory: ${item.preview}`);
      result.title = item.preview;
      result.disabled = !available;
      result.append(node("span", item.preview, "memory-preview"));
      if (item.updatedAt !== undefined) {
        const date = node(
          "time",
          new Date(item.updatedAt).toLocaleDateString(undefined, { dateStyle: "medium" }),
          "knowledge-meta",
        );
        date.dateTime = item.updatedAt;
        result.append(date);
      }
      result.onclick = () => {
        void memoryPanel.read(item);
        openKnowledgeReader("memory", key);
      };
      memoryResults.append(result);
      if (focusedResult === key) result.focus({ preventScroll: true });
    }
  }
  memorySearchMore.hidden = state.nextCursor === null;
  memorySearchMore.disabled = !available || state.searchPending;
  memorySearchMore.textContent = state.searchPending
    ? "Loading…"
    : recent
      ? "More"
      : "Continue search";

  const updatedAt = state.selected?.updatedAt;
  memoryDate.hidden = updatedAt === undefined;
  memoryDate.dateTime = updatedAt ?? "";
  memoryDate.textContent =
    updatedAt === undefined
      ? ""
      : new Date(updatedAt).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "UTC" });
  el("memory-read-status", HTMLElement).textContent =
    state.readPending && state.readCursor === null ? "Loading…" : "";
  if (renderedMemorySource !== state.text) {
    renderedMemorySource = state.text;
    memoryText.replaceChildren();
    renderMarkdown(memoryText, state.text, 2);
  }
  if (state.readCursor === null && document.activeElement === memoryReadMore)
    (state.text ? memoryText : readError).focus({ preventScroll: true });
  memoryReadMore.hidden = state.readCursor === null;
  memoryReadMore.setAttribute("aria-disabled", String(!available || state.readPending));
  memoryReadMore.textContent = state.readPending ? "Loading…" : "More";
}
function loadRecentMemory(refresh = false): void {
  const state = memoryPanel.state;
  if (
    sidebarView === "memory" &&
    sidebarOpen() &&
    memoryReady() &&
    !memoryQuery.value.trim() &&
    !state.searchPending &&
    (refresh || (!state.searchComplete && state.searchError === null))
  )
    void memoryPanel.search(memoryQuery.value);
}
function setSidebarView(view: SidebarView): void {
  const previous = sidebarView;
  if (view !== previous) closeKnowledgeReader(false);
  sidebarView = view;
  if (previous === "library" && view !== previous) clearLibrary();
  memoryView.hidden = view !== "memory";
  libraryView.hidden = view !== "library";
  for (const [tab, panel] of [
    [memoryTab, memoryView],
    [libraryTab, libraryView],
  ] as const) {
    const active = !panel.hidden;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    if (knowledgeTabs.hidden) panel.removeAttribute("role");
    else panel.setAttribute("role", "tabpanel");
  }
  if (view === "memory" && previous !== view) {
    memoryQuery.value = "";
    memoryPanel.setQuery("");
  }
  loadRecentMemory(previous !== view);
  if (view === "library" && previous !== view) {
    void loadLibraryReferences();
    void loadLibraryItems(libraryQuery.value.trim());
  }
}
function updateClientCapabilityView(): void {
  const memory = authenticated && memoryConfigured();
  const library = authenticated && clientCapabilities?.library.configured === true;
  const knowledge = memory || library;
  const label = memory && library ? "Knowledge" : memory ? "Memory" : library ? "Library" : "";
  app.classList.toggle("with-memory", memory);
  app.classList.toggle("with-knowledge", knowledge);
  rail.setAttribute("aria-label", knowledge ? label : "Conversations");
  openNav.setAttribute("aria-label", knowledge ? `Open ${label}` : "Open navigation");
  const navLabel = el("nav-knowledge-label", HTMLElement);
  navLabel.hidden = !knowledge;
  navLabel.textContent = label;
  el("session-list", HTMLElement).hidden = knowledge;
  knowledgeTabs.hidden = !(memory && library);
  if (!memory) {
    memoryQuery.value = "";
    memoryPanel.clear();
  }
  const libraryState = clientCapabilities?.library.state;
  const libraryUnavailable = library && libraryState === "unavailable";
  libraryCapabilityStatus.hidden = !libraryUnavailable;
  libraryCapabilityStatus.textContent = libraryUnavailable
    ? "Library is temporarily unavailable."
    : "";
  libraryQuery.disabled = librarySearch.disabled = libraryState !== "ready";
  if (!library) libraryQuery.value = "";
  if (libraryUnavailable) {
    librarySearchGeneration++;
    libraryResults = [];
    libraryItems.replaceChildren();
    libraryError.textContent = "";
  }
  setSidebarView(
    library && sidebarView === "library"
      ? "library"
      : memory
        ? "memory"
        : library
          ? "library"
          : "conversations",
  );
  renderMemoryPanel();
  navigation();
}
function invalidateClientCapabilities(): void {
  clientCapabilityGeneration++;
  clientCapabilityRequestPending = false;
  clientCapabilityState = "unchecked";
}
async function reloadClientCapabilities(): Promise<void> {
  if (!authenticated || clientCapabilityRequestPending) return;
  clientCapabilityRequestPending = true;
  const authentication = authAttempt;
  const attempt = ++clientCapabilityGeneration;
  renderConnectionStatus();
  try {
    const value = await api("/api/v1/client-capabilities");
    if (authentication !== authAttempt || attempt !== clientCapabilityGeneration || !authenticated)
      return;
    if (!isClientCapabilities(value)) throw new Error("Invalid client capabilities.");
    const previous = clientCapabilities;
    clientCapabilities = value;
    clientCapabilityState = "ready";
    updateClientCapabilityView();
    if (
      sidebarView === "library" &&
      previous?.library.state === "unavailable" &&
      value.library.state === "ready"
    )
      void loadLibraryItems(libraryQuery.value.trim());
    if (
      sidebarView === "memory" &&
      previous?.memory.state === "unavailable" &&
      memoryReady() &&
      memoryPanel.state.searchError !== null
    )
      void memoryPanel.search(memoryQuery.value);
  } catch (error) {
    if (authentication !== authAttempt || attempt !== clientCapabilityGeneration) return;
    if (error instanceof ApiError && error.status === 401) showError(error);
    else clientCapabilityState = "failed";
  } finally {
    if (attempt === clientCapabilityGeneration) {
      clientCapabilityRequestPending = false;
      renderConnectionStatus();
    }
  }
}
const attachments = new Attachments({
  input: el("image-files", HTMLInputElement),
  tray: el("image-attachments", HTMLElement),
  button: el("attach-image", HTMLButtonElement),
  change: () => navigation(),
  error: (error) => showError(error),
  preview: showImage,
});
const attachButton = el("attach-image", HTMLButtonElement);
const imageFiles = el("image-files", HTMLInputElement);
attachButton.onclick = () => {
  const session = activeSession();
  if (!session || !authenticated || session.provider === null || session.model === null) return;
  const key = modelCapabilityKey(session.provider, session.model);
  if (key === null) return;
  const capability = capabilities.get(key);
  if (capability?.supportsImages) {
    imageFiles.click();
    return;
  }
  if (capabilityErrors.has(key)) {
    const authentication = authAttempt;
    const epoch = capabilityGeneration;
    void requestModelCapabilities({ provider: session.provider, id: session.model })
      .then((result) => {
        if (
          result.supportsImages &&
          authentication === authAttempt &&
          epoch === capabilityGeneration &&
          authenticated &&
          selected === session.id &&
          activeSession()?.provider === session.provider &&
          activeSession()?.model === session.model
        )
          imageFiles.click();
      })
      .catch((error: unknown) => {
        if (
          authentication === authAttempt &&
          epoch === capabilityGeneration &&
          error instanceof ApiError &&
          error.status === 401
        )
          showError(error);
      });
  }
};
const imageCache = new Map<string, Promise<string>>();
let imageQueue: Promise<unknown> = Promise.resolve();
let liveOrder: { kind: "message" | "tool"; id: string }[] = [];
function releaseImages(): void {
  for (const value of imageCache.values())
    void value.then(
      (url) => URL.revokeObjectURL(url),
      () => {},
    );
  imageCache.clear();
  imageGeneration++;
  savedRenderer.clear();
}
function clearRetiredHistory(sessionId: string): void {
  if (selected !== sessionId) return;
  historyGeneration++;
  historyRequest++;
  historyPending = false;
  older.disabled = false;
  resetHistoryRecovery();
  entries = [];
  nextCursor = null;
  contextSources = [];
  contextSourcesTruncated = false;
  liveOrder = [];
  resetHistoryPagination = false;
  if (imageDialog.open) imageDialog.close();
  el("preview-image", HTMLImageElement).removeAttribute("src");
  state = {
    ...state,
    messages: [],
    tools: [],
    liveRunId: null,
    liveTruncated: false,
    liveIncomplete: false,
    history: null,
  };
  releaseImages();
}
function historyImage(entryId: string, index: number, mimeType: string): HTMLElement {
  const button = node("button", "Loading image…", "sent-image");
  button.type = "button";
  const session = selected,
    epoch = generation,
    imageEpoch = imageGeneration;
  const key = `/api/v1/sessions/${session}/history/${encodeURIComponent(entryId)}/images/${index}`;
  button.dataset.key = `saved-image:${key}`;
  button.dataset.preserve = `${generation}:${imageGeneration}`;
  let pending = imageCache.get(key);
  if (!pending) {
    pending = imageQueue.then(async () => {
      if (selected !== session || generation !== epoch) throw new Error("Session changed.");
      const response = await fetch(key, {
        headers: headers(),
        mode: "same-origin",
        credentials: "omit",
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw await responseError(response);
      if (response.headers.get("content-type") !== mimeType)
        throw new Error("Invalid saved image type.");
      const blob = await response.blob();
      if (blob.size > 5 * 1024 * 1024) throw new Error("Saved image exceeds the display limit.");
      const url = URL.createObjectURL(blob);
      if (imageEpoch !== imageGeneration) {
        URL.revokeObjectURL(url);
        throw new Error("Saved history changed.");
      }
      return url;
    });
    imageQueue = pending.catch(() => {});
    imageCache.set(key, pending);
  }
  void pending.then(
    (url) => {
      if (selected !== session || generation !== epoch || imageEpoch !== imageGeneration) {
        URL.revokeObjectURL(url);
        return;
      }
      const image = node("img");
      image.alt = `Image ${index + 1}`;
      image.onload = () => {
        if (
          selected !== session ||
          generation !== epoch ||
          imageEpoch !== imageGeneration ||
          !button.isConnected
        )
          return;
        const atBottom = scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop < 90;
        button.replaceChildren(image);
        if (atBottom) scroll.scrollTop = scroll.scrollHeight;
      };
      image.onerror = () => {
        if (button.isConnected) button.textContent = "Saved image cannot be displayed.";
      };
      image.src = url;
      button.setAttribute("aria-label", `Preview image ${index + 1}`);
      button.onclick = () => showImage(url, `Image ${index + 1}`);
    },
    (error) => {
      if (selected === session && generation === epoch && imageEpoch === imageGeneration) {
        button.textContent = "Image unavailable · retry";
        button.onclick = () => {
          imageCache.delete(key);
          imageGeneration++;
          savedRenderer.clear();
          renderConversation();
        };
        if (error instanceof ApiError && error.status === 401) showError(error);
        if (error instanceof ApiError && error.code === "history_retired" && session)
          clearRetiredHistory(session);
      }
    },
  );
  return button;
}
const localPreferences: Record<string, string> = {};
try {
  const value: unknown = JSON.parse(localStorage.getItem("dwell.web.preferences.v1") ?? "{}");
  if (value && typeof value === "object" && !Array.isArray(value))
    for (const [key, label] of Object.entries(value))
      if (typeof label === "string" && label.length <= 200) localPreferences[key] = label;
} catch {
  /* Preferences are optional when browser storage is unavailable. */
}
function savePreference(key: string, value: string): void {
  localPreferences[key] = value;
  try {
    localStorage.setItem("dwell.web.preferences.v1", JSON.stringify(localPreferences));
  } catch {
    /* Selection can remain in memory. */
  }
}
function activeSession(): SessionInfo | undefined {
  return sessions.find((s) => s.id === selected);
}
function modelCapabilityKey(
  provider: string | null,
  model: string | null,
  sessionId = selected,
): string | null {
  return sessionId !== null && provider !== null && model !== null
    ? JSON.stringify([sessionId, provider, model])
    : null;
}
function requestModelCapabilities(
  choice: PiModelOption,
  sessionId = selected,
): Promise<ModelCapabilitiesResponse> {
  const key = modelCapabilityKey(choice.provider, choice.id, sessionId);
  if (key === null) return Promise.reject(new Error("This session has no selected model."));
  const cached = capabilities.get(key);
  if (cached) return Promise.resolve(cached);
  const existing = capabilityRequests.get(key);
  if (existing) return existing;

  const epoch = capabilityGeneration;
  capabilityErrors.delete(key);
  let pending: Promise<ModelCapabilitiesResponse>;
  pending = api(`/api/v1/sessions/${sessionId}/model-capabilities`, {
    provider: choice.provider,
    model: choice.id,
  })
    .then((value) => {
      if (
        !isModelCapabilitiesResponse(value) ||
        value.provider !== choice.provider ||
        value.model !== choice.id
      )
        throw new Error("Invalid model capabilities.");
      if (epoch === capabilityGeneration) capabilities.set(key, value);
      return value;
    })
    .catch((error: unknown) => {
      if (epoch === capabilityGeneration) capabilityErrors.add(key);
      throw error;
    })
    .finally(() => {
      if (capabilityRequests.get(key) === pending) capabilityRequests.delete(key);
      if (epoch === capabilityGeneration) navigation();
    });
  capabilityRequests.set(key, pending);
  navigation();
  return pending;
}
function probeCurrentModel(sessionId: string | null = selected): void {
  if (!authenticated || !sessionId) return;
  const session = sessions.find((value) => value.id === sessionId);
  if (
    !session ||
    session.provider === null ||
    session.model === null ||
    session.runtimeState !== "ready"
  )
    return;
  const key = modelCapabilityKey(session.provider, session.model, session.id);
  if (key === null) return;
  if (capabilities.has(key) || capabilityRequests.has(key) || capabilityErrors.has(key)) return;
  const authentication = authAttempt;
  const epoch = capabilityGeneration;
  void requestModelCapabilities(
    { provider: session.provider, id: session.model },
    session.id,
  ).catch((error: unknown) => {
    if (
      authentication === authAttempt &&
      epoch === capabilityGeneration &&
      error instanceof ApiError &&
      error.status === 401
    )
      showError(error);
  });
}
function label(s: SessionInfo): string {
  return [
    s.displayName ?? directoryName(s.directory),
    s.model,
    s.thinkingLevel ? levelNames[s.thinkingLevel] : null,
  ]
    .filter(Boolean)
    .join(" · ");
}
function directoryName(directory: string): string {
  return directory.split(/[\\/]/).filter(Boolean).pop() || directory;
}
function savedHistoryWarning(s: SessionInfo): string | null {
  switch (s.historyCheck?.state) {
    case "retired":
      return "Saved history was deleted by Pi Distill";
    case "missing":
      return "Saved history is missing";
    case "invalid":
      return "Saved history is invalid";
    default:
      return null;
  }
}
function workspaceTabs(): SessionInfo[] {
  return sessions
    .filter((s) => s.workspaceOpen)
    .sort(
      (left, right) =>
        (left.openedAt ?? 0) - (right.openedAt ?? 0) ||
        left.createdAt - right.createdAt ||
        left.id.localeCompare(right.id),
    );
}
function nativeRunning(s: SessionInfo | undefined): string | null {
  return s?.nativeExecution?.status === "running" ? s.nativeExecution.id : null;
}
function sessionBusy(s: SessionInfo | undefined): boolean {
  return !!s?.activeTurnId || nativeRunning(s) !== null;
}
function status(s: SessionInfo): string {
  if (s.nativeExecution) {
    const statuses = {
      running: "Working",
      completed: "Completed",
      failed: "Failed",
      aborted: "Stopped",
      interrupted: "Interrupted",
    };
    return statuses[s.nativeExecution.status];
  }
  const turn =
    s.id === selected ? (state.activeTurn ?? state.latestTurn ?? turns.get(s.id)) : turns.get(s.id);
  if (s.activeTurnId) return turn?.cancellationRequested ? "Stopping" : "Working";
  if (turn?.status === "interrupted" || s.status === "interrupted") return "Interrupted";
  if (turn?.status === "failed" || s.status === "failed" || s.runtimeState === "failed")
    return "Failed";
  if (turn?.status === "aborted") return "Stopped";
  if (s.runtimeState === "opening" || s.status === "creating") return "Opening";
  if (turn?.status === "completed") return "Completed";
  return "Idle";
}
type TabStatus = "ready" | "working" | "attention" | "stopped" | "opening";
function tabStatus(s: SessionInfo): TabStatus {
  const value = status(s);
  if (value === "Working" || value === "Stopping") return "working";
  if (savedHistoryWarning(s) !== null) return "attention";
  if (value === "Failed" || value === "Interrupted") return "attention";
  if (value === "Stopped") return "stopped";
  if (value === "Opening") return "opening";
  return "ready";
}
function tabStatusLabel(value: TabStatus): string {
  return value === "working"
    ? "Working"
    : value === "attention"
      ? "Needs attention"
      : value === "stopped"
        ? "Stopped"
        : value === "opening"
          ? "Opening"
          : "Ready";
}
const SVG_NS = "http://www.w3.org/2000/svg";
const statusPaths: Record<
  "ready" | "working" | "attention" | "stopped" | "opening" | "close",
  string
> = {
  ready: "M5 12l4 4L19 6",
  working: "M12 4a8 8 0 1 0 8 8",
  attention: "M12 7v6m0 4h.01M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18",
  stopped: "M8 8l8 8M16 8l-8 8M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18",
  opening: "M12 4a8 8 0 1 0 8 8",
  close: "M6 6l12 12M18 6L6 18",
};
function tabSymbol(value: keyof typeof statusPaths): HTMLElement {
  const wrapper = node("span", "", `tab-symbol ${value}`);
  wrapper.setAttribute("aria-hidden", "true");
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", statusPaths[value]);
  svg.append(path);
  wrapper.append(svg);
  return wrapper;
}
function synchronizeTabSlots(): void {
  const ordered = workspaceTabs();
  const open = new Set(ordered.map((s) => s.id));
  for (const id of tabSlots.keys()) if (!open.has(id)) tabSlots.delete(id);
  const used = new Set(tabSlots.values());
  for (const s of ordered) {
    if (tabSlots.has(s.id)) continue;
    let slot = 1;
    while (used.has(slot)) slot++;
    tabSlots.set(s.id, slot);
    used.add(slot);
  }
}
function openTabIds(): string[] {
  return workspaceTabs().map((s) => s.id);
}
function closeBlockedReason(): string | null {
  if (!authenticated) return "Reconnect to close a session.";
  if (sending) return "Finish the current request before closing.";
  if (pendingSend) return "Resolve the pending message before closing.";
  if (changingModel !== null) return "Wait for the model change.";
  if (attachments.busy) return "Wait for the image upload.";
  if (pendingCreate) return "Wait for the new session.";
  if (openingSessions.size > 0) return "Wait for the session to open.";
  return null;
}
function showError(error: unknown): void {
  if (error instanceof ApiError && error.status === 401) {
    disconnect("The host refused access. Your host-owned work continues.");
    return;
  }
  notice.textContent = message(error);
  notice.hidden = false;
}
function clearNotice(): void {
  notice.hidden = true;
  notice.textContent = "";
}
function sidebarOpen(): boolean {
  return viewport.matches ? drawerOpen : localPreferences.sidebar !== "collapsed";
}
function renderSidebar(): void {
  const mobile = viewport.matches;
  const open = sidebarOpen();
  rail.hidden = !mobile && !open;
  rail.classList.toggle("open", mobile && open);
  rail.inert = !open;
  main.inert = mobile && open;
  app.classList.toggle("sidebar-collapsed", !mobile && !open);
  el("scrim", HTMLButtonElement).hidden = !mobile || !open;
  openNav.setAttribute("aria-expanded", String(open));
  closeNav.setAttribute("aria-label", mobile ? "Close navigation" : "Collapse sidebar");
  closeNav.textContent = mobile ? "×" : "‹";
}
function nav(open: boolean): void {
  if (viewport.matches) drawerOpen = open;
  else savePreference("sidebar", open ? "open" : "collapsed");
  renderSidebar();
  (open ? closeNav : openNav).focus();
  if (open) loadRecentMemory(true);
}
function navigation(): void {
  const list = el("session-list", HTMLElement),
    tabs = el("status-list", HTMLElement);
  synchronizeTabSlots();
  const listNodes = document.createDocumentFragment();
  const tabNodes = document.createDocumentFragment();
  const slotNumber = (id: string): string => String(tabSlots.get(id) ?? 0).padStart(2, "0");
  sessions.forEach((s) => {
    const row = node("button", "", `name-row${s.id === selected ? " active" : ""}`);
    row.type = "button";
    row.dataset.sessionId = s.id;
    const history = savedHistoryWarning(s);
    row.title = history === null ? label(s) : `${label(s)}\n${history}`;
    row.setAttribute("aria-label", history === null ? label(s) : `${label(s)}, ${history}`);
    row.setAttribute("aria-current", String(s.id === selected && s.workspaceOpen));
    row.disabled = !authenticated || attachments.busy || openingSessions.has(s.id);
    row.append(
      node("span", s.workspaceOpen ? slotNumber(s.id) : "", "sidebar-slot"),
      node("span", label(s), "session-title"),
    );
    row.onclick = () => {
      void openFromSidebar(s.id);
    };
    listNodes.append(row);
  });
  for (const s of workspaceTabs()) {
    const number = slotNumber(s.id),
      selectedTab = s.id === selected,
      armed = selectedTab && closeArmedSession === s.id,
      symbol = tabStatus(s),
      description = tabStatusLabel(symbol),
      history = savedHistoryWarning(s);
    const tab = node(
      "div",
      "",
      `status-tab${selectedTab ? " active" : ""}${armed ? " close-armed" : ""}`,
    );
    tab.dataset.sessionId = s.id;
    const selectButton = node("button", "", "tab-select");
    selectButton.type = "button";
    const sessionLabel = label(s);
    const memoryMode = memoryConfigured();
    selectButton.setAttribute(
      "aria-label",
      memoryMode
        ? `Session ${number}, ${sessionLabel}, ${description}, ${s.directory}${history === null ? "" : `, ${history}`}${selectedTab ? ", selected. Activate to show close." : ""}`
        : `Session ${number}, ${description}${history === null ? "" : `, ${history}`}${selectedTab ? ", selected. Activate to show close." : ""}`,
    );
    selectButton.title = memoryMode
      ? `${sessionLabel} · ${description}${history === null ? "" : `\n${history}`}\n${s.directory}`
      : `Session ${number} · ${description}${history === null ? "" : `\n${history}`}\n${s.directory}`;
    selectButton.setAttribute("aria-current", String(selectedTab));
    selectButton.disabled = attachments.busy || closeDialog.open;
    if (!memoryMode) selectButton.append(node("span", number));
    if (!armed) selectButton.append(tabSymbol(symbol));
    selectButton.onclick = () => {
      const wasReading = closeKnowledgeReader(false);
      if (selectedTab) closeArmedSession = wasReading || armed ? null : s.id;
      else {
        closeArmedSession = null;
        void select(s.id);
      }
      navigation();
      const focusSelector = memoryMode && closeArmedSession === s.id ? ".tab-close" : ".tab-select";
      tabs
        .querySelector<HTMLButtonElement>(`[data-session-id="${s.id}"] ${focusSelector}`)
        ?.focus();
    };
    if (!memoryMode || !armed) tab.append(selectButton);
    if (armed) {
      const closeButton = node("button", "", "tab-close");
      closeButton.type = "button";
      closeButton.setAttribute(
        "aria-label",
        memoryMode
          ? `Close current session, ${sessionLabel}, ${description}, ${s.directory}`
          : `Close session ${number}`,
      );
      closeButton.title = memoryMode
        ? `Close current session · ${sessionLabel} · ${description}\n${s.directory}`
        : `Close session ${number}`;
      closeButton.disabled =
        closeBlockedReason() !== null ||
        closeDialog.open ||
        closeTarget !== null ||
        preparingCloseSession !== null;
      closeButton.append(tabSymbol("close"));
      closeButton.onclick = () => {
        void prepareClose(s.id);
      };
      tab.append(closeButton);
    }
    tabNodes.append(tab);
  }
  reconcileChildren(list, listNodes);
  reconcileChildren(tabs, tabNodes);
  const s = activeSession();
  el("composer-footer", HTMLElement).hidden = !s;
  el("composer-context", HTMLElement).hidden = !s;
  const contextDirectory = el("composer-directory", HTMLElement);
  const directory = s?.directory ?? "";
  contextDirectory.textContent = directoryName(directory);
  contextDirectory.title = directory;
  contextDirectory.setAttribute("aria-label", `Current directory: ${directory}`);
  el("model-label", HTMLElement).textContent = s?.model ?? "Choose model";
  el("thinking-label", HTMLElement).textContent = s?.thinkingLevel
    ? `· ${levelNames[s.thinkingLevel]}`
    : "";
  chooseModel.title = s?.model ? `${s.provider} / ${s.model}` : "Choose model";
  chooseModel.setAttribute("aria-label", `Choose model, current: ${s?.model ?? "not selected"}`);
  const busy = sessionBusy(s);
  chooseModel.disabled =
    !s ||
    !authenticated ||
    s.status !== "ready" ||
    !s.workspaceOpen ||
    busy ||
    sending ||
    changingModel !== null ||
    attachments.busy ||
    pendingSend?.session === selected;
  if (modelDialog.open) {
    const disabled = chooseModel.disabled || modelSession !== selected;
    el("model-options", HTMLElement)
      .querySelectorAll("button")
      .forEach((button) => {
        button.disabled = disabled;
      });
  }
  input.disabled = !s || !authenticated || s.status !== "ready";
  input.readOnly = sending || changingModel === selected || pendingSend?.session === selected;
  const key = s ? modelCapabilityKey(s.provider, s.model) : null;
  const capability = key !== null ? capabilities.get(key) : undefined;
  const capabilityChecking = key !== null && capabilityRequests.has(key);
  const capabilityFailed = key !== null && capabilityErrors.has(key);
  const capabilityUnknown = s !== undefined && (key === null || (!capability && !capabilityFailed));
  const attachmentBaseDisabled =
    !s ||
    !authenticated ||
    s.status !== "ready" ||
    s.runtimeState !== "ready" ||
    sending ||
    busy ||
    changingModel !== null ||
    pendingSend !== null;
  const attachmentIntakeDisabled =
    attachmentBaseDisabled ||
    capabilityChecking ||
    capabilityUnknown ||
    capabilityFailed ||
    capability?.supportsImages === false;
  attachments.setDisabled(attachmentBaseDisabled, attachmentIntakeDisabled);
  const retryCapability = capabilityFailed && !attachmentBaseDisabled && !attachments.busy;
  attachButton.disabled = attachments.busy || (attachmentIntakeDisabled && !retryCapability);
  attachButton.title =
    capabilityChecking || capabilityUnknown
      ? "Checking image support for this model"
      : capabilityFailed
        ? "Image support check failed · select to retry"
        : capability?.supportsImages === false
          ? "Choose a model that supports images"
          : "Add images";
  attachButton.setAttribute(
    "aria-label",
    capabilityChecking || capabilityUnknown
      ? "Checking image support"
      : capabilityFailed
        ? "Retry image support check"
        : capability?.supportsImages === false
          ? "Images are not supported by this model"
          : "Add images",
  );
  send.disabled =
    !s ||
    !authenticated ||
    sending ||
    changingModel === selected ||
    attachments.busy ||
    (!busy && !pendingSend && !input.value.trim() && attachments.count === 0);
  const retry = pendingSend?.session === selected;
  labelWithIcon(
    send,
    busy ? "Stop" : retry ? "Retry" : "Send",
    busy ? "stop" : retry ? "retry" : "up",
  );
  send.setAttribute(
    "aria-label",
    busy
      ? "Stop response"
      : pendingSend?.session === selected
        ? "Retry the same message"
        : "Send message",
  );
}
function updatedSession(session: SessionInfo): string[] {
  const previousTabs = openTabIds();
  const existing = sessions.find((value) => value.id === session.id);
  sessions = existing
    ? sessions.map((value) =>
        value.id === session.id ? mergeSessionMetadata(value, session) : value,
      )
    : [...sessions, session];
  sessionStateGeneration++;
  synchronizeTabSlots();
  return previousTabs;
}
function neighborAfterClose(id: string, previousTabs: readonly string[]): string | null {
  const currentOpen = new Set(openTabIds());
  const index = previousTabs.indexOf(id);
  if (index >= 0) {
    for (let i = index + 1; i < previousTabs.length; i++) {
      const candidate = previousTabs[i];
      if (candidate && currentOpen.has(candidate)) return candidate;
    }
    for (let i = index - 1; i >= 0; i--) {
      const candidate = previousTabs[i];
      if (candidate && currentOpen.has(candidate)) return candidate;
    }
  }
  return openTabIds()[0] ?? null;
}
function reconcileClosedWorkspace(id: string, previousTabs: readonly string[]): void {
  const current = sessions.find((session) => session.id === id);
  if (!current || current.workspaceOpen || closingSession === id) return;
  if (closeTarget?.id === id && closeDialog.open) {
    closeDialog.close();
    showError(new Error("This session was closed from another browser."));
  }
  if (selected === id) void select(neighborAfterClose(id, previousTabs));
}
function userMessageSnippet(values: readonly HistoryEntry[]): string {
  const latest = [...values].reverse().find((entry) => entry.role === "user");
  if (!latest) return "";
  const compact = latest.blocks
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  if (!compact) return "";
  const characters = Array.from(compact);
  return characters.length > 100 ? `${characters.slice(0, 99).join("")}…` : compact;
}
function showCloseError(error: unknown): void {
  closeError.textContent = message(error);
  closeError.hidden = false;
}
async function prepareClose(id: string): Promise<void> {
  if (closeDialog.open || closeTarget || closingSession || preparingCloseSession !== null) return;
  const blocked = closeBlockedReason();
  if (blocked) {
    showError(new Error(blocked));
    return;
  }
  if (selected !== id || !sessions.some((session) => session.id === id && session.workspaceOpen))
    return;
  const authentication = authAttempt,
    selectedAtStart = selectionGeneration,
    stateAtStart = sessionStateGeneration,
    preparation = ++closePreparationGeneration;
  const tab = sessions.find((session) => session.id === id);
  if (!tab) return;
  preparingCloseSession = id;
  closeArmedSession = null;
  navigation();
  try {
    const [sessionValue, historyValue] = await Promise.all([
      api(`/api/v1/sessions/${id}`),
      api(`/api/v1/sessions/${id}/history`).catch((error: unknown) => {
        if (error instanceof ApiError && error.status === 401) throw error;
        return null;
      }),
    ]);
    if (
      authentication !== authAttempt ||
      !authenticated ||
      selected !== id ||
      selectedAtStart !== selectionGeneration ||
      closeDialog.open ||
      closeTarget !== null
    )
      return;
    if (!isSessionInfo(sessionValue) || sessionValue.id !== id)
      throw new Error("Invalid session response while preparing to close.");
    const latestSession =
      stateAtStart === sessionStateGeneration ? sessionValue : await sessionSnapshot(id);
    if (
      authentication !== authAttempt ||
      !authenticated ||
      selected !== id ||
      selectedAtStart !== selectionGeneration
    )
      return;
    if (!isSessionInfo(latestSession) || latestSession.id !== id)
      throw new Error("Invalid session response while preparing to close.");
    const previousTabs = updatedSession(latestSession);
    navigation();
    if (!latestSession.workspaceOpen) {
      reconcileClosedWorkspace(id, previousTabs);
      showError(new Error("This session was closed elsewhere."));
      return;
    }
    const snippet =
      isHistoryPage(historyValue) && historyValue.sessionId === id
        ? userMessageSnippet(historyValue.entries)
        : "";
    closeTarget = {
      id,
      activeRunId: latestSession.activeTurnId,
      nativeExecutionId: nativeRunning(latestSession),
      attempted: false,
    };
    closeDirectory.textContent = `${String(tabSlots.get(id) ?? 0).padStart(2, "0")} · ${latestSession.directory}`;
    closeTitle.textContent = sessionBusy(latestSession) ? "Stop and close?" : "Close session?";
    closeCopy.textContent = snippet ? `“${snippet}”` : "";
    closeCopy.hidden = !snippet;
    closeError.textContent = "";
    closeError.hidden = true;
    confirmClose.textContent = sessionBusy(latestSession) ? "Stop and close" : "Close";
    confirmClose.disabled = false;
    cancelClose.disabled = false;
    closeDialog.showModal();
    cancelClose.focus();
  } catch (error) {
    if (authentication === authAttempt) showError(error);
  } finally {
    if (preparation === closePreparationGeneration && preparingCloseSession === id)
      preparingCloseSession = null;
    navigation();
  }
}
async function sessionSnapshot(id: string): Promise<SessionInfo> {
  const value = await api(`/api/v1/sessions/${id}`);
  if (!isSessionInfo(value) || value.id !== id)
    throw new Error("Invalid session response while closing.");
  return value;
}
async function turnSnapshot(id: string, runId: string): Promise<TurnInfo> {
  const value = await api(`/api/v1/sessions/${id}/turns/${runId}`);
  if (!isTurnInfo(value) || value.sessionId !== id || value.runId !== runId)
    throw new Error("Invalid turn response while closing.");
  return value;
}
function turnIsActive(turn: TurnInfo): boolean {
  return turn.status === "accepted" || turn.status === "dispatching" || turn.status === "running";
}
async function waitForTurnAndRuntime(
  id: string,
  runId: string,
  authentication: number,
): Promise<SessionInfo | null> {
  const deadline = Date.now() + 60_000;
  for (;;) {
    const turn = await turnSnapshot(id, runId);
    if (authentication !== authAttempt || !authenticated) return null;
    const session = await sessionSnapshot(id);
    if (authentication !== authAttempt || !authenticated) return null;
    updatedSession(session);
    navigation();
    if (session.activeTurnId !== null && session.activeTurnId !== runId)
      throw new Error("A new response started. Review and close again.");
    if (!turnIsActive(turn) && session.activeTurnId === null) return session;
    if (Date.now() >= deadline)
      throw new Error("The response is still active. Review and close again.");
    await new Promise<void>((resolve) => window.setTimeout(resolve, 250));
  }
}
async function finishClose(id: string, previousTabs: readonly string[]): Promise<void> {
  closeArmedSession = null;
  if (closeDialog.open) closeDialog.close();
  if (selected === id) await select(neighborAfterClose(id, previousTabs));
  else navigation();
}
async function confirmSessionClose(): Promise<void> {
  const target = closeTarget;
  if (!target || target.attempted || closingSession !== null) return;
  const blocked = closeBlockedReason();
  if (blocked) {
    showCloseError(new Error(blocked));
    return;
  }
  target.attempted = true;
  closingSession = target.id;
  const operation = ++closeAttemptGeneration;
  const authentication = authAttempt;
  const previousTabs = openTabIds();
  confirmClose.disabled = true;
  cancelClose.disabled = true;
  closeError.hidden = true;
  closeError.textContent = "";
  navigation();
  try {
    let session = await sessionSnapshot(target.id);
    if (authentication !== authAttempt || !authenticated) return;
    updatedSession(session);
    navigation();
    if (target.nativeExecutionId !== null) {
      const executionId = target.nativeExecutionId;
      if (
        session.activeTurnId ||
        (nativeRunning(session) && nativeRunning(session) !== executionId)
      )
        throw new Error("A new response started. Review and close again.");
      if (nativeRunning(session) === executionId) {
        await api(`/api/v1/sessions/${target.id}/native-executions/${executionId}/abort`, {});
        const deadline = Date.now() + 15_000;
        for (;;) {
          if (authentication !== authAttempt || !authenticated) return;
          session = await sessionSnapshot(target.id);
          if (!sessionBusy(session)) break;
          if (session.activeTurnId || nativeRunning(session) !== executionId)
            throw new Error("A new response started. Review and close again.");
          if (Date.now() > deadline)
            throw new Error("Pi is still stopping. Check its status before closing.");
          await new Promise((resolve) => window.setTimeout(resolve, 150));
        }
      }
    } else if (target.activeRunId !== null) {
      const turn = await turnSnapshot(target.id, target.activeRunId);
      if (authentication !== authAttempt || !authenticated) return;
      session = await sessionSnapshot(target.id);
      if (authentication !== authAttempt || !authenticated) return;
      updatedSession(session);
      navigation();
      if (session.activeTurnId !== null && session.activeTurnId !== target.activeRunId)
        throw new Error("A new response started. Review and close again.");
      if (turnIsActive(turn) && !turn.cancellationRequested) {
        const value = await api(
          `/api/v1/sessions/${target.id}/turns/${target.activeRunId}/abort`,
          {},
        );
        if (
          !isTurnInfo(value) ||
          value.sessionId !== target.id ||
          value.runId !== target.activeRunId
        )
          throw new Error("Invalid cancellation response while closing.");
        if (authentication !== authAttempt || !authenticated) return;
      }
      const settled = await waitForTurnAndRuntime(target.id, target.activeRunId, authentication);
      if (!settled || authentication !== authAttempt || !authenticated) return;
      session = settled;
      if (sessionBusy(session)) throw new Error("A new response started. Review and close again.");
    } else {
      if (sessionBusy(session)) throw new Error("A response started. Review and close again.");
      session = await sessionSnapshot(target.id);
      if (authentication !== authAttempt || !authenticated) return;
      updatedSession(session);
      navigation();
      if (sessionBusy(session)) throw new Error("A response started. Review and close again.");
    }
    if (authentication !== authAttempt || !authenticated) return;
    if (!session.workspaceOpen) {
      await finishClose(target.id, previousTabs);
      return;
    }
    const value = await api(`/api/v1/sessions/${target.id}/close`, {});
    if (authentication !== authAttempt || !authenticated) return;
    if (!isSessionInfo(value) || value.id !== target.id || value.workspaceOpen)
      throw new Error("Invalid close-session response.");
    updatedSession(value);
    await finishClose(target.id, previousTabs);
  } catch (error) {
    if (authentication !== authAttempt) return;
    if (error instanceof ApiError && error.status === 401) {
      showError(error);
      return;
    }
    showCloseError(error);
    try {
      await refresh();
      const latest = sessions.find((session) => session.id === target.id);
      if (latest && !latest.workspaceOpen) await finishClose(target.id, previousTabs);
    } catch {
      /* The visible error remains; polling will refresh authoritative state. */
    }
  } finally {
    if (operation === closeAttemptGeneration && closingSession === target.id) closingSession = null;
    if (closeDialog.open) {
      confirmClose.disabled = true;
      cancelClose.disabled = false;
    }
    navigation();
  }
}
async function openFromSidebar(id: string): Promise<void> {
  if (!authenticated) return;
  if (attachments.busy) {
    showError(new Error("Wait for image uploads to finish."));
    return;
  }
  const session = sessions.find((value) => value.id === id);
  if (!session) return;
  const intent = ++openIntentGeneration,
    selectedAtStart = selectionGeneration;
  closeArmedSession = null;
  if (drawerOpen) nav(false);
  if (session.workspaceOpen && session.runtimeState !== "failed") {
    await select(id);
    return;
  }
  if (openingSessions.has(id)) return;
  const authentication = authAttempt;
  openingSessions.add(id);
  navigation();
  try {
    const value = await api(`/api/v1/sessions/${id}/open`, {});
    if (!isSessionInfo(value) || value.id !== id)
      throw new Error("Invalid session response while opening.");
    if (authentication !== authAttempt || !authenticated) return;
    updatedSession(value);
    navigation();
    if (intent === openIntentGeneration && selectedAtStart === selectionGeneration)
      await select(id);
  } catch (error) {
    if (authentication === authAttempt) showError(error);
  } finally {
    openingSessions.delete(id);
    navigation();
  }
}
function identifyLiveThinking(message: LiveMessage): void {
  if (!message.nativeKey) return;
  for (const detail of Array.from(
    conversation.querySelectorAll<HTMLDetailsElement>(".thinking-run[data-message-id]"),
  )) {
    if (detail.dataset.messageId !== message.id) continue;
    const contentIndex = Number(detail.dataset.contentIndex);
    if (!Number.isSafeInteger(contentIndex)) continue;
    const group = detail.closest<HTMLElement>(".activity-group");
    const previousKey = detail.dataset.key;
    const key = thinkingDisclosureKey(message.nativeKey, contentIndex);
    detail.dataset.key = key;
    detail.dataset.nativeKey = message.nativeKey;
    if (group?.dataset.key === `activity:${previousKey}`) group.dataset.key = `activity:${key}`;
  }
}
function renderConversation(): void {
  const focused = document.activeElement;
  const focusedDisclosureKey =
    focused instanceof HTMLElement && focused.tagName === "SUMMARY"
      ? focused.closest<HTMLElement>("details[data-key]")?.dataset.key
      : undefined;
  const atBottom = scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop < 90;
  const oldTop = scroll.scrollTop;
  const scrollEdge = scroll.getBoundingClientRect().top;
  const anchors = Array.from(
    conversation.querySelectorAll<HTMLElement>("[data-scroll-anchor], [data-key]"),
  ).filter((element) => !element.parentElement?.closest("details:not([open])"));
  const anchor =
    anchors.filter((element) => element.getBoundingClientRect().top <= scrollEdge).at(-1) ??
    anchors.find((element) => element.getBoundingClientRect().bottom > scrollEdge);
  const anchorId = anchor?.dataset.entryId;
  const anchorKey = anchor?.dataset.key;
  const anchorTop = anchor?.getBoundingClientRect().top;
  const openDetails = Array.from(
    conversation.querySelectorAll<HTMLDetailsElement>("details[open]"),
  );
  const expanded = new Set(openDetails.map((detail) => detail.dataset.key));
  const standaloneThinking = new Set(
    [...openDetails, focused?.closest(".thinking-run")]
      .filter(
        (detail): detail is HTMLDetailsElement =>
          detail instanceof HTMLDetailsElement &&
          detail.matches(".thinking-run") &&
          !detail.closest(".activity-group"),
      )
      .map((detail) => detail.dataset.key),
  );
  const trackedGroups = new Set([
    ...openDetails.filter((detail) => detail.matches(".activity-group")),
    anchor?.closest<HTMLDetailsElement>(".activity-group"),
    focused?.closest<HTMLDetailsElement>(".activity-group"),
  ]);
  const trackedActivitySteps = new Map<string, HTMLDetailsElement>();
  for (const group of trackedGroups) {
    if (!group) continue;
    for (const step of Array.from(
      group.querySelectorAll<HTMLElement>(":scope > details[data-key]"),
    )) {
      if (step.dataset.key) trackedActivitySteps.set(step.dataset.key, group);
    }
  }
  const desired = document.createDocumentFragment();
  if (selected) {
    if (activeSession()?.historyState === "retired") {
      const retired = node("p", "Distill removed the saved history.", "feedback");
      retired.setAttribute("role", "status");
      desired.append(retired);
    }
    desired.append(
      savedRenderer.render(
        entries,
        contextSources,
        contextSourcesTruncated,
        historyImage,
        state.tools,
      ),
    );
    for (const element of Array.from(
      desired.querySelectorAll<HTMLDetailsElement>("details[data-key]"),
    )) {
      if (expanded.has(element.dataset.key)) element.open = true;
    }
    const liveVisible =
      state.liveRunId !== null &&
      state.history?.coveredTurnId !== state.liveRunId &&
      state.history?.coveredNativeExecutionId !== state.liveRunId;
    if (liveVisible) {
      const article = node("article", "", "message assistant live"),
        body = node("div", "", "message-body");
      article.setAttribute("aria-label", "Pi live response");
      article.dataset.key = `live:${state.liveRunId}`;
      article.append(body);
      const visible = visibleLiveContent(state, entries);
      const order = visible.some((item) => item.order > 0)
        ? visible
        : visible.sort(
            (left, right) =>
              liveOrder.findIndex((item) => item.id === left.id) -
              liveOrder.findIndex((item) => item.id === right.id),
          );
      for (const item of order) {
        if (item.kind === "message") {
          const live = state.messages.find((value) => value.id === item.id);
          if (!live) continue;
          if (live.blocks?.length) {
            for (const block of live.blocks) {
              const rendered = renderLiveMessageBlock(live, block);
              if (!rendered) continue;
              if (rendered instanceof HTMLDetailsElement)
                rendered.open = expanded.has(rendered.dataset.key);
              body.append(rendered);
            }
            continue;
          }
          if (!live.text) continue;
          const text = node("div");
          text.dataset.key = `live-message:${live.id}`;
          renderMarkdown(text, live.text);
          body.append(text);
        } else {
          const tool = state.tools.find((value) => value.id === item.id);
          if (!tool) continue;
          let command: string | null = null;
          let input = tool.input;
          try {
            const parsed: unknown = JSON.parse(input);
            if (
              tool.name === "bash" &&
              parsed &&
              typeof parsed === "object" &&
              "command" in parsed &&
              typeof parsed.command === "string"
            ) {
              command = parsed.command;
              input = "";
            }
          } catch {
            /* incomplete live input */
          }
          const detail = node(
            "details",
            "",
            tool.status === "failed" ? "tool-run error" : "tool-run",
          );
          detail.dataset.key =
            tool.callId && tool.ownerKey
              ? `tool-call:${tool.ownerKey}/${tool.callId}`
              : `live-tool:${tool.id}`;
          const summary = node("summary");
          const status = node("span", "", "tool-status");
          if (tool.status === "running" || tool.status === "failed")
            status.textContent = tool.status === "running" ? "Running" : "Failed";
          else {
            status.append(actionIcon("check"));
            status.setAttribute("aria-label", "Completed");
          }
          const fullCommand = command === null ? null : appendToolCommand(summary, command);
          if (command === null) summary.append(node("code", tool.name));
          if (tool.status === "running")
            detail.dataset.activityAction = summary.firstElementChild?.textContent ?? tool.name;
          summary.append(status);
          detail.append(summary);
          if (fullCommand) detail.append(fullCommand);
          detail.append(
            node("pre", [input, tool.output].filter(Boolean).join("\n\n"), "tool-output"),
          );
          detail.open = expanded.has(detail.dataset.key);
          body.append(detail);
        }
      }
      groupActivity(
        body,
        state.activeTurn !== null || state.session?.nativeExecution?.status === "running",
      );
      if (body.childNodes.length) desired.append(article);
    }
    const native = state.session?.nativeExecution;
    if (native?.error) desired.append(node("p", `${native.status}: ${native.error}`, "feedback"));
    const turn = native ? null : (state.activeTurn ?? state.latestTurn);
    if (turn?.error) desired.append(node("p", `${turn.status}: ${turn.error.message}`, "feedback"));
    const retryMore = historyProblem();
    if (retryMore !== null) {
      const recovery = node("div", "", "history-recovery");
      recovery.setAttribute("role", "status");
      recovery.append(node("span", "Some content couldn’t be loaded."));
      const retry = node("button", "Retry", "text-button history-retry");
      retry.type = "button";
      retry.disabled = historyPending;
      retry.onclick = () => {
        resetHistoryRecovery(retryMore);
        void loadHistory(retryMore);
        renderConversation();
      };
      recovery.append(retry);
      desired.append(recovery);
    }
  }
  // A shared step can move between groups or become its own disclosure.
  let activityAnchorKey: string | undefined;
  let activityFocusKey: string | undefined;
  if (trackedActivitySteps.size || standaloneThinking.size || anchor?.matches(".thinking-run")) {
    for (const step of Array.from(
      desired.querySelectorAll<HTMLDetailsElement>(".thinking-run[data-key], .tool-run[data-key]"),
    )) {
      const key = step.dataset.key;
      if (!key) continue;
      const previous = trackedActivitySteps.get(key);
      const group = step.closest<HTMLDetailsElement>(".activity-group");
      if (group && (previous?.open || standaloneThinking.has(key))) group.open = true;
      if (previous && previous === anchor) activityAnchorKey ??= group?.dataset.key ?? key;
      if (previous?.dataset.key === focusedDisclosureKey && focusedDisclosureKey)
        activityFocusKey ??= group?.dataset.key ?? key;
      if (group && key === anchorKey && !group.open) activityAnchorKey ??= group.dataset.key;
    }
  }
  reconcileChildren(conversation, desired);
  if (focusedDisclosureKey && focused && !focused.isConnected) {
    const disclosures = Array.from(
      conversation.querySelectorAll<HTMLDetailsElement>("details[data-key]"),
    );
    const replacement =
      disclosures.find((element) => element.dataset.key === focusedDisclosureKey) ??
      disclosures.find((element) => element.dataset.key === activityFocusKey);
    replacement?.querySelector<HTMLElement>(":scope > summary")?.focus({ preventScroll: true });
  }
  older.hidden = !nextCursor;
  if (atBottom) scroll.scrollTop = scroll.scrollHeight;
  else {
    const replacement =
      anchorTop === undefined
        ? undefined
        : Array.from(
            conversation.querySelectorAll<HTMLElement>("[data-scroll-anchor], [data-key]"),
          ).find(
            (element) =>
              (anchorKey
                ? element.dataset.key === (activityAnchorKey ?? anchorKey)
                : anchorId && element.dataset.entryId === anchorId) &&
              !element.parentElement?.closest("details:not([open])"),
          );
    scroll.scrollTop =
      replacement && anchorTop !== undefined
        ? scroll.scrollTop + replacement.getBoundingClientRect().top - anchorTop
        : oldTop;
  }
}
function historyProblem(): boolean | null {
  if (historyContentFailed || historyRecovery.latest.failures >= 2) return false;
  return historyRecovery.older.failures >= 2 ? true : null;
}
function resetHistoryRecovery(more?: boolean): void {
  const modes =
    more === undefined ? (["latest", "older"] as const) : ([more ? "older" : "latest"] as const);
  for (const mode of modes) {
    const recovery = historyRecovery[mode];
    window.clearTimeout(recovery.timer);
    recovery.timer = undefined;
    recovery.failures = 0;
    recovery.queued = false;
  }
  if (more !== true) {
    historyCoverageReads = 0;
    historyCoverageRun = null;
    historyContentFailed = false;
  }
}
function uncoveredHistoryRun(): string | null {
  const native = state.session?.nativeExecution;
  if (native)
    return native.status === "running" || state.history?.coveredNativeExecutionId === native.id
      ? null
      : native.id;
  const turn = state.latestTurn;
  if (state.activeTurn || !turn || ["accepted", "dispatching", "running"].includes(turn.status))
    return null;
  return state.history?.coveredTurnId === turn.runId ? null : turn.runId;
}
function scheduleHistoryRecovery(more = false): void {
  const recovery = more ? historyRecovery.older : historyRecovery.latest;
  window.clearTimeout(recovery.timer);
  const epoch = generation;
  recovery.timer = window.setTimeout(() => {
    recovery.timer = undefined;
    if (epoch === generation && authenticated && !suspended) void loadHistory(more);
  }, 1000);
}
async function loadHistory(more = false): Promise<void> {
  const recovery = more ? historyRecovery.older : historyRecovery.latest;
  if (
    !selected ||
    !authenticated ||
    suspended ||
    recovery.failures >= 2 ||
    (!more && historyContentFailed)
  )
    return;
  if (historyPending) {
    recovery.queued = true;
    return;
  }
  const id = selected,
    epoch = generation,
    historyEpoch = historyGeneration,
    request = ++historyRequest,
    cursor = more ? nextCursor : null;
  if (more && !cursor) return;
  window.clearTimeout(recovery.timer);
  recovery.timer = undefined;
  recovery.queued = false;
  historyPending = true;
  older.disabled = true;
  const retryButton = conversation.querySelector<HTMLButtonElement>(".history-retry");
  if (retryButton) retryButton.disabled = true;
  try {
    const result = await api(
      `/api/v1/sessions/${id}/history${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ""}`,
    );
    if (!isHistoryPage(result) || result.sessionId !== id)
      throw new Error("Invalid saved-history response.");
    if (epoch !== generation || historyEpoch !== historyGeneration) return;
    recovery.failures = 0;
    if (!more) historyContentFailed = false;
    if (result.status !== "pending") {
      contextSources = result.contextSources ?? [];
      contextSourcesTruncated = result.contextSourcesTruncated === true;
    }
    if (more) {
      const seen = new Set(entries.map((e) => e.id));
      entries = [...result.entries.filter((e) => !seen.has(e.id)), ...entries];
      nextCursor = result.nextCursor;
    } else {
      if (result.status !== "pending") {
        const merged = mergeHistoryEntries(entries, result.entries);
        if (resetHistoryPagination || merged.length === result.entries.length)
          nextCursor = result.nextCursor;
        resetHistoryPagination = false;
        entries = merged;
      }
      state = reconcileHistory(state, result);
      const uncovered =
        uncoveredHistoryRun() ??
        (result.incompleteTail && result.activeTurnId === null && state.activeTurn === null
          ? "saved-tail"
          : null);
      if (uncovered !== historyCoverageRun) {
        historyCoverageRun = uncovered;
        historyCoverageReads = 0;
      }
      if (uncovered) {
        historyCoverageReads++;
        if (historyCoverageReads < 3) scheduleHistoryRecovery();
        else if (
          state.liveTruncated ||
          result.incompleteTail ||
          state.error?.type === "projection.error"
        ) {
          historyContentFailed = true;
        }
      }
    }
    renderConversation();
  } catch (error) {
    if (epoch !== generation || historyEpoch !== historyGeneration) return;
    if (error instanceof ApiError && error.code === "history_retired") {
      clearRetiredHistory(id);
      renderConversation();
    } else if (error instanceof ApiError && error.code.includes("cursor")) {
      resetHistoryPagination = true;
      historyRecovery.latest.queued = true;
    } else if (error instanceof ApiError && error.status === 401) {
      showError(error);
    } else {
      recovery.failures++;
      if (recovery.failures < 2) scheduleHistoryRecovery(more);
      renderConversation();
    }
  } finally {
    if (request === historyRequest) {
      historyPending = false;
      older.disabled = false;
      const retryButton = conversation.querySelector<HTMLButtonElement>(".history-retry");
      if (retryButton) retryButton.disabled = false;
      if (historyRecovery.latest.queued) {
        historyRecovery.latest.queued = false;
        void loadHistory();
      } else if (historyRecovery.older.queued) {
        historyRecovery.older.queued = false;
        void loadHistory(true);
      }
    }
  }
}
function stopStream(): void {
  controller?.abort();
  controller = null;
  streamConnected = false;
  window.clearTimeout(reconnectTimer);
}
let renderFrame: number | undefined;
function scheduleStreamRender(): void {
  if (renderFrame !== undefined) return;
  renderFrame = requestAnimationFrame(() => {
    renderFrame = undefined;
    navigation();
    renderConversation();
  });
}
async function stream(id: string, epoch: number): Promise<void> {
  if (epoch !== generation || !authenticated || suspended) return;
  const abort = new AbortController();
  controller = abort;
  try {
    const h = headers();
    h.set("Accept", "text/event-stream");
    if (state.cursor) h.set("Last-Event-ID", state.cursor);
    const response = await fetch(`/api/v1/sessions/${id}/events`, {
      headers: h,
      mode: "same-origin",
      credentials: "omit",
      cache: "no-store",
      signal: abort.signal,
    });
    if (epoch !== generation || abort.signal.aborted) return;
    if (!response.ok) throw await responseError(response);
    if (!response.body || !response.headers.get("content-type")?.includes("text/event-stream"))
      throw new Error("Invalid event stream.");
    streamConnected = true;
    streamRecoveryPending = false;
    connection("connected");
    const reader = response.body.getReader(),
      text = new TextDecoder(),
      decoder = new SSEDecoder();
    try {
      for (;;) {
        const part = await reader.read();
        if (part.done) break;
        if (epoch !== generation) return;
        for (const frame of decoder.push(text.decode(part.value, { stream: true }))) {
          if (frame.sessionId !== id) throw new Error("Event stream changed sessions.");
          const previousState = state;
          const previousHistoryState = previousState.session?.historyCheck?.state;
          const previousRun = state.liveRunId;
          // Rendering is batched; preserve the confirmed identity before covered history
          // can clear the live projection in a later frame from the same batch.
          if (frame.type === "message.finished") identifyLiveThinking(frame.payload);
          else if (frame.type === "snapshot" && frame.payload.live.message)
            identifyLiveThinking(frame.payload.live.message);
          state = reduceFrame(state, frame);
          const accepted = state !== previousState;
          const historyRestored =
            accepted &&
            frame.type === "session.updated" &&
            previousHistoryState === "retired" &&
            frame.payload.historyCheck?.state === "readable" &&
            state.session?.historyCheck?.state === "readable";
          if (
            accepted &&
            ((frame.type === "session.updated" &&
              frame.payload.historyCheck?.state === "retired") ||
              (frame.type === "snapshot" &&
                frame.payload.session.historyCheck?.state === "retired"))
          )
            clearRetiredHistory(id);
          if (state.liveRunId !== previousRun) {
            liveOrder = [];
            resetHistoryRecovery(false);
          }
          const liveItem =
            frame.type === "message.started" || frame.type === "message.finished"
              ? { kind: "message" as const, id: frame.payload.id }
              : frame.type === "message.delta"
                ? { kind: "message" as const, id: frame.payload.messageId }
                : frame.type === "tool.started" ||
                    frame.type === "tool.updated" ||
                    frame.type === "tool.finished"
                  ? { kind: "tool" as const, id: frame.payload.id }
                  : null;
          if (
            liveItem &&
            !liveOrder.some((value) => value.kind === liveItem.kind && value.id === liveItem.id)
          )
            liveOrder = [...liveOrder.slice(-127), liveItem];
          if (state.session) {
            const previous = activeSession();
            const previousKey = previous
              ? modelCapabilityKey(previous.provider, previous.model)
              : null;
            const previousTabs = updatedSession(state.session);
            if (!state.session.workspaceOpen) reconcileClosedWorkspace(id, previousTabs);
            const current = activeSession();
            if (
              id === selected &&
              current &&
              modelCapabilityKey(current.provider, current.model) !== previousKey
            )
              probeCurrentModel(id);
          }
          const confirmed = state.activeTurn ?? state.latestTurn;
          if (
            pendingSend &&
            confirmed?.requestId === pendingSend.requestId &&
            confirmed.sessionId === pendingSend.session
          ) {
            drafts.set(pendingSend.session, "");
            attachments.clear(pendingSend.session);
            if (selected === pendingSend.session) {
              input.value = "";
              composer.resize();
            }
            pendingSend = null;
          }
          if (frame.type === "stream.error") throw new Error(frame.payload.message);
          if (
            historyRestored ||
            frame.type === "snapshot" ||
            frame.type === "resync" ||
            (frame.type === "session.updated" &&
              frame.payload.nativeExecution &&
              frame.payload.nativeExecution.status !== "running") ||
            (frame.type === "turn.updated" &&
              !["accepted", "dispatching", "running"].includes(frame.payload.status))
          )
            void loadHistory();
          scheduleStreamRender();
        }
      }
    } finally {
      reader.releaseLock();
    }
    throw new Error("The live connection ended. Reconnecting…");
  } catch (error) {
    if (abort.signal.aborted || epoch !== generation) return;
    streamConnected = false;
    streamRecoveryPending = true;
    connection("reconnecting");
    state = { ...state, cursor: null };
    if (error instanceof ApiError && error.status === 401) {
      showError(error);
      return;
    }
    reconnectTimer = window.setTimeout(() => {
      void stream(id, epoch);
    }, 2000);
  }
}
async function select(id: string | null): Promise<void> {
  if (selected === id) return;
  if (id !== null && !sessions.some((session) => session.id === id && session.workspaceOpen))
    return;
  closeKnowledgeReader(false);
  selectionGeneration++;
  closeArmedSession = null;
  modelDialog.close();
  modelAttempt++;
  if (selected) drafts.set(selected, input.value);
  stopStream();
  generation++;
  selected = id;
  streamRecoveryPending = false;
  renderConnectionStatus();
  resetCapabilities();
  attachments.select(id);
  releaseImages();
  contextSources = [];
  contextSourcesTruncated = false;
  liveOrder = [];
  if (id !== null) savePreference("selected", id);
  state = emptyConversationState(id ?? undefined);
  entries = [];
  nextCursor = null;
  resetHistoryPagination = false;
  resetHistoryRecovery();
  input.value = id === null ? "" : (drafts.get(id) ?? "");
  composer.resize();
  navigation();
  renderConversation();
  scroll.scrollTop = 0;
  if (libraryActive()) void loadLibraryReferences();
  if (id) {
    probeCurrentModel(id);
    void stream(id, generation);
    await loadHistory();
  }
}
function renderConnectionStatus(): void {
  const reconnecting = connectionStatus === "reconnecting" || streamRecoveryPending;
  const connected = connectionStatus === "connected" && !reconnecting;
  const known = connected && clientCapabilityState === "ready";
  const degraded =
    known &&
    (clientCapabilities?.memory.state === "unavailable" ||
      clientCapabilities?.library.state === "unavailable");
  const badge = reconnecting ? "reconnecting" : degraded ? "degraded" : connectionStatus;
  connectionBadge.dataset.state = badge;
  connectionBadge.textContent = {
    connecting: "Connecting…",
    connected: "Connected",
    reconnecting: "Reconnecting…",
    degraded: "Integrations",
  }[badge];

  const labels = { ready: "Ready", unavailable: "Unavailable", disabled: "Not configured" };
  const unknown = !connected ? "—" : clientCapabilityRequestPending ? "Checking…" : "Unknown";
  el("host-mode", HTMLElement).textContent =
    hostMode === "development" ? "Development" : hostMode === "production" ? "Production" : "—";
  el("host-live", HTMLElement).textContent = reconnecting
    ? "Reconnecting…"
    : streamConnected
      ? "Connected"
      : selected === null
        ? "No open conversation"
        : "Connecting…";
  el("host-memory", HTMLElement).textContent =
    known && clientCapabilities ? labels[clientCapabilities.memory.state] : unknown;
  el("host-library", HTMLElement).textContent =
    known && clientCapabilities ? labels[clientCapabilities.library.state] : unknown;
  const retry = connected && (degraded || clientCapabilityState === "failed");
  if (!retry && document.activeElement === hostRetry) el("close-host", HTMLButtonElement).focus();
  hostRetry.hidden = !retry;
  hostRetry.disabled = clientCapabilityRequestPending;
}
function connection(status: ConnectionStatus): void {
  connectionStatus = status;
  renderConnectionStatus();
  if (status === "connected" && !app.hidden && clientCapabilityState !== "ready")
    void reloadClientCapabilities();
}
async function refresh(): Promise<void> {
  const attempt = authAttempt,
    refreshGeneration = ++sessionRefreshGeneration,
    stateGeneration = sessionStateGeneration,
    previousTabs = openTabIds();
  const previous = activeSession();
  const previousKey = previous ? modelCapabilityKey(previous.provider, previous.model) : null;
  const result = await api("/api/v1/sessions");
  if (!Array.isArray(result) || !result.every(isSessionInfo))
    throw new Error("Invalid session list.");
  if (attempt !== authAttempt || !authenticated || refreshGeneration !== sessionRefreshGeneration)
    return;
  connection("connected");
  if (stateGeneration !== sessionStateGeneration) return;
  const currentSessions = new Map(sessions.map((session) => [session.id, session]));
  sessions = result.map((session) => {
    const current = currentSessions.get(session.id);
    return current ? mergeSessionMetadata(current, session) : session;
  });
  sessionStateGeneration++;
  synchronizeTabSlots();
  if (selected && !sessions.some((session) => session.id === selected && session.workspaceOpen)) {
    const closedId = selected;
    if (closeTarget?.id === closedId && closingSession !== closedId && closeDialog.open) {
      closeDialog.close();
      showError(new Error("This session was closed from another browser."));
    }
    await select(neighborAfterClose(closedId, previousTabs));
  }
  const openSessions = workspaceTabs();
  if (!selected && openSessions.length) {
    const preferred = openSessions.find((session) => session.id === localPreferences.selected);
    await select((preferred ?? openSessions[0])?.id ?? null);
  }
  const current = activeSession();
  if (current && modelCapabilityKey(current.provider, current.model) !== previousKey)
    probeCurrentModel(selected);
  navigation();
  const unseen = sessions.filter(
    (s) =>
      s.id !== selected &&
      s.latestTurnId &&
      (turns.get(s.id)?.runId !== s.latestTurnId ||
        ["accepted", "dispatching", "running"].includes(turns.get(s.id)?.status ?? "")),
  );
  await Promise.all(
    unseen.map(async (s) => {
      try {
        const value = await api(`/api/v1/sessions/${s.id}/turns/${s.latestTurnId}`);
        if (!isTurnInfo(value)) throw new Error("Invalid turn metadata.");
        if (
          attempt === authAttempt &&
          authenticated &&
          refreshGeneration === sessionRefreshGeneration &&
          sessions.find((session) => session.id === s.id)?.latestTurnId === value.runId
        )
          turns.set(s.id, value);
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) showError(error);
      }
    }),
  );
  if (attempt === authAttempt && authenticated && refreshGeneration === sessionRefreshGeneration)
    navigation();
}
async function poll(): Promise<void> {
  if (!authenticated || polling || suspended) return;
  polling = true;
  const attempt = authAttempt;
  try {
    const hostStatus = await api("/api/v1/status");
    if (!isHostStatus(hostStatus)) throw new Error("Incompatible Dwell host.");
    if (attempt !== authAttempt || !authenticated) return;
    if (hostInstanceId !== null && hostStatus.instanceId !== hostInstanceId)
      invalidateClientCapabilities();
    hostInstanceId = hostStatus.instanceId;
    hostMode = hostStatus.mode;
    await refresh();
  } catch (error) {
    if (attempt === authAttempt) {
      if (error instanceof ApiError && error.status === 401) showError(error);
      else if (!streamConnected) connection("reconnecting");
    }
  } finally {
    polling = false;
    if (authenticated && !suspended) {
      window.clearTimeout(pollTimer);
      pollTimer = window.setTimeout(() => {
        void poll();
      }, 5000);
    }
  }
}
function disconnect(reason: string): void {
  attachments.dispose();
  resetCapabilities();
  invalidateClientCapabilities();
  hostInstanceId = null;
  hostMode = "";
  clientCapabilities = null;
  streamRecoveryPending = false;
  drawerOpen = false;
  renderSidebar();
  releaseImages();
  imageDialog.close();
  authenticated = false;
  authAttempt++;
  generation++;
  dialog.close();
  modelDialog.close();
  closeDialog.close();
  closeArmedSession = null;
  preparingCloseSession = null;
  closeTarget = null;
  modelAttempt++;
  hostDialog.close();
  stopStream();
  connection("connecting");
  resetHistoryRecovery();
  window.clearTimeout(pollTimer);
  app.hidden = true;
  gate.hidden = false;
  el("gate-message", HTMLElement).textContent = reason;
  updateClientCapabilityView();
  navigation();
}
async function connect(): Promise<void> {
  const attempt = ++authAttempt;
  const button = el("retry-button", HTMLButtonElement);
  button.disabled = true;
  try {
    const value = await api("/api/v1/status");
    if (attempt !== authAttempt) return;
    if (!isHostStatus(value)) throw new Error("Incompatible Dwell host.");
    hostMode = value.mode;
    hostInstanceId = value.instanceId;
    authenticated = true;
    clearNotice();
    await refresh();
    await reloadClientCapabilities();
    if (attempt !== authAttempt || !authenticated) return;
    gate.hidden = true;
    app.hidden = false;
    if (selected) {
      if (sessions.some((session) => session.id === selected)) {
        attachments.select(selected);
        probeCurrentModel(selected);
      }
      stopStream();
      void stream(selected, generation);
    }
    window.clearTimeout(pollTimer);
    pollTimer = window.setTimeout(() => {
      void poll();
    }, 5000);
  } catch (error) {
    if (attempt !== authAttempt) return;
    disconnect(message(error));
  } finally {
    button.disabled = false;
  }
}
async function submit(): Promise<void> {
  const s = activeSession();
  if (!s || sending || changingModel === s.id) return;
  const nativeId = nativeRunning(s);
  if (nativeId) {
    sending = true;
    navigation();
    try {
      const result = await api(`/api/v1/sessions/${s.id}/native-executions/${nativeId}/abort`, {});
      if (!isSessionInfo(result) || result.id !== s.id)
        throw new Error("Invalid cancellation response.");
      updatedSession(result);
    } catch (error) {
      showError(error);
    } finally {
      sending = false;
      navigation();
    }
    return;
  }
  if (s.activeTurnId) {
    sending = true;
    navigation();
    try {
      const value = await api(`/api/v1/sessions/${s.id}/turns/${s.activeTurnId}/abort`, {});
      if (!isTurnInfo(value)) throw new Error("Invalid cancellation response.");
      turns.set(s.id, value);
    } catch (error) {
      showError(error);
    } finally {
      sending = false;
      navigation();
    }
    return;
  }
  if (pendingSend && pendingSend.session !== s.id) {
    showError(new Error("Return to the previous session to retry its unconfirmed message."));
    return;
  }
  const attempt = pendingSend ?? {
    session: s.id,
    requestId: crypto.randomUUID(),
    message: input.value,
    images: attachments.payload(),
  };
  if (
    attempt.images.length > 0 &&
    capabilities.get(modelCapabilityKey(s.provider, s.model) ?? "")?.supportsImages === false
  ) {
    showError(new Error("Choose an image-capable model or remove the attached images."));
    return;
  }
  if (attachments.busy || (!attempt.message.trim() && attempt.images.length === 0)) return;
  const payload = {
    requestId: attempt.requestId,
    message: attempt.message,
    ...(attempt.images.length ? { images: attempt.images } : {}),
  };
  if (
    new TextEncoder().encode(attempt.message).length > 8192 ||
    attempt.message.trimStart().startsWith("/")
  ) {
    showError(new Error("Send plain text under 8 KiB. Slash commands are not supported here."));
    return;
  }
  pendingSend = attempt;
  sending = true;
  navigation();
  clearNotice();
  try {
    const value = await api(`/api/v1/sessions/${s.id}/turns`, payload);
    if (!isTurnInfo(value))
      throw new Error("Invalid turn response; retry this same message to confirm it.");
    turns.set(s.id, value);
    pendingSend = null;
    drafts.set(s.id, "");
    attachments.clear(s.id);
    if (selected === s.id) {
      input.value = "";
      composer.resize();
    }
    await refresh();
    if (selected === s.id) void loadHistory();
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.status >= 400 &&
      error.status < 500 &&
      error.status !== 408
    )
      pendingSend = null;
    showError(
      pendingSend
        ? new Error(
            `${message(error)} The result is unconfirmed. Retry sends the same request safely.`,
          )
        : error,
    );
  } finally {
    sending = false;
    navigation();
  }
}
async function browse(path?: string): Promise<void> {
  if (pendingCreate) return;
  const attempt = ++browseAttempt,
    authentication = authAttempt;
  const container = el("directories", HTMLElement);
  container.replaceChildren(node("p", "Loading directories…"));
  try {
    const value = await api(
      `/api/v1/directories${path ? `?path=${encodeURIComponent(path)}` : ""}`,
    );
    if (!isHostDirectoryListing(value)) throw new Error("Invalid directory list.");
    if (
      attempt !== browseAttempt ||
      authentication !== authAttempt ||
      !dialog.open ||
      pendingCreate
    )
      return;
    directory.value = value.path;
    container.replaceChildren();
    if ("parent" in value && typeof value.parent === "string") {
      const parent = node("button", "", "directory-row");
      labelWithIcon(parent, "Parent directory", "up");
      parent.type = "button";
      parent.onclick = () => {
        if (typeof value.parent === "string") void browse(value.parent);
      };
      container.append(parent);
    }
    if (value.truncated)
      container.append(
        node("p", "Showing the first directories. Enter a full path to reach others.", "footnote"),
      );
    for (const item of value.directories) {
      const child = node("button", "", "directory-row");
      labelWithIcon(child, item.name, "open");
      child.type = "button";
      const target = item.path;
      child.onclick = () => {
        void browse(target);
      };
      container.append(child);
    }
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) showError(error);
    if (attempt === browseAttempt && authentication === authAttempt)
      container.replaceChildren(node("p", message(error), "feedback"));
  }
}
function renderModels(): void {
  const container = el("model-options", HTMLElement);
  const query = modelSearch.value.trim().toLowerCase();
  const session = activeSession();
  container.replaceChildren();
  for (const item of availableModels) {
    if (!`${item.provider} ${item.id}`.toLowerCase().includes(query)) continue;
    const current = item.provider === session?.provider && item.id === session.model;
    const button = node("button", "", `model-option${current ? " selected" : ""}`);
    button.type = "button";
    button.setAttribute("aria-pressed", String(current));
    button.disabled = chooseModel.disabled || modelSession !== selected;
    const text = node("span");
    text.append(node("strong", item.id), node("small", item.provider));
    button.append(text);
    const indicator = node("span", "", current ? "tick" : "option-arrow");
    indicator.append(actionIcon(current ? "check" : "right"));
    button.append(indicator);
    button.onclick = () => {
      void showThinking(item);
    };
    container.append(button);
  }
  if (!container.childElementCount)
    container.append(
      node("p", query ? "No matching models." : "Pi has no available models.", "footnote"),
    );
}
async function showModels(): Promise<void> {
  const session = activeSession();
  if (!session || chooseModel.disabled) return;
  const attempt = ++modelAttempt,
    authentication = authAttempt;
  modelSession = session.id;
  resetCapabilities();
  availableModels = [];
  thinkingChoice = null;
  modelSearch.hidden = false;
  el("back-models", HTMLButtonElement).hidden = true;
  el("model-title", HTMLElement).textContent = "Model";
  modelSearch.value = "";
  el("model-error", HTMLElement).textContent = "";
  el("model-options", HTMLElement).replaceChildren(node("p", "Loading models…", "footnote"));
  modelDialog.showModal();
  el("close-model", HTMLButtonElement).focus();
  try {
    const result = await api(`/api/v1/sessions/${session.id}/models`);
    if (!isSessionModelsResponse(result) || result.sessionId !== session.id)
      throw new Error("Invalid session model list.");
    if (
      attempt !== modelAttempt ||
      authentication !== authAttempt ||
      !modelDialog.open ||
      selected !== session.id
    )
      return;
    availableModels = result.models;
    for (const option of result.models) {
      const key = modelCapabilityKey(option.provider, option.id, session.id);
      if (key)
        capabilities.set(key, {
          provider: option.provider,
          model: option.id,
          supportsImages: option.supportsImages,
          thinkingLevels: option.thinkingLevels,
        });
    }
    navigation();
    renderModels();
  } catch (error) {
    if (attempt !== modelAttempt || authentication !== authAttempt || !modelDialog.open) return;
    if (error instanceof ApiError && error.status === 401) showError(error);
    el("model-options", HTMLElement).replaceChildren();
    el("model-error", HTMLElement).textContent = message(error);
    const key = modelCapabilityKey(session.provider, session.model, session.id);
    if (key) capabilityErrors.add(key);
    navigation();
  }
}
async function showThinking(choice: PiModelOption): Promise<void> {
  const session = activeSession();
  if (!session) return;
  const attempt = ++modelAttempt,
    authentication = authAttempt;
  thinkingChoice = choice;
  modelSearch.hidden = true;
  el("model-title", HTMLElement).textContent = "Thinking level";
  const back = el("back-models", HTMLButtonElement);
  back.hidden = false;
  labelWithIcon(back, choice.id, "left", true);
  const container = el("model-options", HTMLElement);
  container.replaceChildren(node("p", "Checking Pi capabilities…", "footnote"));
  el("model-error", HTMLElement).textContent = "";
  try {
    const result = await requestModelCapabilities(choice);
    if (
      attempt !== modelAttempt ||
      authentication !== authAttempt ||
      !modelDialog.open ||
      selected !== session.id
    )
      return;
    if (result.thinkingLevels.length === 1) {
      const level = result.thinkingLevels[0];
      if (level) await changeModel(choice, level);
      return;
    }
    container.replaceChildren();
    for (const level of result.thinkingLevels) {
      const current =
        session.provider === choice.provider &&
        session.model === choice.id &&
        session.thinkingLevel === level;
      const button = node(
        "button",
        "",
        `model-option thinking-choice${current ? " selected" : ""}`,
      );
      button.type = "button";
      button.dataset.level = level;
      button.setAttribute("aria-pressed", String(current));
      button.append(node("strong", levelNames[level]));
      if (current) {
        const indicator = node("span", "", "tick");
        indicator.append(actionIcon("check"));
        button.append(indicator);
      }
      button.onclick = () => {
        void changeModel(choice, level);
      };
      container.append(button);
    }
    back.focus();
  } catch (error) {
    if (attempt !== modelAttempt || authentication !== authAttempt || !modelDialog.open) return;
    if (error instanceof ApiError && error.status === 401) showError(error);
    container.replaceChildren();
    el("model-error", HTMLElement).textContent = message(error);
  }
}
async function changeModel(choice: PiModelOption, thinkingLevel: ThinkingLevel): Promise<void> {
  const session = activeSession();
  if (!session || modelSession !== session.id || chooseModel.disabled) return;
  if (
    session.provider === choice.provider &&
    session.model === choice.id &&
    session.thinkingLevel === thinkingLevel
  ) {
    modelDialog.close();
    return;
  }
  const authentication = authAttempt;
  changingModel = session.id;
  el("model-error", HTMLElement).textContent = "";
  navigation();
  try {
    const result = await api(`/api/v1/sessions/${session.id}/model`, {
      provider: choice.provider,
      model: choice.id,
      thinkingLevel,
    });
    if (!isSessionInfo(result) || result.id !== session.id)
      throw new Error("Invalid model response. Reopen the picker to check the current model.");
    if (authentication !== authAttempt) return;
    updatedSession(result);
    if (selected === session.id) modelDialog.close();
    await refresh();
  } catch (error) {
    if (authentication !== authAttempt) return;
    if (error instanceof ApiError && error.status === 401) showError(error);
    else if (modelDialog.open && selected === session.id)
      el("model-error", HTMLElement).textContent = message(error);
    else showError(error);
    // Read back authoritative metadata after a response failure; never replay the mutation.
    try {
      await refresh();
    } catch {
      /* normal polling will retry this read */
    }
  } finally {
    changingModel = null;
    navigation();
    if (modelDialog.open && !thinkingChoice) renderModels();
  }
}
function newSession(): void {
  if (drawerOpen) nav(false);
  dialog.showModal();
  if (pendingCreate) return;
  el("create-error", HTMLElement).textContent = "";
  directory.value = activeSession()?.directory ?? "";
  void browse(activeSession()?.directory);
}
async function createSession(): Promise<void> {
  if (createButton.disabled) return;
  const authentication = authAttempt;
  const attempt = pendingCreate ?? {
    requestId: crypto.randomUUID(),
    directory: directory.value,
  };
  pendingCreate = attempt;
  createButton.disabled = true;
  directory.disabled = true;
  try {
    const result = await api("/api/v1/sessions", {
      requestId: attempt.requestId,
      directory: attempt.directory,
    });
    if (!isSessionInfo(result))
      throw new Error("Invalid session response. Retry to confirm the same creation request.");
    if (authentication !== authAttempt) return;
    pendingCreate = null;
    dialog.close();
    await refresh();
    if (authentication !== authAttempt) return;
    await select(result.id);
  } catch (error) {
    if (authentication !== authAttempt) return;
    if (
      error instanceof ApiError &&
      ((error.status >= 400 && error.status < 500) || error.code === "session_start_failed")
    )
      pendingCreate = null;
    if (error instanceof ApiError && error.status === 401) showError(error);
    el("create-error", HTMLElement).textContent =
      `${message(error)}${pendingCreate ? " Retry confirms the same request." : ""}`;
  } finally {
    createButton.disabled = false;
    directory.disabled = !!pendingCreate;
  }
}
chooseModel.onclick = () => {
  void showModels();
};
el("close-model", HTMLButtonElement).onclick = () => modelDialog.close();
modelSearch.oninput = renderModels;
modelDialog.addEventListener("close", () => {
  if (!modelDialog.open) {
    modelAttempt++;
    probeCurrentModel();
  }
});
openNav.onclick = () => nav(true);
closeNav.onclick = () => nav(false);
memoryTab.onclick = () => setSidebarView("memory");
libraryTab.onclick = () => setSidebarView("library");
knowledgeTabs.onkeydown = (event) => {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const tab =
    event.key === "Home" || (event.key !== "End" && sidebarView === "library")
      ? memoryTab
      : libraryTab;
  tab.click();
  tab.focus();
};
el("scrim", HTMLButtonElement).onclick = () => nav(false);
el("new-mobile", HTMLButtonElement).onclick = () => {
  void newSession();
};
el("memory-search-form", HTMLFormElement).onsubmit = (event) => {
  event.preventDefault();
  if (memoryReady()) void memoryPanel.search(memoryQuery.value);
};
memoryQuery.oninput = () => {
  memoryPanel.setQuery(memoryQuery.value);
  loadRecentMemory();
};
memorySearchMore.onclick = () => void memoryPanel.continueSearch();
memoryReadMore.onclick = () => {
  if (memoryReady()) void memoryPanel.continueReading();
};
el("knowledge-back", HTMLButtonElement).onclick = () => closeKnowledgeReader();
el("library-search-form", HTMLFormElement).onsubmit = (event) => {
  event.preventDefault();
  void loadLibraryItems(libraryQuery.value.trim());
};
el("new-session", HTMLButtonElement).onclick = () => {
  void newSession();
};
el("close-new", HTMLButtonElement).onclick = () => dialog.close();
cancelClose.onclick = dismissCloseDialog;
confirmClose.onclick = () => {
  void confirmSessionClose();
};
closeDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  if (closingSession === null) dismissCloseDialog();
});
function resetCloseDialog(): void {
  closeArmedSession = null;
  closeTarget = null;
  confirmClose.disabled = false;
  cancelClose.disabled = false;
  closeError.textContent = "";
  closeError.hidden = true;
  navigation();
  const active = el("status-list", HTMLElement).querySelector<HTMLButtonElement>(
    ".status-tab.active .tab-select",
  );
  (active ?? el("new-mobile", HTMLButtonElement)).focus();
}
function dismissCloseDialog(): void {
  closeDialog.close();
  resetCloseDialog();
}
closeDialog.addEventListener("close", () => {
  // Native close events are queued: do not erase a later reveal or dialog.
  if (!closeDialog.open && closeTarget !== null) resetCloseDialog();
});

directory.oninput = () => {
  browseAttempt++;
  el("directories", HTMLElement).replaceChildren();
};
el("browse", HTMLButtonElement).onclick = () => {
  if (!pendingCreate) void browse(directory.value);
};
el("new-form", HTMLFormElement).onsubmit = (event) => {
  event.preventDefault();
  void createSession();
};
older.onclick = () => {
  void loadHistory(true);
};
el("dismiss-notice", HTMLButtonElement).onclick = clearNotice;
el("retry-button", HTMLButtonElement).onclick = () => {
  void connect();
};
connectionBadge.onclick = () => hostDialog.showModal();
el("close-host", HTMLButtonElement).onclick = () => hostDialog.close();
hostRetry.onclick = () => {
  if (!hostRetry.hidden) void reloadClientCapabilities();
};
form.onsubmit = (event) => {
  event.preventDefault();
  void submit();
};
input.addEventListener("paste", (event) => attachments.paste(event));
el("close-image", HTMLButtonElement).onclick = () => imageDialog.close();
imageDialog.addEventListener("close", () =>
  el("preview-image", HTMLImageElement).removeAttribute("src"),
);
el("back-models", HTMLButtonElement).onclick = () => {
  modelAttempt++;
  thinkingChoice = null;
  modelSearch.hidden = false;
  el("back-models", HTMLButtonElement).hidden = true;
  el("model-title", HTMLElement).textContent = "Model";
  el("model-error", HTMLElement).textContent = "";
  renderModels();
};
input.oninput = () => {
  if (selected) drafts.set(selected, input.value);
  composer.resize();
  navigation();
};
input.onkeydown = (event) => {
  if (
    matchMedia("(pointer:fine)").matches &&
    event.key === "Enter" &&
    !event.shiftKey &&
    !event.isComposing &&
    event.keyCode !== 229
  ) {
    event.preventDefault();
    void submit();
  }
};
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
  if (viewport.matches && drawerOpen) {
    event.preventDefault();
    nav(false);
    closeKnowledgeReader();
    return;
  }
  if (closeKnowledgeReader()) {
    event.preventDefault();
    return;
  }
  if (closeArmedSession !== null) {
    const armedSession = closeArmedSession;
    closeArmedSession = null;
    navigation();
    el("status-list", HTMLElement)
      .querySelector<HTMLButtonElement>(`[data-session-id="${armedSession}"] .tab-select`)
      ?.focus();
  }
});
document.addEventListener("click", (event) => {
  if (
    closeArmedSession !== null &&
    !event.composedPath().includes(el("status-list", HTMLElement)) &&
    !event.composedPath().includes(closeDialog)
  ) {
    closeArmedSession = null;
    navigation();
  }
});
viewport.addEventListener("change", () => {
  const focusInSidebar = rail.contains(document.activeElement);
  drawerOpen = false;
  renderSidebar();
  if (focusInSidebar && !sidebarOpen()) openNav.focus();
  loadRecentMemory();
});
renderSidebar();
window.addEventListener("pagehide", () => {
  suspended = true;
  generation++;
  stopStream();
  window.clearTimeout(pollTimer);
});
function resume(): void {
  suspended = false;
  if (!authenticated) return;
  window.clearTimeout(pollTimer);
  stopStream();
  generation++;
  resetCapabilities();
  modelAttempt++;
  modelDialog.close();
  availableModels = [];
  thinkingChoice = null;
  clientCapabilityState = "unchecked";
  releaseImages();
  streamRecoveryPending = selected !== null;
  connection("reconnecting");
  state = { ...state, cursor: null };
  if (selected) {
    probeCurrentModel(selected);
    void stream(selected, generation);
    void loadHistory();
  }
  void poll();
  composer.resize();
}
window.addEventListener("pageshow", (event) => {
  if (event.persisted) resume();
});
window.addEventListener("online", resume);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") resume();
});
void connect();
