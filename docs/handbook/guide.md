# User guide

English | [简体中文](../i18n/zh-CN/handbook/guide.md)

Pi Dwell gives you a browser conversation view for Pi sessions owned by a
Dwell host. Use the [handbook index](README.md) to choose the next chapter.
For setup, start with [quick start](quick-start.md); for worked workflows,
see [tutorials](tutorials.md); for the supported feature list and limits, see
[reference](reference.md).

It covers browser workflows, session switching, connection loss, and returning
a transcript to Pi.

## Start a conversation

1. Start Dwell on the host using [Quick Start](quick-start.md).
2. Open Dwell on the host or use the approved private HTTPS address.
3. Choose **New session**, then select a directory on the host machine.
4. Dwell opens a Pi session for that directory. The session starts with Pi's
   configured default model and thinking setting.
5. To choose another model, use the model control above the message box.
   Search by provider or model ID, choose a model, then select one of its
   available thinking levels.

Model and thinking choices belong to the session. Dwell shows the options
available in that session's loaded Pi runtime, including models contributed
by its loaded extensions. If a model offers one thinking level, Dwell selects
it directly. You can change the setting while the session is idle; the new
setting is used by the next message and remains with the session when it is
reopened.

## Send a message

Type a message in the composer and choose **Send**. On a keyboard with a fine
pointer, Enter sends and Shift+Enter inserts a newline. On touch layouts, use
the send button so Enter remains available to the on-screen keyboard.

Messages can contain up to 8 KiB of UTF-8 text. A message must contain
non-whitespace text or at least one image. The browser composer does not accept
Pi slash commands; use an interactive Pi client for command workflows.

While a Dwell turn or a native Pi extension execution is active, the composer
action becomes **Stop**. It targets the active run shown by the host. Model
changes and new image intake are unavailable while the session is busy.

## Attach images

Choose **+ Image** or paste an image into the composer. The browser accepts
PNG, JPEG, WebP, and GIF images. A message can contain up to four images with
5 MiB total decoded data, and the selected model must support images. Dwell
checks the image type and content before staging the draft; image-only
messages are allowed.

Images remain drafts until you send the message. You can preview or remove
each attachment. If you switch to a model that does not support images, the
existing draft remains removable; choose an image-capable model to send it.

The browser keeps text and image drafts in memory per session while the page is
open. Switching between sessions preserves those drafts. A full page reload
loses unsent text and image drafts. Resetting the browser connection
clears image drafts; text remains only in the still-open page's memory.
Sending a message clears its draft after the host confirms acceptance.

## Switch and reopen sessions

The top status tabs show open sessions and their status, including sessions
that need attention. Without integrations, the **Conversations** sidebar also
lists closed sessions so you can reopen them.

With Distill and Current configured, the sidebar shows **Memory** and **Library**
tabs. With one integration, it opens that view directly. The conversation and
composer remain beside the sidebar on desktop. The sidebar starts open; Dwell
remembers if you collapse it in this browser. On screens up to 760 px wide, the
sidebar starts closed and opens from one button in the top bar.

- Choose a top status tab to switch between open sessions.
- In **Conversations**, choose a closed session to explicitly reopen it.
- A closed session keeps its saved history. Reloading the browser does not
  reopen it automatically.
- To close the selected runtime, select its status tab to reveal the close
  control, then confirm. If work is active, Dwell asks whether to stop and
  close it.

Closing a runtime preserves the session and its native Pi history. In
**Conversations**, reopen that session to continue later. The browser retains
unsent drafts only for the lifetime of the current page.

### Move a transcript between Dwell and Pi

The tested handoff is sequential. Close the Dwell runtime first, then open the
same native session identity in Pi. Reopen the session in Dwell to see the
transcript Pi saved. Dwell does not launch or select that Pi session for you.
See the [Pi runtime chapter](runtime.md) for the underlying ownership behavior.

## Read conversation history

Dwell displays saved Pi history and the current live response together. When a
response finishes, the saved entry takes over the matching live content so the
same text or tool call does not appear twice. Choose **Load earlier messages**
to fetch older pages.

Assistant text uses Markdown. Tool calls and their results are expandable;
failed tools start open. Thinking content is collapsed by default and can be
expanded. Saved images are loaded from the active transcript as you view them.

The **Context** disclosure shows a bounded preview of project instruction
sources that Pi saved as system context. It may say that content was shortened
or omitted. It is not a complete view of the prompt sent to a model.

<a id="distill-memory"></a>

## Search and read Distill Memory

