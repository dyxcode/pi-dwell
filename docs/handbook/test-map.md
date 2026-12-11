# Test and fixture atlas

English | [简体中文](../i18n/zh-CN/handbook/test-map.md)

[Documentation index](README.md) · [Development](development.md)

This inventory covers every file under `tests/`. Scenario names below are extracted from literal `test`, `it`, and `describe` calls; computed names and anonymous helpers are available in the linked file. Follow each link to inspect the scenario's assertions, fixtures and test environment.

## tests/access.test.ts

[Open source](../../tests/access.test.ts)

- [HTTPS authority configuration changes take effect only after restart](../../tests/access.test.ts#L121)
- [host/origin trust is explicit, forwarding headers cannot enable it, and development stays local](../../tests/access.test.ts#L138)
- [invalid or unsafe access configuration fails startup without rewriting it or holding the port](../../tests/access.test.ts#L183)
- [configured HTTPS-origin SSE requires the browser request marker and closes on host shutdown](../../tests/access.test.ts#L236)

## tests/auth.test.ts

[Open source](../../tests/auth.test.ts)

- [the private local CLI credential survives a restart and invalid bearers cannot fall back](../../tests/auth.test.ts#L18)
- [unsafe credentials are rejected without resetting them](../../tests/auth.test.ts#L47)
- [data initialization rejects repository and vault destinations, including aliases](../../tests/auth.test.ts#L60)
- [startup ignores legacy pairing storage without deleting or rewriting it](../../tests/auth.test.ts#L79)

## tests/browser-access.test.ts

[Open source](../../tests/browser-access.test.ts)

- [an unpaired browser can use the local and private proxy lanes without gaining CLI authority](../../tests/browser-access.test.ts#L28)

## tests/catalog.test.ts

[Open source](../../tests/catalog.test.ts)

- [schema-seven migration preserves turns and exact library references](../../tests/catalog.test.ts#L110)
- [catalog configuration and private SQLite storage survive reopening](../../tests/catalog.test.ts#L212)
- [version-one catalogs migrate transactionally while preserving sessions and configuration](../../tests/catalog.test.ts#L247)
- [version-two migration preserves sessions, turns, indexes, and foreign keys](../../tests/catalog.test.ts#L300)
- [version-three migration preserves sessions and turns while adding thinking level](../../tests/catalog.test.ts#L366)
- [version-five migration adds shared names without changing sessions or turns](../../tests/catalog.test.ts#L423)
- [version-two migration rolls back if preserved turns violate the session foreign key](../../tests/catalog.test.ts#L474)
- [version-one schema rejection leaves the original catalog version and tables intact](../../tests/catalog.test.ts#L504)
- [catalog enforces request uniqueness and reopens deterministic list and updates](../../tests/catalog.test.ts#L535)
- [startup marks only creating sessions interrupted and persists the recovery](../../tests/catalog.test.ts#L582)
- [corrupt, unversioned, and future catalog files fail closed without resetting bytes](../../tests/catalog.test.ts#L614)
- [catalog refuses database symlinks, hard links, and unsafe permissions](../../tests/catalog.test.ts#L650)

## tests/cli.test.ts

[Open source](../../tests/cli.test.ts)

- [help is read-only and development data is separate](../../tests/cli.test.ts#L23)
- [removed session commands fail before accessing host state, including help aliases](../../tests/cli.test.ts#L34)
- [CLI status keeps the bearer private and retired commands are rejected](../../tests/cli.test.ts#L61)
- [CLI reports missing credentials and unreachable hosts without writing state](../../tests/cli.test.ts#L76)
- [public CLI rejects multi-instance options and malformed commands](../../tests/cli.test.ts#L100)

## tests/conversation.test.ts

[Open source](../../tests/conversation.test.ts)

- [command presentation previews the first meaningful line and counts physical lines](../../tests/conversation.test.ts#L12)
- [thinking uses a short existing heading without repeating it in the body](../../tests/conversation.test.ts#L40)
- [live and saved thinking share the native message and content-index disclosure key](../../tests/conversation.test.ts#L62)
- [assistant text and tool results stay in one group until the next user message](../../tests/conversation.test.ts#L91)
- [tool results pair by call id across intervening messages and leave orphans visible](../../tests/conversation.test.ts#L116)
- [context and diagnostic blocks do not split a response before the next user](../../tests/conversation.test.ts#L148)

## tests/docs.test.ts

[Open source](../../tests/docs.test.ts)

- [documentation maps source declarations to feature prose without exposing symbols](../../tests/docs.test.ts#L11)
- [accepts a conceptual explanation without the function name](../../tests/docs.test.ts#L50)

## tests/events-http.test.ts

[Open source](../../tests/events-http.test.ts)

- [events routes authenticate and report an unknown session before starting SSE](../../tests/events-http.test.ts#L379)
- [SSE snapshots and events are ordered for two clients; disconnect detaches observation only](../../tests/events-http.test.ts#L395)
- [browsers receive host-owned session name updates over SSE](../../tests/events-http.test.ts#L492)
- [Last-Event-ID is unique, session-scoped, and validated before stream headers](../../tests/events-http.test.ts#L525)
- [a slow SSE reader overflows only its real loopback connection](../../tests/events-http.test.ts#L575)

## tests/events.test.ts

[Open source](../../tests/events.test.ts)

- [connect returns a bounded snapshot and replays only missing ordered events](../../tests/events.test.ts#L112)
- [snapshot and subscriber registration share one synchronous sequence boundary](../../tests/events.test.ts#L166)
- [invalid and foreign cursors are rejected while stale, ahead, and old-epoch cursors resync](../../tests/events.test.ts#L193)
- [a metadata read catches a newer durable view up for existing subscribers](../../tests/events.test.ts#L233)
- [a newly accepted run clears the previous run live projection before dispatch](../../tests/events.test.ts#L259)
- [first snapshots flag bounded session metadata even without a prior limit event](../../tests/events.test.ts#L285)
- [replay batches that exceed the HTTP queue resync from a bounded snapshot](../../tests/events.test.ts#L299)
- [Pi messages and tools become capped Dwell projections without raw record leakage](../../tests/events.test.ts#L343)
- [live assistant content preserves indexed visible thinking and deduplicates seeded prefixes](../../tests/events.test.ts#L470)
- [authoritative cumulative partials preserve a repeated legitimate prefix delta](../../tests/events.test.ts#L619)
- [sequential assistant messages get distinct live identities and clear the prior native key](../../tests/events.test.ts#L679)
- [live content exceeding the supported block count is explicitly truncated](../../tests/events.test.ts#L725)
- [bounded live thinking keeps the SSE event and snapshot limits](../../tests/events.test.ts#L752)
- [observer failures remove only the failing subscriber and never escape the observer](../../tests/events.test.ts#L785)
- [rejected asynchronous listeners are removed without affecting healthy observers](../../tests/events.test.ts#L819)
- [truncation and replay retention stay within explicit serialized byte limits](../../tests/events.test.ts#L848)
- [subscriber and hub limits enforce bounded ownership and evict only idle streams](../../tests/events.test.ts#L930)
- [stream.error is delivered as a bounded projection and close clears subscriptions](../../tests/events.test.ts#L965)
- [native message identities distinguish identical occurrences and retain tool references](../../tests/events.test.ts#L985)
- [native execution starts from active Dwell message counts instead of a stale file baseline](../../tests/events.test.ts#L1026)

## tests/fixtures/cli.ts

[Open source](../../tests/fixtures/cli.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/https-proxy.ts

[Open source](../../tests/fixtures/https-proxy.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/pi-environment.ts

[Open source](../../tests/fixtures/pi-environment.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/pi-event-race.ts

[Open source](../../tests/fixtures/pi-event-race.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/pi-extension.ts

[Open source](../../tests/fixtures/pi-extension.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/pi-fault.ts

[Open source](../../tests/fixtures/pi-fault.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/pi-handled-extension.ts

[Open source](../../tests/fixtures/pi-handled-extension.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/pi-native-state.ts

[Open source](../../tests/fixtures/pi-native-state.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/pi-owner.ts

[Open source](../../tests/fixtures/pi-owner.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/fixtures/turn-owner.ts

[Open source](../../tests/fixtures/turn-owner.ts)

Fixture/helper module; inspect its exported setup or subprocess behavior in the source.

## tests/history-cancellation.test.ts

[Open source](../../tests/history-cancellation.test.ts)

- [aborting an admitted history scan lets it finish and releases its permit](../../tests/history-cancellation.test.ts#L113)
- [a shutdown-cancelled public read uses a free permit but never joins the wait queue](../../tests/history-cancellation.test.ts#L137)
- [post-settlement history overload leaves the same Pi child available without replay](../../tests/history-cancellation.test.ts#L168)
- [aborting a turn cancels its queued baseline scan without replaying the request](../../tests/history-cancellation.test.ts#L228)
- [aborting a turn cancels queued history identity capture while opening a closed session](../../tests/history-cancellation.test.ts#L283)
- [shutdown cancels queued public history reads without waiting for unrelated active scans](../../tests/history-cancellation.test.ts#L340)

## tests/history-context.test.ts

[Open source](../../tests/history-context.test.ts)

- [history reports only project instructions persisted in Pi system context](../../tests/history-context.test.ts#L54)
- [context follows system section replacement, removal, and compaction snapshots](../../tests/history-context.test.ts#L88)
- [routine saved metadata stays out of chat and unknown entries remain diagnostics](../../tests/history-context.test.ts#L142)
- [saved unsupported message roles become diagnostics rather than chat messages](../../tests/history-context.test.ts#L161)
- [Pi-native bash and custom messages keep their native display roles](../../tests/history-context.test.ts#L171)
- [saved tool errors retain an explicit error marker for expandable output](../../tests/history-context.test.ts#L224)
- [saved images are referenced by bounded history and loaded only from the active branch](../../tests/history-context.test.ts#L242)
- [context previews stay within the browser history envelope](../../tests/history-context.test.ts#L316)
- [context marks instruction sources omitted beyond the source count limit](../../tests/history-context.test.ts#L334)
- [context marks sources shortened by the combined preview byte budget](../../tests/history-context.test.ts#L362)
- [escaped context and conversation entries share the browser page budget](../../tests/history-context.test.ts#L391)

## tests/history-http.test.ts

[Open source](../../tests/history-http.test.ts)

- [history reads an empty closed session without reopening Pi](../../tests/history-http.test.ts#L165)
- [history route retains authentication, query, method, body, and exact-path guards](../../tests/history-http.test.ts#L192)
- [history reads support browsers, completed pages, and active-turn metadata without Pi reads](../../tests/history-http.test.ts#L279)
- [history rejects malformed signed cursors through the session error envelope](../../tests/history-http.test.ts#L348)

## tests/history-service.test.ts

[Open source](../../tests/history-service.test.ts)

- [history and native results survive restart without launching Pi](../../tests/history-service.test.ts#L92)
- [closing an idle runtime still releases Pi when its expected history file is missing](../../tests/history-service.test.ts#L117)
- [standalone Pi continues the same native file and Dwell reads external messages without inventing turns](../../tests/history-service.test.ts#L134)
- [malformed JSONL after a valid header is recorded invalid and never starts a replacement session](../../tests/history-service.test.ts#L189)
- [foreign session and cwd headers are recorded invalid](../../tests/history-service.test.ts#L229)
- [a stale history cursor does not downgrade the last verified readable state](../../tests/history-service.test.ts#L247)
- [a newer missing-file check is not overwritten by an older completed read](../../tests/history-service.test.ts#L291)
- [a close check uses a history observation saved while Pi state was loading](../../tests/history-service.test.ts#L363)
- [history plus buffered SSE converges on saved entries across a completion race](../../tests/history-service.test.ts#L404)
- [deleted history remains unavailable even with a live runtime and corruption never overwrites source](../../tests/history-service.test.ts#L438)
- [deep native result content reports a response limit while projected history stays readable](../../tests/history-service.test.ts#L453)
- [a first admitted turn has pending history before dispatch and read admission drains at shutdown](../../tests/history-service.test.ts#L471)
- [active saved tool records take over live output across a multi-step reconnect](../../tests/history-service.test.ts#L518)

## tests/history.test.ts

[Open source](../../tests/history.test.ts)

- [history pages retain their saved revision across appends and paginate without repeats](../../tests/history.test.ts#L37)
- [retiring one session invalidates its saved-history cursor](../../tests/history.test.ts#L66)
- [saved branch projection preserves old text, hides private state and explains context edits](../../tests/history.test.ts#L78)
- [tool references survive projection while images and oversized text remain bounded](../../tests/history.test.ts#L187)
- [history page validation rejects untrusted or inconsistent protocol values](../../tests/history.test.ts#L231)
- [oversized tool metadata is explicitly marked as truncated](../../tests/history.test.ts#L260)
- [deep saved tool input gets a bounded placeholder instead of failing history](../../tests/history.test.ts#L270)

## tests/host.test.ts

[Open source](../../tests/host.test.ts)

- [loopback host serves public health/assets and authenticated status](../../tests/host.test.ts#L17)
- [HTTP 5xx diagnostics omit request credentials and bodies](../../tests/host.test.ts#L49)
- [closing is repeatable and releases the listening port](../../tests/host.test.ts#L72)
- [a losing server cannot initialize state, even with a different data root](../../tests/host.test.ts#L82)
- [status client rejects incompatible HTTP services](../../tests/host.test.ts#L93)
- [Host, Origin, CSRF, media type, and body sizes are enforced](../../tests/host.test.ts#L111)

## tests/images-http.test.ts

[Open source](../../tests/images-http.test.ts)

- [authenticated image turns save images natively and retrieve them by scoped history reference](../../tests/images-http.test.ts#L274)
- [the 8 MiB request body limit is scoped to turn creation](../../tests/images-http.test.ts#L338)

## tests/images.test.ts

[Open source](../../tests/images.test.ts)

- [turn image content validates supported types, signatures and size limits](../../tests/images.test.ts#L100)
- [base64 validation handles the exact 5 MiB image boundary without stack overflow](../../tests/images.test.ts#L120)
- [image lists are bounded by count and total decoded bytes](../../tests/images.test.ts#L133)
- [turn requests accept image-only and text with separately ordered image attachments](../../tests/images.test.ts#L146)
- [Pi RPC receives native image attachments and image-only turns](../../tests/images.test.ts#L168)
- [native Pi RPC and history preserve a valid image record larger than 1 MiB](../../tests/images.test.ts#L210)
- [sessions remain usable after saved image history exceeds Pi's RPC record limit](../../tests/images.test.ts#L239)
- [image turns fail before dispatch when the selected model is text-only](../../tests/images.test.ts#L266)

## tests/native-executions.test.ts

[Open source](../../tests/native-executions.test.ts)

- [a native extension execution during session startup is observed without rejecting Pi](../../tests/native-executions.test.ts#L110)
- [closing after native work releases Pi when its expected history file was removed](../../tests/native-executions.test.ts#L130)
- [extension-handled requests retain asynchronous native follow-ups and permit later turns](../../tests/native-executions.test.ts#L164)
- [startup native execution preserves Pi thinking when the saved Dwell setting differs](../../tests/native-executions.test.ts#L248)
- [native extension model and thinking changes refresh the session catalog after settlement](../../tests/native-executions.test.ts#L315)
- [a pending newer history check does not hide the saved entries from turn settlement](../../tests/native-executions.test.ts#L391)
- [host restart reconciles stale session model metadata from the saved Pi transcript](../../tests/native-executions.test.ts#L468)
- [native extension runs stay outside the turn ledger and reconcile live events with saved history](../../tests/native-executions.test.ts#L549)
- [native execution abort requires its current execution ID and preserves RPC until settlement](../../tests/native-executions.test.ts#L645)

## tests/pi-history-budget.test.ts

[Open source](../../tests/pi-history-budget.test.ts)

- [history scan budget caps concurrency, queues fairly, and releases permits after errors](../../tests/pi-history-budget.test.ts#L67)
- [readSavedHistory permits only two active scans and cancels a queued prefix read](../../tests/pi-history-budget.test.ts#L115)
- [readSavedHistory bounds its global wait queue and maps overload to history_busy](../../tests/pi-history-budget.test.ts#L133)

## tests/pi-history.test.ts

[Open source](../../tests/pi-history.test.ts)

- [reads complete native entries as raw Pi data and keeps the persisted branch leaf](../../tests/pi-history.test.ts#L83)
- [returns an immutable pinned prefix across appends](../../tests/pi-history.test.ts#L120)
- [ignores an unterminated final record but rejects malformed complete records](../../tests/pi-history.test.ts#L148)
- [rejects absent, mismatched, duplicate, or structurally invalid history](../../tests/pi-history.test.ts#L165)
- [detects changed, truncated, and replaced sources for a pinned prefix](../../tests/pi-history.test.ts#L196)
- [caps file, record, and entry counts without reading an oversized sparse tail](../../tests/pi-history.test.ts#L232)
- [allows Pi's ordinary 0644 JSONL mode in a private session directory](../../tests/pi-history.test.ts#L261)
- [rejects symlinks and multiply-linked history files](../../tests/pi-history.test.ts#L272)
- [returns history unavailable for a missing saved file](../../tests/pi-history.test.ts#L286)

## tests/pi-models.test.ts

[Open source](../../tests/pi-models.test.ts)

- [session model projection agrees with installed Pi levels and excludes provider secrets](../../tests/pi-models.test.ts#L22)
- [session registry rejects malformed, duplicate and excessive model metadata](../../tests/pi-models.test.ts#L44)

## tests/runtime-cli.test.ts

[Open source](../../tests/runtime-cli.test.ts)

- [CLI parser validates runtime configuration and preserves foreground defaults](../../tests/runtime-cli.test.ts#L89)
- [runtime configuration CLI uses authenticated HTTP and validates the response](../../tests/runtime-cli.test.ts#L116)
- [runtime configuration CLI reports server errors and rejects malformed responses](../../tests/runtime-cli.test.ts#L146)

## tests/runtime-failure.test.ts

[Open source](../../tests/runtime-failure.test.ts)

- [readiness waits for a response and JSONL preserves fragmented Unicode and response identity](../../tests/runtime-failure.test.ts#L35)
- [an unmatched settlement observation does not fail the Pi RPC connection](../../tests/runtime-failure.test.ts#L45)
- [a known Pi command rejection is typed and leaves the runtime ready](../../tests/runtime-failure.test.ts#L52)
- [startRun keeps events that settle before Pi acknowledges prompt acceptance](../../tests/runtime-failure.test.ts#L69)
- [malformed get_entries data fails the runtime](../../tests/runtime-failure.test.ts#L84)
- [startRun reports transport timeout as uncertain, not a command rejection](../../tests/runtime-failure.test.ts#L102)
- [shutdown escalates for an unresponsive Pi and observes its actual exit](../../tests/runtime-failure.test.ts#L116)
- [unexpected Pi exit logs only process metadata, not stderr or prompt content](../../tests/runtime-failure.test.ts#L124)
- [private stderr diagnostics are bounded and excluded from ordinary errors](../../tests/runtime-failure.test.ts#L137)
- [missing executable and directory errors do not launch a runtime](../../tests/runtime-failure.test.ts#L150)
- [a recovered provider attempt is completed only after final settlement](../../tests/runtime-failure.test.ts#L159)
- [oversized prompts reject before dispatch and leave the session usable](../../tests/runtime-failure.test.ts#L165)
- [pending RPC requests are bounded without disrupting admitted queries](../../tests/runtime-failure.test.ts#L173)

## tests/runtime.test.ts

[Open source](../../tests/runtime.test.ts)

- [native Pi resource loading discovers trusted global and project resources and refreshes on reopen](../../tests/runtime.test.ts#L126)
- [native Pi project trust excludes project resources when the global default is never](../../tests/runtime.test.ts#L239)
- [native context loading includes global and ancestors across a Git root once, in order](../../tests/runtime.test.ts#L279)
- [native context loading deduplicates the agent directory when it is also an ancestor](../../tests/runtime.test.ts#L334)
- [sessions without context files retain Pi's default prompt and complete turns](../../tests/runtime.test.ts#L351)
- [native context remains additive to global SYSTEM and APPEND_SYSTEM customization](../../tests/runtime.test.ts#L360)
- [native defaults and model changes work without changing global Pi settings](../../tests/runtime.test.ts#L378)
- [Pi thinking capabilities are model-specific, clamped, and restored from the session transcript](../../tests/runtime.test.ts#L396)
- [reopening a saved Pi transcript keeps its native model and thinking despite stale launch selections](../../tests/runtime.test.ts#L422)
- [real Pi performs a tool turn, saves history, and reopens the same session](../../tests/runtime.test.ts#L439)
- [startRun exposes prompt acceptance separately from settled outcome](../../tests/runtime.test.ts#L480)
- [extension-handled no-op and custom input stay truthful without a model turn](../../tests/runtime.test.ts#L502)
- [a handled input that starts native work before acknowledgement transfers run ownership](../../tests/runtime.test.ts#L526)
- [a native follow-up before prompt acknowledgement keeps native run ownership](../../tests/runtime.test.ts#L548)
- [an extension can start a new idle execution without losing Pi runtime health](../../tests/runtime.test.ts#L585)
- [a native extension execution reports normal completion](../../tests/runtime.test.ts#L613)
- [a native extension provider failure is observed without failing RPC transport](../../tests/runtime.test.ts#L630)
- [stopping Pi reports a native execution as interrupted](../../tests/runtime.test.ts#L654)
- [real Pi observers detach without stopping work, busy runs reject, and abort settles](../../tests/runtime.test.ts#L672)
- [runtime state subscribers receive initial state and child lifecycle transitions](../../tests/runtime.test.ts#L699)
- [runtime state subscribers observe an unexpected real Pi child exit](../../tests/runtime.test.ts#L721)
- [passive Pi observers do not keep dialogs open without an interactive observer](../../tests/runtime.test.ts#L736)
- [real Pi stream fixture waits for a release barrier and aborts while waiting](../../tests/runtime.test.ts#L819)
- [real Pi burst fixture streams large tool updates with a bounded final message](../../tests/runtime.test.ts#L868)
- [real Pi reports provider failures rather than successful settlement](../../tests/runtime.test.ts#L898)
- [real Pi extension commands handle confirmation, cancellation, timeout and notification](../../tests/runtime.test.ts#L906)
- [real Pi RPC defers Reading and Web until tool_search loads each capability](../../tests/runtime.test.ts#L943)
- [real Pi closes after its owner disappears and receives stdin EOF](../../tests/runtime.test.ts#L1132)

## tests/service-boot.test.ts

[Open source](../../tests/service-boot.test.ts)

- [Linux user unit leaves ordering to the user manager and retains default.target installation](../../tests/service-boot.test.ts#L167)
- [first install refuses a loaded systemd unit from a different registration path](../../tests/service-boot.test.ts#L177)
- [first install rechecks systemd when an identical registration wins the create race](../../tests/service-boot.test.ts#L202)
- [install atomically upgrades only the exact previous unit and keeps an enabled running service untouched](../../tests/service-boot.test.ts#L239)
- [install repairs the exact quoted-directory unit rejected by systemd without starting it](../../tests/service-boot.test.ts#L290)
- [systemd accepts the generated unit with special characters in its working directory](../../tests/service-boot.test.ts#L319)
- [install refuses a symlinked Linux unit without changing its target](../../tests/service-boot.test.ts#L341)
- [known legacy units can be inspected and stopped, but restart requires upgrade before stopping](../../tests/service-boot.test.ts#L362)
- [install refuses a previous-version unit whose executable or entry path differs](../../tests/service-boot.test.ts#L399)
- [status reports live runtime, persistent autostart, and user lingering read-only](../../tests/service-boot.test.ts#L413)
- [status distinguishes disabled and runtime-only autostart and reports disabled lingering](../../tests/service-boot.test.ts#L473)
- [an upgraded unit survives reload failure and install can retry without restarting work](../../tests/service-boot.test.ts#L506)
- [status reports unknown autostart and lingering when either state query fails](../../tests/service-boot.test.ts#L536)
- [install reports the actual existing enabled state rather than claiming startup is disabled](../../tests/service-boot.test.ts#L557)
- [status and install refuse a loaded manager unit whose FragmentPath points elsewhere](../../tests/service-boot.test.ts#L575)
- [uninstall stops and waits, disables autostart, removes only its unit, then reloads without touching lingering](../../tests/service-boot.test.ts#L597)
- [uninstall disable failure preserves the unit and user data and reports partial completion](../../tests/service-boot.test.ts#L671)

## tests/service.test.ts

[Open source](../../tests/service.test.ts)

- [macOS install writes a private, non-login-autoload LaunchAgent with a fixed production command](../../tests/service.test.ts#L69)
- [Linux install writes a private systemd user unit without enabling login startup](../../tests/service.test.ts#L103)
- [systemd serialization preserves literal path characters without shell or specifier expansion](../../tests/service.test.ts#L149)
- [service installation rejects repository and vault destinations before writing registrations](../../tests/service.test.ts#L176)
- [install is idempotent for its own registration and refuses to overwrite unrelated content](../../tests/service.test.ts#L185)
- [service registration reads reject hard links and oversized files](../../tests/service.test.ts#L210)
- [service status reports a failed systemd unit distinctly from a stopped unit](../../tests/service.test.ts#L232)
- [service status reports a systemd activation transition](../../tests/service.test.ts#L245)
- [FIFO registration is rejected promptly instead of blocking the CLI](../../tests/service.test.ts#L263)
- [start waits for production host readiness and matches the service manager PID](../../tests/service.test.ts#L297)
- [start rejects a running listener whose host identity does not match the service PID](../../tests/service.test.ts#L334)
- [start reports manager cleanup failure after readiness times out](../../tests/service.test.ts#L368)
- [macOS start bootstraps and stop unloads only the matching LaunchAgent](../../tests/service.test.ts#L399)
- [stop refuses a conflicting launchd label with a different registration](../../tests/service.test.ts#L442)
- [stop unloads an installed LaunchAgent even when its process is already idle](../../tests/service.test.ts#L473)
- [launchd waiting state is reported without claiming the host is stopped](../../tests/service.test.ts#L506)
- [stop and uninstall target only the registered service manager unit](../../tests/service.test.ts#L534)
- [registration paths and executable arguments reject newline injection](../../tests/service.test.ts#L569)

## tests/session-discovery.test.ts

[Open source](../../tests/session-discovery.test.ts)

- [directory listing defaults to HOME and returns visible canonical directories](../../tests/session-discovery.test.ts#L29)
- [directory listing rejects relative, missing, and non-directory paths](../../tests/session-discovery.test.ts#L57)
- [Pi model discovery validates version and runs an offline isolated CLI](../../tests/session-discovery.test.ts#L68)
- [model capability discovery uses Pi RPC in a private offline session](../../tests/session-discovery.test.ts#L185)
- [Pi discovery recognizes an empty model list and sanitizes process failures](../../tests/session-discovery.test.ts#L276)
- [Pi 1.7.0 lists a synthetic configured model without provider access](../../tests/session-discovery.test.ts#L314)
- [session discovery coalesces model scans and drains one before shutdown](../../tests/session-discovery.test.ts#L386)

## tests/session-events.test.ts

[Open source](../../tests/session-events.test.ts)

- [session subscriptions snapshot without starting Pi and runtime closes are published](../../tests/session-events.test.ts#L52)
- [a late subscriber sees the partial message then final state without duplicate text](../../tests/session-events.test.ts#L79)
- [failed observers do not fail execution and tool events remain Dwell projections](../../tests/session-events.test.ts#L131)
- [ledger failure emits a stream fault and never a durable completed event](../../tests/session-events.test.ts#L159)
- [an idle Pi process loss is observable without submitting another turn](../../tests/session-events.test.ts#L219)
- [a restarted host resynchronizes an old cursor without opening a runtime](../../tests/session-events.test.ts#L238)

## tests/session-models.test.ts

[Open source](../../tests/session-models.test.ts)

- [session model discovery uses loaded extensions without switching models or reopening closed sessions](../../tests/session-models.test.ts#L12)

## tests/sessions-http.test.ts

[Open source](../../tests/sessions-http.test.ts)

- [session routes require authentication and validate configuration/body boundaries](../../tests/sessions-http.test.ts#L51)
- [slow authenticated configuration outlives the ordinary five-second socket timeout](../../tests/sessions-http.test.ts#L71)
- [browsers can read sessions but cannot configure executables or bypass mutation guards](../../tests/sessions-http.test.ts#L97)
- [browsers share session names, detect stale revisions and retain them across restart](../../tests/sessions-http.test.ts#L148)
- [HTTP create/list/open/close/context preserve one session across host restart](../../tests/sessions-http.test.ts#L260)
- [HTTP creation can use the configured Pi default and idle model changes are durable](../../tests/sessions-http.test.ts#L294)
- [disconnecting an admitted creation request does not cancel or duplicate it](../../tests/sessions-http.test.ts#L343)

## tests/sessions.test.ts

[Open source](../../tests/sessions.test.ts)

- [sessions start without Pi configuration and create/reopen empty identities durably](../../tests/sessions.test.ts#L56)
- [hosted Pi preserves the configured environment instead of forcing offline mode](../../tests/sessions.test.ts#L77)
- [a model and thinking-level selection is one idle session mutation and survives reopen](../../tests/sessions.test.ts#L105)
- [host restart reloads changed native instructions while preserving session history](../../tests/sessions.test.ts#L125)
- [directory-only sessions use Pi defaults and persist native idle model changes](../../tests/sessions.test.ts#L166)
- [model changes are rejected while a session turn is active](../../tests/sessions.test.ts#L214)
- [a failed native model-change append closes the uncertain runtime and can reopen safely](../../tests/sessions.test.ts#L240)
- [create retries and concurrent opens share one persisted session and runtime](../../tests/sessions.test.ts#L285)
- [known populated history reopens through Pi and missing history never becomes an empty replacement](../../tests/sessions.test.ts#L312)
- [invalid directories and failed Pi startup do not become successful sessions](../../tests/sessions.test.ts#L353)
- [shutdown closes every runtime and rejects later work](../../tests/sessions.test.ts#L368)
- [a locked catalog prevents session dispatch before durable admission](../../tests/sessions.test.ts#L380)
- [a corrupt history header is rejected before Pi can replace it](../../tests/sessions.test.ts#L395)
- [semantic catalog corruption fails startup before any runtime is created](../../tests/sessions.test.ts#L410)

## tests/turn-catalog.test.ts

[Open source](../../tests/turn-catalog.test.ts)

- [turn validators enforce exact request shape, UUIDs, slash-command scope, and byte bounds](../../tests/turn-catalog.test.ts#L70)
- [turn catalog deduplicates per session, reserves one active turn, and orders by admission if the clock regresses](../../tests/turn-catalog.test.ts#L96)
- [dispatch marking atomically persists history expectation and turn state, and rolls back together](../../tests/turn-catalog.test.ts#L168)
- [turn terminal updates release the active slot; startup interruption records an unknown outcome](../../tests/turn-catalog.test.ts#L196)
- [turn writes enforce session foreign keys and reopen validates semantic identifiers](../../tests/turn-catalog.test.ts#L247)

## tests/turn-recovery.test.ts

[Open source](../../tests/turn-recovery.test.ts)

- [a final ledger write failure blocks new execution until restart without losing Pi history](../../tests/turn-recovery.test.ts#L116)
- [failed cancellation persistence stops the runtime and blocks new work](../../tests/turn-recovery.test.ts#L199)

## tests/turns-http.test.ts

[Open source](../../tests/turns-http.test.ts)

- [turn routes retain authentication, request limits, and exact path matching](../../tests/turns-http.test.ts#L95)
- [HTTP turn admission is idempotent, session-scoped, and exposes finalized entries](../../tests/turns-http.test.ts#L148)
- [browsers must present the request marker and mutation origin for turn submission and abort](../../tests/turns-http.test.ts#L210)
- [an admitted turn survives client disconnect, blocks competing work, and can be aborted](../../tests/turns-http.test.ts#L301)

## tests/turns.test.ts

[Open source](../../tests/turns.test.ts)

- [turn admission deduplicates before busy and saved results survive host restart](../../tests/turns.test.ts#L57)
- [slow turns do not block other sessions and abort is scoped to its run](../../tests/turns.test.ts#L93)
- [accepted work can be cancelled before dispatch and provider failures remain explicit](../../tests/turns.test.ts#L132)
- [database admission failure never sends a prompt and removed history is unavailable](../../tests/turns.test.ts#L169)
- [shutdown bounds active work and restarting never replays it](../../tests/turns.test.ts#L211)
- [cancel during dispatch preparation preserves an empty session; completion can win an abort race](../../tests/turns.test.ts#L230)
- [extension-handled input completes without model work and leaves an empty session reopenable](../../tests/turns.test.ts#L293)
- [extension-handled custom messages are saved without a fabricated assistant](../../tests/turns.test.ts#L341)

## tests/web-client.test.ts

[Open source](../../tests/web-client.test.ts)

- [the real conversation shell exposes connection status, history, stop, and directory creation](../../tests/web-client.test.ts#L5)
- [browser modules are public but directory and model discovery require browser admission or CLI credentials](../../tests/web-client.test.ts#L27)

## tests/web-events.test.ts

[Open source](../../tests/web-events.test.ts)

- [SSEDecoder accepts fragmented CRLF frames and ignores heartbeat blocks](../../tests/web-events.test.ts#L207)
- [SSEDecoder permits multiline data fields but validates the JSON protocol frame](../../tests/web-events.test.ts#L219)
- [SSEDecoder counts fragmented Unicode as UTF-8 bytes](../../tests/web-events.test.ts#L228)
- [SSEDecoder reports malformed JSON, invalid frames, and mismatched event metadata](../../tests/web-events.test.ts#L241)
- [stream frame guards validate block text spans and thinking-only deltas](../../tests/web-events.test.ts#L261)
- [SSEDecoder bounds an unfinished frame](../../tests/web-events.test.ts#L326)
- [reduceFrame accumulates multiple assistant messages and updates tool output](../../tests/web-events.test.ts#L332)
- [reduceFrame retains ordered text spans and thinking deltas through snapshot resync](../../tests/web-events.test.ts#L408)
- [reduceFrame leaves previous state and frame payloads untouched](../../tests/web-events.test.ts#L498)
- [reduceFrame ignores duplicate and older cursors, and marks sequence gaps incomplete](../../tests/web-events.test.ts#L513)
- [resync preserves live state and a same-run snapshot merges its bounded projection](../../tests/web-events.test.ts#L549)
- [reconcileHistory clears only the matching covered terminal live run](../../tests/web-events.test.ts#L650)
- [mergeHistoryEntries keeps a loaded older prefix without duplicating overlap](../../tests/web-events.test.ts#L708)
- [mergeHistoryEntries drops the old fork suffix and retains its shared parent](../../tests/web-events.test.ts#L729)
- [mergeHistoryEntries replaces unrelated branches and clears on an empty latest page](../../tests/web-events.test.ts#L746)
- [new runs reset live items and a fresh session state accepts its snapshot](../../tests/web-events.test.ts#L757)
- [resync rejects stale cursors but accepts a lower sequence from a new epoch](../../tests/web-events.test.ts#L845)
- [live message and tool accumulation stay within client item and byte limits](../../tests/web-events.test.ts#L913)
- [reduceFrame ignores frames from another session and handles epoch replacement snapshots](../../tests/web-events.test.ts#L976)
- [session events and replacement snapshots preserve the newest shared name revision](../../tests/web-events.test.ts#L999)
- [a retired session event clears saved history and live transcript projections](../../tests/web-events.test.ts#L1049)
- [saved native identities take over live content while repeated text stays distinct](../../tests/web-events.test.ts#L1101)
- [native execution observation is separate from Dwell turns and waits for saved coverage](../../tests/web-events.test.ts#L1152)

## tests/web.test.ts

[Open source](../../tests/web.test.ts)

- [the conversation page loads only same-origin external code and styles](../../tests/web.test.ts#L6)
- [native browser compilation exposes a fixed set of credential-safe modules](../../tests/web.test.ts#L15)
- [creation asks only for a directory and model selection sits above the composer](../../tests/web.test.ts#L41)
- [the Web client has no conversation name editor](../../tests/web.test.ts#L53)
- [the sidebars use one heading and avoid duplicate search instructions](../../tests/web.test.ts#L66)

## tests/integrations.test.ts

[Read tests](../../tests/integrations.test.ts)

- optional integrations normalize legacy and store-only configuration

## tests/integrations-host.test.ts

[Read tests](../../tests/integrations-host.test.ts)

- host loads configured Distill and closes children before its adapter
- a corrupt configured Distill store fails host startup explicitly

## tests/distill-adapter.test.ts

[Read tests](../../tests/distill-adapter.test.ts)

- the bundled Distill API coordinates Dwell reads and durable child use

## tests/distill-sessions.test.ts

[Read tests](../../tests/distill-sessions.test.ts)

- configured Distill use follows fresh Pi startup, close and reopen

## tests/runtime-spawn.test.ts

[Read tests](../../tests/runtime-spawn.test.ts)

- onSpawn receives the live Pi PID and its close promise resolves after stop
- an onSpawn failure rejects startup after stopping and closing the child

## tests/session-source-access.test.ts

[Open source](../../tests/session-source-access.test.ts)

- [source reads hold only a short gate and release it on success and error](../../tests/session-source-access.test.ts#L13)
- [fresh session use is reserved before spawn and released only after child close](../../tests/session-source-access.test.ts#L57)
- [only a known unspawned opening is abandoned automatically](../../tests/session-source-access.test.ts#L97)
- [a refused child release remains available for shutdown retry](../../tests/session-source-access.test.ts#L120)
- [drain attempts pending host-use releases after a SQLite read-release failure](../../tests/session-source-access.test.ts#L168)

## tests/current-library.test.ts

[Open source](../../tests/current-library.test.ts)

- [Current stays optional when no binding is configured](../../tests/current-library.test.ts#L21)
- [library references accept the configured binding shape](../../tests/current-library.test.ts#L25)
- [Current reads exact saved versions and reports removed items](../../tests/current-library.test.ts#L38)
- [Current API v2 preserves candidate discovery without inventing article content](../../tests/current-library.test.ts#L198)

## tests/library-http.test.ts

[Open source](../../tests/library-http.test.ts)

- [authenticated library routes search and read an exact saved Current version](../../tests/library-http.test.ts#L17)
- [authenticated library routes report when the optional library is absent](../../tests/library-http.test.ts#L154)
- [an unavailable configured Current store leaves Dwell running](../../tests/library-http.test.ts#L180)
- [malformed integration configuration prevents host startup](../../tests/library-http.test.ts#L206)
- [a Current close failure still closes the host listener](../../tests/library-http.test.ts#L222)
- [Web Library reads a committed v5 snapshot while a feed writer holds a transaction](../../tests/library-http.test.ts#L262)

## tests/library-references.test.ts

[Open source](../../tests/library-references.test.ts)

- [library references persist exact versions without changing turns or Pi context](../../tests/library-references.test.ts#L35)
- [catalog schema v6 migrates to v8 and keeps names, turns, and usable references](../../tests/library-references.test.ts#L228)

## tests/library-web.test.ts

[Open source](../../tests/library-web.test.ts)

- [the browser exposes Library in the Knowledge rail, not a separate modal](../../tests/library-web.test.ts#L6)
- [the browser reads exact library references and keeps attach actions out of turn submission](../../tests/library-web.test.ts#L23)
- [library reference mutations stay serialized and reload saved state after writes](../../tests/library-web.test.ts#L42)

## tests/memory-http.test.ts

[Open source](../../tests/memory-http.test.ts)

- [authenticated memory routes page search and revision-pinned reads](../../tests/memory-http.test.ts#L11)
- [memory routes use browser authentication and validate request and reader results](../../tests/memory-http.test.ts#L116)
- [reader opening failures are nonfatal and capabilities retain configured state](../../tests/memory-http.test.ts#L206)
- [the actual Distill reader preserves partial search pages, NUL text, revisions, and errors](../../tests/memory-http.test.ts#L239)

## scripts/check-web.ts

- [Single status control, quiet HTTP and stream recovery, panel-local state, and manual Retry](../../scripts/check-web.ts#L2534)

## tests/memory-web.test.ts

[Open source](../../tests/memory-web.test.ts)

- [the browser exposes a real Memory search and reader surface](../../tests/memory-web.test.ts#L13)
- [the navigation footer has one status button and Retry belongs to the Host dialog](../../tests/memory-web.test.ts#L42)
- [Memory uses the authenticated client API and ships its controller module](../../tests/memory-web.test.ts#L57)
- [an empty query pages recent memories and does not reuse a search cursor](../../tests/memory-web.test.ts#L65)
- [Memory search scans continue across empty batches and reads append bounded pages](../../tests/memory-web.test.ts#L92)
- [a newer query and disconnect fence delayed search and read responses](../../tests/memory-web.test.ts#L136)
- [a changed memory revision reports that the user should search again](../../tests/memory-web.test.ts#L193)
- [invalid search cursors stop offering continuation](../../tests/memory-web.test.ts#L209)
- [changed reading cursors clear partial text and stop offering continuation](../../tests/memory-web.test.ts#L223)
- [invalid reading cursors clear partial text and stop offering continuation](../../tests/memory-web.test.ts#L242)
- [temporary memory failures keep cursors and already read text for retry](../../tests/memory-web.test.ts#L266)

## tests/storage-composition.test.ts

[Open source](../../tests/storage-composition.test.ts)

Four configurations: standalone, Distill only, Current only, and both. Covers native turns, history, shared names, restart, exact-version references, unchanged Pi context, and source-read/child reservation release.

## tests/memory/integration/consolidation-store.test.mjs

[Open source](../../tests/memory/integration/consolidation-store.test.mjs)

- [an empty database initializes directly to the production v16 schema](../../tests/memory/integration/consolidation-store.test.mjs#L67)
- [failed v16 initialization rolls back both the schema and the version](../../tests/memory/integration/consolidation-store.test.mjs#L86)
- [opening a populated v16 database leaves it unchanged and permits subsequent writes](../../tests/memory/integration/consolidation-store.test.mjs#L103)
- [every older nonempty database and every future version is rejected without writes](../../tests/memory/integration/consolidation-store.test.mjs#L122)
- [a v16 database with an unrecognized object is rejected and preserved](../../tests/memory/integration/consolidation-store.test.mjs#L689)
- [v16 source registry backfill resumes in bounded passes across reopen and preserves current work](../../tests/memory/integration/source-backfill.test.mjs#L53)
- [v16 schedule backfill resumes after reopen and exposes work beyond its conversion budget](../../tests/memory/integration/distill-scheduling.test.mjs#L447)

## tests/memory/integration/memory-rpc-tools.test.mjs

[Open source](../../tests/memory/integration/memory-rpc-tools.test.mjs)

- Loads the hosted Memory adapter through Pi and verifies exact JSON text, structured details, and revision conflicts without custom renderers.

## tests/reading/library/store.test.mjs

[Open source](../../tests/reading/library/store.test.mjs)

- [ranking signals are a read-only view of v5 history, with one vote per item](../../tests/reading/library/store.test.mjs#L66)
- [a shared adapter serves reads while its writers are queued on a SQLite lock](../../tests/reading/library/store.test.mjs#L663)

## tests/reading-background.test.ts

[Open source](../../tests/reading-background.test.ts)

- [the configured Host prepares Reading with zero sessions and keeps fresh sources local on later ticks](../../tests/reading-background.test.ts#L135)
- [a failed background tick leaves the Host alive; later ticks do not overlap and close aborts the feed](../../tests/reading-background.test.ts#L155)
- [two hosted Pi sessions consume the shared prepared snapshot without fetching](../../tests/reading-background.test.ts#L202)

## tests/reading/sources/prepare.test.mjs

[Open source](../../tests/reading/sources/prepare.test.mjs)

- [failed refresh keeps the last successful snapshot](../../tests/reading/sources/prepare.test.mjs#L131)
- [failure cooldown doubles to a one-hour cap without holding back a healthy source](../../tests/reading/sources/prepare.test.mjs#L235)
- [due preparation refreshes enabled missing or stale sources and reuses fresh snapshots](../../tests/reading/sources/prepare.test.mjs#L283)
- [due preparation honors cooldown independently of TTL and offline reads do not touch the database state](../../tests/reading/sources/prepare.test.mjs#L319)
- [due preparation cancels a live group without recording failure or starting the next group](../../tests/reading/sources/prepare.test.mjs#L382)

## tests/reading/web/arxiv.test.mjs

[Open source](../../tests/reading/web/arxiv.test.mjs)

- [Version-matched HTML and URL provenance](../../tests/reading/web/arxiv.test.mjs#L12)
- [Unavailable HTML yields an explicitly partial abstract](../../tests/reading/web/arxiv.test.mjs#L36)
- [arXiv RSS and Atom links resolve to HTML only when opened](../../tests/reading/web/arxiv.test.mjs#L77)

## tests/reading/web/sections.test.mjs

[Open source](../../tests/reading/web/sections.test.mjs)

- [Deterministic Unicode ranges for nested sections](../../tests/reading/web/sections.test.mjs#L22)
- [A bounded section excerpt uses full-body coordinates](../../tests/reading/web/sections.test.mjs#L59)
- [The capped outline retains correct section ends](../../tests/reading/web/sections.test.mjs#L90)

## tests/reading/reading/discover.test.mjs

[Open source](../../tests/reading/reading/discover.test.mjs)

- [mixed discovery balances freshness and source diversity without history](../../tests/reading/reading/discover.test.mjs#L82)
- [a second five-item slate cools recent exposures and backfills when supply is thin](../../tests/reading/reading/discover.test.mjs#L131)
- [disliked items are excluded even from a one-item topic slate](../../tests/reading/reading/discover.test.mjs#L150)
- [positive history lifts a source without beating the current intent or filling exploration slots](../../tests/reading/reading/discover.test.mjs#L167)

## tests/reading/reading/rpc-adapter.test.mjs

[Open source](../../tests/reading/reading/rpc-adapter.test.mjs)

- Checks the Reading tool list, searches a saved Library item without exposing its body, and verifies that adding an existing disabled source does not change it or direct the user to a removed menu.

## tests/history-retirement.test.ts

[Open source](../../tests/history-retirement.test.ts)

- [actual Distill cleanup retires the exact cached source and restored files clear retirement](../../tests/history-retirement.test.ts#L132)
- [concurrent history reads settle and manual removal remains missing without a receipt](../../tests/history-retirement.test.ts#L441)
