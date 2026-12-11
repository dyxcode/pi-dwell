<a id="library"></a>

# Browse the Current library

English | [简体中文](../../i18n/zh-CN/handbook/implementation/library.md)

[Implementation index](README.md)

<a id="behavior"></a>

## Behavior

Browse and search **Library** in the sidebar. When both integrations are configured, find it next to **Memory**. Selecting an item opens its exact version in the main reading column; the desktop sidebar stays open, and the mobile drawer closes. A discovery candidate shows its discovery date, summary when available, and **Article text has not been saved.** The **Source ↗** link opens the original page. You can read without a selected conversation; **Attach** and **Attached** add or remove a reference for the selected conversation.

An attached reference identifies a library binding, item, and exact version. Current can confirm a candidate reference as well as a saved version. Attaching stores that identity for the selected session and leaves Pi context unchanged; it does not fetch candidate text or add content to the prompt. Current remains the owner of discovery metadata and saved article bodies. When Current is unavailable, the Library panel shows a short status. The host can still display and remove saved references; browsing, exact-version reads, and new attachments require the library to be open.

<a id="ownership"></a>

## Ownership

Current owns discovery candidates, collected text, metadata, and version history. Dwell opens Current through its local versioned library API and presents a bounded read-only view. Dwell's catalog stores stable session references and the association between each library binding and its canonical local root; Current retains article bodies. A candidate's source URL and discovery metadata do not imply that its article body was collected.

A binding is the local identity of a configured library. The catalog keeps the first canonical root associated with that binding, so opening a different store under the same binding is rejected instead of redirecting existing references. A different store needs its own binding. Dwell can run without Current configured, and a configured store that cannot be read leaves the session host usable with library reading unavailable.

<a id="execution"></a>

## Execution

1. Entering the Library view loads the latest Current batch and, when a session is selected, that session's stored references. Search replaces the result list with matching items; either operation can return saved versions or discovery candidates.
2. Selecting a saved version displays its title, author when available, source site, retrieval date, and text. The reader flags known partial sources and shortened text. A candidate shows the discovery date rather than a retrieval date.
3. Attaching asks the open Current library to confirm the exact binding, item, and version before Dwell records the reference. This works for a confirmed candidate without adding article text to Pi context. Repeating the same attachment is an idempotent no-op. Removing a reference deletes only that exact identity.
4. After a reference change or session switch, the Library view reloads the selected session's saved references. Selecting a session tab returns to chat.

<a id="mechanisms"></a>

## Mechanisms

Latest and search each return at most 20 items. Saved content includes excerpts of up to 2,000 Unicode code points, and opening a specific saved version returns up to 20,000 code points. Candidates carry their source and discovery metadata without article text. The saved-content fields that describe retrieval time and source completeness are absent for candidates; display-shortening indicators describe metadata separately.

The exact reference includes all three identities. Reading never substitutes the newest version for a requested older one. If Current later removes that version, the reference remains attached and visible; opening it reports that the version is unavailable, and the user can still remove it. Listing and removal use the Dwell catalog and therefore work while Current is offline. The catalog cannot add a new reference offline because Current must confirm the exact item and version first.

Browsing and reading use independent requests. A new query replaces the previous search; returning to chat or selecting another article invalidates the previous read. Leaving Library invalidates both. Reference responses must also match the current session. Writes are serialized, and the view reloads the saved list after each write.

<a id="technology"></a>

## Technology

The host adapter calls the bundled Reading module while leaving library semantics and storage with that module. Its bounded view distinguishes discovery candidates from saved article bodies. Explicit bindings prevent identity drift when a host's local library path changes. Persisting references rather than article text avoids duplicating Current content or letting session history become another content store.

This division keeps Dwell's conversation usable without Current and keeps reference management available during a library outage. Reading saved content depends on the configured Current store; a candidate reference identifies discovered material without implying its body is available. The user chooses which references belong to a session; saved references and candidate references remain independent of Pi input.

<a id="domain-processing"></a>

## Source preparation and the Pi adapter

The in-repository Reading module contains the Current implementation. Source preparation refreshes feeds, discovers entries, and saves results through the library service. Page extraction and SQLite operations run in separate workers. The library service keeps item versions, recommendation feedback, and cached digests with the source data, not in the Dwell session catalog.

Feed revalidation uses `If-None-Match` and `If-Modified-Since` only for the exact URL that supplied the validators. After a fetch fails, that source waits one minute before trying again. The delay doubles after consecutive failures, capped at one hour. While waiting, Reading skips the HTTP request and reports the error and retry time. If a successful snapshot exists, it remains usable with its original collection timestamp. A successful `200` or `304` clears the backoff. The retry diagnostic is stored with the source preparation's existing v5 issues, so the Host and Pi sessions see the same cooldown.