Open **Memory** to see recently updated records, with a preview and date for
each. Select **More** for older records or clear the search box to return to
recents. Selecting a result opens that revision in the main reading column. The desktop sidebar stays open; the mobile drawer closes. Use **More** in the reader for a long memory. **← Back**, **Esc**, or the current session tab returns you to the same spot in the conversation with your draft and attachments intact. Use another session tab to switch conversations. Search pages
can be empty and still have more results, so continue while the page offers
that option. If the reader is temporarily unavailable, Memory shows a short status inside the panel.

Reading a memory does not add it to the Pi prompt or saved conversation. Use
[Library](#current-library) in the same sidebar for collected external sources
and exact-version references.

<a id="stay-connected"></a>

## Stay connected

The status button at the bottom of the sidebar displays **Connected** or
**Reconnecting…**. If the Host confirms that an integration is unavailable
while connected, it displays **Integrations** instead. Open the button to see
Host mode, live updates, and Memory and Library availability. Use **Retry** there
to check integration status again when available.

The browser reconnects the live stream, refreshes the session list, and quietly
rechecks missing integration status after connectivity returns. The host owns
active Pi work, so losing the browser connection does not cancel a response.
When the page becomes active again, Dwell reconnects and refreshes history.

Closing the tab disconnects only that page; host-owned work continues. To block remote devices, change the private network’s access policy.

## What the browser does not provide

- A Pi terminal or slash-command interface.
- Pi's interactive extension confirmation/dialog UI. The browser can show
  extension messages and observe native extension execution, but dialogs that
  need an interactive Pi client must be handled there.
- Session creation with a custom model in the creation form. Create the
  directory-based session first, then use the model control.
- A way to recover unsent drafts after a full page reload or browser
  closure. Image drafts also clear when browser authentication is lost or forgotten.

For all current features and numeric limits, see the
[feature reference](reference.md). For implementation behavior and test
coverage, see [web client internals](web-client.md),
[shared contracts](contracts.md), and the [handbook index](README.md).


<a id="distill-configuration"></a>

## Configure Distill Memory and source coordination

Dwell includes the Distill storage adapter. No separate build is required. For a new configuration, create `integrations.json` in Dwell's data directory with owner-only `0600` permissions:

```json
{
  "version": 2,
  "distill": {
    "database": "/absolute/path/to/your/distill.sqlite"
  }
}
```

Point `database` at the Distill store that manages these Pi sessions, then restart Dwell. Web Memory, hosted chat's `memory_search` and `memory_read`, and cleanup coordination all use that database. Omitting `distill` disables those features.

If the configured store cannot open for source coordination, the host stops rather than running without that protection. If only the Memory reader fails, the host remains available. Open the [sidebar status button](#stay-connected) to retry the integration check. See [Memory](implementation/memory.md) and [the access lifecycle](implementation/history-retirement.md#behavior).

<a id="current-library"></a>

## Use the Current library

Dwell includes the Current library adapter. In `integrations.json`, `root` is the absolute path to Current's local data directory. `binding` is a stable local label for that root, up to 64 letters, digits, dots, underscores, or hyphens.

```json
{
  "version": 2,
  "current": {
    "root": "/absolute/path/to/current-data",
    "binding": "personal-current"
  }
}
```

Keep the same binding for the same canonical root. Dwell rejects a binding that points at a different root so old links cannot redirect to another library. Omitting `current` leaves the session host available and library routes report `library_unavailable`.


Browse or search **Library** in the sidebar, then select an item to read its exact version in the main column. Candidates show **Article text has not been saved.** and a discovery date. Use **Source ↗** to open the original page. With a session selected, use **Attach** to save the exact item/version reference, including a confirmed candidate. Select **Attached** to remove it. This leaves the Pi prompt unchanged and does not fetch candidate text. Saved references remain available for listing and removal when Current is configured but temporarily unavailable.

Hosted chat uses the same Library for local search, source discovery, and recommendation feedback. Read saved articles in the Web Library. Chat does not interpret saved articles or toggle existing sources.

`current` and `distill` can share one version 2 file. **Existing version 1 files still work without edits:** Dwell preserves the store paths and binding, ignores the legacy `module` paths, and does not rewrite the file. See [Library access](implementation/library.md) and [history cleanup](implementation/history-retirement.md).

When upgrading from the standalone checkouts, remove their `pi-current` and `pi-distill` paths from `packages` in the Pi profile's `settings.json` (usually `~/.pi/agent/settings.json`). Dwell adds the configured adapters itself and refuses to launch a hosted session if those old checkout entries remain. Keep the same Pi profile and leave its other packages, credentials, and resources in place.

<a id="retired-history"></a>

## History deleted by Distill

A matching completed deletion receipt displays **Saved history was deleted by Pi Distill**. Dwell retains the session name, turn metadata and library references, and clears cached history content. Restoring and successfully reading the Pi file makes its history available again. Ordinary file absence displays **Saved history is missing**.