The Library enables SQLite WAL on write or migration. Read workers open read-only for normal queries and use a single committed snapshot; they do not wait behind the adapter's write queue. Writes use short `BEGIN IMMEDIATE` transactions and a one-second SQLite busy timeout. A clean close may remove `content.sqlite-wal` and `content.sqlite-shm`; SQLite recreates them in the writable Library directory when needed. Keep the sidecars with the live database; do not delete them to roll back. The database remains Current v5, readable and writable by the legacy v5 build.

The Level 1 ranker reads the existing Library ledger without modifying it. The last explicit dislike excludes the saved item, and results shown in the past two days rank behind unshown results of equal relevance. If the pool is too small, the least recently shown items can return. Title and summary matches always outrank source preference. For comparable results, feedback over 90 days adjusts a neutral Bayesian prior (one choice counts as a quarter of a like), publication freshness halves every seven days, and repeated sources lose rank within the slate. Every fifth slot prefers a less-tested source when eligible; a single recommendation uses the ordinary ranking. This calculation needs neither a model nor a new database schema.

Dwell loads the hosted Reading adapter against the same validated root as the Web Library. Hosted `current_reading_find` reads prepared snapshots and applies Level 1 ranking without fetching feeds or rewriting their preparation records. It still records recommendation decisions and can return bounded titles with saved references, never article bodies. Hosted session startup does not prepare sources; standalone Reading retains its own preparation. An explicit hosted `current_source_add` verifies the chosen feed and saves the response as the first snapshot before publishing the new subscription. It neither downloads that feed a second time nor refreshes other sources. The browser reads saved content directly through the Library API without sending article bodies to Pi. The interpreter remains unregistered until Dwell can obtain explicit consent for a transfer.

In a fresh hosted chat, Pi can discover Reading and public Web tools on demand. Their declarations and usage rules stay out of the initial model request; the generic discovery tool remains available. Once loaded, a tool stays declared on that Pi branch, including after reopen. Existing branches keep declarations already saved in their history. Offline reading mode makes only Library search usable, and after recommendation titles enter chat, reading feedback remains available without opening general discovery. Public page reading defaults to 8,000 Unicode code points, with up to 50,000 on explicit request; these limits do not affect the Web Library reader.

When opening an arXiv abstract link, public page reading tries the HTML rendering of the same paper and revision first. If full HTML is unavailable but the abstract is readable, the result identifies it as abstract-only and retains both the requested and final URLs. RSS and Atom keep their original article links; feed preparation does not fetch paper HTML.

The local HTML worker extracts an explicitly marked abstract (up to 2,000 Unicode code points) and an outline of up to 32 headings. Each outline range counts Unicode code points in the full extracted text with an exclusive end; a parent section includes its subsections. The outline can identify sections beyond the initial excerpt. A follow-up can request just one section by its zero-based outline index instead of returning the whole body to chat. The same character limit applies to the chosen section. A follow-up fetches the page again, so its outline can change if the page changes. Extraction uses no model and does not write an outline cache or change the Library schema.

<a id="host-preparation"></a>

## Host feed scheduling

When Current is configured, the Host opens a separate writable library adapter against the same local store. The Web Library projection stays read-only. The Host makes an initial pass at startup and then checks every 15 minutes, even with zero sessions. Each pass reads the current source list and refreshes at most three feeds concurrently. An enabled source is eligible if it has never been attempted or its persisted `source_preparations.attempted_at` is more than 60 minutes old, and any failure backoff has expired. Expired backoff alone does not bypass the freshness check. Skipped sources make no HTTP requests and retain their saved snapshots. The tick itself is not persisted; a restart uses the existing attempt times to decide what is due.

The runner skips ticks while a pass is active. Errors in a pass do not stop the Host or prevent the next tick. Closing the Host cancels the active pass, waits for it to settle, then closes its writable adapter. This job does not open a Pi session, create a turn, or invoke a model. HTTP and browser tests can disable the job or replace its interval and pass with offline fixtures. This is Reading source maintenance, not a user-facing Thread/Run/Schedule system or a Memory scheduler.

<a id="verification"></a>

## Verification

With no Current binding, the host should continue to support ordinary sessions while library browsing reports that no library is available. If a configured library cannot open, the host should remain usable. Latest and search should return no more than 20 results and preserve the distinction between saved items and candidates. Opening a reference should return the exact requested item and version, not whichever version is newest; a candidate should remain metadata-only with no fabricated article text or retrieval time.

After Current removes a version, an existing session reference should remain visible and removable while its content is unavailable. Listing and removing references should work with Current offline, while new attachments should require Current to confirm the exact item and version. Attaching saved content or a candidate should leave Pi context, turn payload, and conversation history unchanged. Reopening the same binding at a different root should be rejected.
