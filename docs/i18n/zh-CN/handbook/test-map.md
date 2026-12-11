<a id="test-and-fixture-atlas"></a>

# 测试与 fixture 索引

[English](../../../handbook/test-map.md) | 简体中文

[文档目录](README.md) · [开发](development.md)

本索引覆盖 `tests/` 下的全部文件。下面的 scenario name 来自 `test`、`it` 和 `describe` 调用中的 literal；computed name 和 anonymous helper 可在链接指向的文件中查看。测试名称保留源码中的 English 原文，便于搜索与匹配运行结果；每个文件前的中文说明概括其验证边界。通过各链接可以查看 scenario 的 assertions、fixtures 和 test environment。

## tests/access.test.ts

验证 HTTPS authority、代理限制、配置错误及浏览器事件流。

[查看源码](../../../../tests/access.test.ts)

- [HTTPS authority configuration changes take effect only after restart](../../../../tests/access.test.ts#L121)
- [host/origin trust is explicit, forwarding headers cannot enable it, and development stays local](../../../../tests/access.test.ts#L138)
- [invalid or unsafe access configuration fails startup without rewriting it or holding the port](../../../../tests/access.test.ts#L183)
- [configured HTTPS-origin SSE requires the browser request marker and closes on host shutdown](../../../../tests/access.test.ts#L236)

## tests/auth.test.ts

验证本地 CLI 凭据、私有目录及旧浏览器数据的隔离。

[查看源码](../../../../tests/auth.test.ts)

- [the private local CLI credential survives a restart and invalid bearers cannot fall back](../../../../tests/auth.test.ts#L18)
- [unsafe credentials are rejected without resetting them](../../../../tests/auth.test.ts#L47)
- [data initialization rejects repository and vault destinations, including aliases](../../../../tests/auth.test.ts#L60)
- [startup ignores legacy pairing storage without deleting or rewriting it](../../../../tests/auth.test.ts#L79)

## tests/browser-access.test.ts

验证免凭据浏览器请求、本地管理边界与 public Funnel 拒绝。

[查看源码](../../../../tests/browser-access.test.ts)

- [an unpaired browser can use the local and private proxy lanes without gaining CLI authority](../../../../tests/browser-access.test.ts#L28)

## tests/catalog.test.ts

[查看测试](../../../../tests/catalog.test.ts)

- [schema-seven migration preserves turns and exact library references](../../../../tests/catalog.test.ts#L110)
- [catalog configuration and private SQLite storage survive reopening](../../../../tests/catalog.test.ts#L212)
- [version-one catalogs migrate transactionally while preserving sessions and configuration](../../../../tests/catalog.test.ts#L247)
- [version-two migration preserves sessions, turns, indexes, and foreign keys](../../../../tests/catalog.test.ts#L300)
- [version-three migration preserves sessions and turns while adding thinking level](../../../../tests/catalog.test.ts#L366)
- [version-five migration adds shared names without changing sessions or turns](../../../../tests/catalog.test.ts#L423)
- [version-two migration rolls back if preserved turns violate the session foreign key](../../../../tests/catalog.test.ts#L474)
- [version-one schema rejection leaves the original catalog version and tables intact](../../../../tests/catalog.test.ts#L504)
- [catalog enforces request uniqueness and reopens deterministic list and updates](../../../../tests/catalog.test.ts#L535)
- [startup marks only creating sessions interrupted and persists the recovery](../../../../tests/catalog.test.ts#L582)
- [corrupt, unversioned, and future catalog files fail closed without resetting bytes](../../../../tests/catalog.test.ts#L614)
- [catalog refuses database symlinks, hard links, and unsafe permissions](../../../../tests/catalog.test.ts#L650)

## tests/cli.test.ts

验证 CLI grammar、错误输出、foreground host 与本地管理命令的边界。

[查看源码](../../../../tests/cli.test.ts)

- [help is read-only and development data is separate](../../../../tests/cli.test.ts#L23)
- [removed session commands fail before accessing host state, including help aliases](../../../../tests/cli.test.ts#L34)
- [CLI status keeps the bearer private and retired commands are rejected](../../../../tests/cli.test.ts#L61)
- [CLI reports missing credentials and unreachable hosts without writing state](../../../../tests/cli.test.ts#L76)
- [public CLI rejects multi-instance options and malformed commands](../../../../tests/cli.test.ts#L100)

## tests/conversation.test.ts

验证 conversation projection/rendering，包括 assistant/tool 分组、thinking、Markdown、context 与内容合并。

[查看源码](../../../../tests/conversation.test.ts)

- [command presentation previews the first meaningful line and counts physical lines](../../../../tests/conversation.test.ts#L12)
- [thinking uses a short existing heading without repeating it in the body](../../../../tests/conversation.test.ts#L40)
- [live and saved thinking share the native message and content-index disclosure key](../../../../tests/conversation.test.ts#L62)
- [assistant text and tool results stay in one group until the next user message](../../../../tests/conversation.test.ts#L91)
- [tool results pair by call id across intervening messages and leave orphans visible](../../../../tests/conversation.test.ts#L116)
- [context and diagnostic blocks do not split a response before the next user](../../../../tests/conversation.test.ts#L148)

## tests/docs.test.ts

验证概念正文的功能映射，以及源码位置、anchors、双语一致性和空章节的拒绝行为。

[查看源码](../../../../tests/docs.test.ts)

- [documentation maps source declarations to feature prose without exposing symbols](../../../../tests/docs.test.ts#L11)
- [accepts a conceptual explanation without the function name](../../../../tests/docs.test.ts#L50)

## tests/events-http.test.ts

通过真实 loopback 验证事件顺序、游标与慢客户端的隔离。

[查看源码](../../../../tests/events-http.test.ts)

- [events routes authenticate and report an unknown session before starting SSE](../../../../tests/events-http.test.ts#L379)
- [SSE snapshots and events are ordered for two clients; disconnect detaches observation only](../../../../tests/events-http.test.ts#L395)
- [browsers receive host-owned session name updates over SSE](../../../../tests/events-http.test.ts#L492)
- [Last-Event-ID is unique, session-scoped, and validated before stream headers](../../../../tests/events-http.test.ts#L525)
- [a slow SSE reader overflows only its real loopback connection](../../../../tests/events-http.test.ts#L575)

## tests/events.test.ts

验证 event hub 的 snapshot/replay/resync、message identity、projection budget、observer 隔离与 native execution tracking。

[查看源码](../../../../tests/events.test.ts)

- [connect returns a bounded snapshot and replays only missing ordered events](../../../../tests/events.test.ts#L112)
- [snapshot and subscriber registration share one synchronous sequence boundary](../../../../tests/events.test.ts#L166)
- [invalid and foreign cursors are rejected while stale, ahead, and old-epoch cursors resync](../../../../tests/events.test.ts#L193)
- [a metadata read catches a newer durable view up for existing subscribers](../../../../tests/events.test.ts#L233)
- [a newly accepted run clears the previous run live projection before dispatch](../../../../tests/events.test.ts#L259)
- [first snapshots flag bounded session metadata even without a prior limit event](../../../../tests/events.test.ts#L285)
- [replay batches that exceed the HTTP queue resync from a bounded snapshot](../../../../tests/events.test.ts#L299)
- [Pi messages and tools become capped Dwell projections without raw record leakage](../../../../tests/events.test.ts#L343)
- [live assistant content preserves indexed visible thinking and deduplicates seeded prefixes](../../../../tests/events.test.ts#L470)
- [authoritative cumulative partials preserve a repeated legitimate prefix delta](../../../../tests/events.test.ts#L619)
- [sequential assistant messages get distinct live identities and clear the prior native key](../../../../tests/events.test.ts#L679)
- [live content exceeding the supported block count is explicitly truncated](../../../../tests/events.test.ts#L725)
- [bounded live thinking keeps the SSE event and snapshot limits](../../../../tests/events.test.ts#L752)
- [observer failures remove only the failing subscriber and never escape the observer](../../../../tests/events.test.ts#L785)
- [rejected asynchronous listeners are removed without affecting healthy observers](../../../../tests/events.test.ts#L819)
- [truncation and replay retention stay within explicit serialized byte limits](../../../../tests/events.test.ts#L848)
- [subscriber and hub limits enforce bounded ownership and evict only idle streams](../../../../tests/events.test.ts#L930)
- [stream.error is delivered as a bounded projection and close clears subscriptions](../../../../tests/events.test.ts#L965)
- [native message identities distinguish identical occurrences and retain tool references](../../../../tests/events.test.ts#L985)
- [native execution starts from active Dwell message counts instead of a stale file baseline](../../../../tests/events.test.ts#L1026)

## tests/fixtures/cli.ts

为 CLI subprocess 测试提供可控制的启动入口与隔离配置。

[查看源码](../../../../tests/fixtures/cli.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/https-proxy.ts

为 HTTP/HTTPS browser 与 access 测试提供本地 HTTPS proxy fixture。

[查看源码](../../../../tests/fixtures/https-proxy.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/pi-environment.ts

建立隔离的 Pi 测试环境、配置和 synthetic provider，供 offline test 使用。

[查看源码](../../../../tests/fixtures/pi-environment.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/pi-event-race.ts

构造 Pi event 与 prompt acknowledgment 的时序竞争，验证早到 event 的归属。

[查看源码](../../../../tests/fixtures/pi-event-race.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/pi-extension.ts

提供测试专用 Pi extension 行为，用于 tool、stream、dialog 与 execution 测试。

[查看源码](../../../../tests/fixtures/pi-extension.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/pi-fault.ts

模拟异常 Pi subprocess/RPC 行为，用于 timeout、malformed record 和 process failure 测试。

[查看源码](../../../../tests/fixtures/pi-fault.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/pi-handled-extension.ts

提供 extension-handled input 与 native follow-up fixture，区分 handled prompt 和普通 model execution。

[查看源码](../../../../tests/fixtures/pi-handled-extension.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/pi-native-state.ts

提供可控制的 native Pi state fixture，用于 model、thinking 和 session 状态验证。

[查看源码](../../../../tests/fixtures/pi-native-state.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/pi-owner.ts

为 Pi process owner 消失、stdin EOF 和子进程退出场景提供 subprocess fixture。

[查看源码](../../../../tests/fixtures/pi-owner.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/fixtures/turn-owner.ts

为 durable turn 的 owner lifecycle 与恢复场景提供 subprocess fixture。

[查看源码](../../../../tests/fixtures/turn-owner.ts)

这是 fixture/helper module；其导出的 setup 或 subprocess 行为见源码。

## tests/history-cancellation.test.ts

验证 history scan 排队、queued cancellation、runtime startup cancellation 和 shutdown drain。

[查看源码](../../../../tests/history-cancellation.test.ts)

- [aborting an admitted history scan lets it finish and releases its permit](../../../../tests/history-cancellation.test.ts#L113)
- [a shutdown-cancelled public read uses a free permit but never joins the wait queue](../../../../tests/history-cancellation.test.ts#L137)
- [post-settlement history overload leaves the same Pi child available without replay](../../../../tests/history-cancellation.test.ts#L168)
- [aborting a turn cancels its queued baseline scan without replaying the request](../../../../tests/history-cancellation.test.ts#L228)
- [aborting a turn cancels queued history identity capture while opening a closed session](../../../../tests/history-cancellation.test.ts#L283)
- [shutdown cancels queued public history reads without waiting for unrelated active scans](../../../../tests/history-cancellation.test.ts#L340)

## tests/history-context.test.ts

验证从 saved history 提取 context source、覆盖与清空语义、truncation 和大小限制。

[查看源码](../../../../tests/history-context.test.ts)

- [history reports only project instructions persisted in Pi system context](../../../../tests/history-context.test.ts#L54)
- [context follows system section replacement, removal, and compaction snapshots](../../../../tests/history-context.test.ts#L88)
- [routine saved metadata stays out of chat and unknown entries remain diagnostics](../../../../tests/history-context.test.ts#L142)
- [saved unsupported message roles become diagnostics rather than chat messages](../../../../tests/history-context.test.ts#L161)
- [Pi-native bash and custom messages keep their native display roles](../../../../tests/history-context.test.ts#L171)
- [saved tool errors retain an explicit error marker for expandable output](../../../../tests/history-context.test.ts#L224)
- [saved images are referenced by bounded history and loaded only from the active branch](../../../../tests/history-context.test.ts#L242)
- [context previews stay within the browser history envelope](../../../../tests/history-context.test.ts#L316)
- [context marks instruction sources omitted beyond the source count limit](../../../../tests/history-context.test.ts#L334)
- [context marks sources shortened by the combined preview byte budget](../../../../tests/history-context.test.ts#L362)
- [escaped context and conversation entries share the browser page budget](../../../../tests/history-context.test.ts#L391)

## tests/history-http.test.ts

验证 history HTTP route 的 authentication、pagination、输入边界与错误行为。

[查看源码](../../../../tests/history-http.test.ts)

- [history reads an empty closed session without reopening Pi](../../../../tests/history-http.test.ts#L165)
- [history route retains authentication, query, method, body, and exact-path guards](../../../../tests/history-http.test.ts#L192)
- [history reads support browsers, completed pages, and active-turn metadata without Pi reads](../../../../tests/history-http.test.ts#L279)
- [history rejects malformed signed cursors through the session error envelope](../../../../tests/history-http.test.ts#L348)

## tests/history-service.test.ts

[查看测试](../../../../tests/history-service.test.ts)

- [history and native results survive restart without launching Pi](../../../../tests/history-service.test.ts#L92)
- [closing an idle runtime still releases Pi when its expected history file is missing](../../../../tests/history-service.test.ts#L117)
- [standalone Pi continues the same native file and Dwell reads external messages without inventing turns](../../../../tests/history-service.test.ts#L134)
- [malformed JSONL after a valid header is recorded invalid and never starts a replacement session](../../../../tests/history-service.test.ts#L189)
- [foreign session and cwd headers are recorded invalid](../../../../tests/history-service.test.ts#L229)
- [a stale history cursor does not downgrade the last verified readable state](../../../../tests/history-service.test.ts#L247)
- [a newer missing-file check is not overwritten by an older completed read](../../../../tests/history-service.test.ts#L291)
- [a close check uses a history observation saved while Pi state was loading](../../../../tests/history-service.test.ts#L363)
- [history plus buffered SSE converges on saved entries across a completion race](../../../../tests/history-service.test.ts#L404)
- [deleted history remains unavailable even with a live runtime and corruption never overwrites source](../../../../tests/history-service.test.ts#L438)
- [deep native result content reports a response limit while projected history stays readable](../../../../tests/history-service.test.ts#L453)
- [a first admitted turn has pending history before dispatch and read admission drains at shutdown](../../../../tests/history-service.test.ts#L471)
- [active saved tool records take over live output across a multi-step reconnect](../../../../tests/history-service.test.ts#L518)

## tests/history.test.ts

[查看测试](../../../../tests/history.test.ts)

- [history pages retain their saved revision across appends and paginate without repeats](../../../../tests/history.test.ts#L37)
- [retiring one session invalidates its saved-history cursor](../../../../tests/history.test.ts#L66)
- [saved branch projection preserves old text, hides private state and explains context edits](../../../../tests/history.test.ts#L78)
- [tool references survive projection while images and oversized text remain bounded](../../../../tests/history.test.ts#L187)
- [history page validation rejects untrusted or inconsistent protocol values](../../../../tests/history.test.ts#L231)
- [oversized tool metadata is explicitly marked as truncated](../../../../tests/history.test.ts#L260)
- [deep saved tool input gets a bounded placeholder instead of failing history](../../../../tests/history.test.ts#L270)

## tests/host.test.ts

验证 loopback host、status protocol、启动/shutdown、请求限制和错误响应。

[查看源码](../../../../tests/host.test.ts)

- [loopback host serves public health/assets and authenticated status](../../../../tests/host.test.ts#L17)
- [HTTP 5xx diagnostics omit request credentials and bodies](../../../../tests/host.test.ts#L49)
- [closing is repeatable and releases the listening port](../../../../tests/host.test.ts#L72)
- [a losing server cannot initialize state, even with a different data root](../../../../tests/host.test.ts#L82)
- [status client rejects incompatible HTTP services](../../../../tests/host.test.ts#L93)
- [Host, Origin, CSRF, media type, and body sizes are enforced](../../../../tests/host.test.ts#L111)

## tests/images-http.test.ts

验证 authenticated image submission/read 路径、image reference 与 HTTP payload 边界。

[查看源码](../../../../tests/images-http.test.ts)

- [authenticated image turns save images natively and retrieve them by scoped history reference](../../../../tests/images-http.test.ts#L274)
- [the 8 MiB request body limit is scoped to turn creation](../../../../tests/images-http.test.ts#L338)

## tests/images.test.ts

验证 image payload 的 MIME、base64、header、数量与大小限制，以及 image turn 的行为。

[查看源码](../../../../tests/images.test.ts)

- [turn image content validates supported types, signatures and size limits](../../../../tests/images.test.ts#L100)
- [base64 validation handles the exact 5 MiB image boundary without stack overflow](../../../../tests/images.test.ts#L120)
- [image lists are bounded by count and total decoded bytes](../../../../tests/images.test.ts#L133)
- [turn requests accept image-only and text with separately ordered image attachments](../../../../tests/images.test.ts#L146)
- [Pi RPC receives native image attachments and image-only turns](../../../../tests/images.test.ts#L168)
- [native Pi RPC and history preserve a valid image record larger than 1 MiB](../../../../tests/images.test.ts#L210)
- [sessions remain usable after saved image history exceeds Pi's RPC record limit](../../../../tests/images.test.ts#L239)
- [image turns fail before dispatch when the selected model is text-only](../../../../tests/images.test.ts#L266)

## tests/native-executions.test.ts

[查看测试](../../../../tests/native-executions.test.ts)

- [a native extension execution during session startup is observed without rejecting Pi](../../../../tests/native-executions.test.ts#L110)
- [closing after native work releases Pi when its expected history file was removed](../../../../tests/native-executions.test.ts#L130)
- [extension-handled requests retain asynchronous native follow-ups and permit later turns](../../../../tests/native-executions.test.ts#L164)
- [startup native execution preserves Pi thinking when the saved Dwell setting differs](../../../../tests/native-executions.test.ts#L248)
- [native extension model and thinking changes refresh the session catalog after settlement](../../../../tests/native-executions.test.ts#L315)
- [a pending newer history check does not hide the saved entries from turn settlement](../../../../tests/native-executions.test.ts#L391)
- [host restart reconciles stale session model metadata from the saved Pi transcript](../../../../tests/native-executions.test.ts#L468)
- [native extension runs stay outside the turn ledger and reconcile live events with saved history](../../../../tests/native-executions.test.ts#L549)
- [native execution abort requires its current execution ID and preserves RPC until settlement](../../../../tests/native-executions.test.ts#L645)

## tests/pi-history-budget.test.ts

验证 process-wide history scan budget、FIFO 排队、overflow 与 queued cancellation。

[查看源码](../../../../tests/pi-history-budget.test.ts)

- [history scan budget caps concurrency, queues fairly, and releases permits after errors](../../../../tests/pi-history-budget.test.ts#L67)
- [readSavedHistory permits only two active scans and cancels a queued prefix read](../../../../tests/pi-history-budget.test.ts#L115)
- [readSavedHistory bounds its global wait queue and maps overload to history_busy](../../../../tests/pi-history-budget.test.ts#L133)

## tests/pi-history.test.ts

验证 native JSONL file 的 identity、header、record、byte prefix、incomplete tail 与读取限制。

[查看源码](../../../../tests/pi-history.test.ts)

- [reads complete native entries as raw Pi data and keeps the persisted branch leaf](../../../../tests/pi-history.test.ts#L83)
- [returns an immutable pinned prefix across appends](../../../../tests/pi-history.test.ts#L120)
- [ignores an unterminated final record but rejects malformed complete records](../../../../tests/pi-history.test.ts#L148)
- [rejects absent, mismatched, duplicate, or structurally invalid history](../../../../tests/pi-history.test.ts#L165)
- [detects changed, truncated, and replaced sources for a pinned prefix](../../../../tests/pi-history.test.ts#L196)
- [caps file, record, and entry counts without reading an oversized sparse tail](../../../../tests/pi-history.test.ts#L232)
- [allows Pi's ordinary 0644 JSONL mode in a private session directory](../../../../tests/pi-history.test.ts#L261)
- [rejects symlinks and multiply-linked history files](../../../../tests/pi-history.test.ts#L272)
- [returns history unavailable for a missing saved file](../../../../tests/pi-history.test.ts#L286)

## tests/pi-models.test.ts

验证 Pi model registry projection、thinking level/image capability，以及返回字段的边界。

[查看源码](../../../../tests/pi-models.test.ts)

- [session model projection agrees with installed Pi levels and excludes provider secrets](../../../../tests/pi-models.test.ts#L22)
- [session registry rejects malformed, duplicate and excessive model metadata](../../../../tests/pi-models.test.ts#L44)

## tests/runtime-cli.test.ts

验证 runtime configuration CLI 的 argument grammar、authenticated HTTP、response validation 与错误报告。

[查看源码](../../../../tests/runtime-cli.test.ts)

- [CLI parser validates runtime configuration and preserves foreground defaults](../../../../tests/runtime-cli.test.ts#L89)
- [runtime configuration CLI uses authenticated HTTP and validates the response](../../../../tests/runtime-cli.test.ts#L116)
- [runtime configuration CLI reports server errors and rejects malformed responses](../../../../tests/runtime-cli.test.ts#L146)

## tests/runtime-failure.test.ts

验证 RPC correlation、早到 settlement、timeout、malformed data、bounded diagnostics 与 shutdown escalation。

[查看源码](../../../../tests/runtime-failure.test.ts)

- [readiness waits for a response and JSONL preserves fragmented Unicode and response identity](../../../../tests/runtime-failure.test.ts#L35)
- [an unmatched settlement observation does not fail the Pi RPC connection](../../../../tests/runtime-failure.test.ts#L45)
- [a known Pi command rejection is typed and leaves the runtime ready](../../../../tests/runtime-failure.test.ts#L52)
- [startRun keeps events that settle before Pi acknowledges prompt acceptance](../../../../tests/runtime-failure.test.ts#L69)
- [malformed get_entries data fails the runtime](../../../../tests/runtime-failure.test.ts#L84)
- [startRun reports transport timeout as uncertain, not a command rejection](../../../../tests/runtime-failure.test.ts#L102)
- [shutdown escalates for an unresponsive Pi and observes its actual exit](../../../../tests/runtime-failure.test.ts#L116)
- [unexpected Pi exit logs only process metadata, not stderr or prompt content](../../../../tests/runtime-failure.test.ts#L124)
- [private stderr diagnostics are bounded and excluded from ordinary errors](../../../../tests/runtime-failure.test.ts#L137)
- [missing executable and directory errors do not launch a runtime](../../../../tests/runtime-failure.test.ts#L150)
- [a recovered provider attempt is completed only after final settlement](../../../../tests/runtime-failure.test.ts#L159)
- [oversized prompts reject before dispatch and leave the session usable](../../../../tests/runtime-failure.test.ts#L165)
- [pending RPC requests are bounded without disrupting admitted queries](../../../../tests/runtime-failure.test.ts#L173)

## tests/runtime.test.ts

使用真实 pinned Pi 验证 native resource/context loading、model/thinking、turn/history/reopen、extension/dialog、abort 与 process ownership。

[查看源码](../../../../tests/runtime.test.ts)

- [native Pi resource loading discovers trusted global and project resources and refreshes on reopen](../../../../tests/runtime.test.ts#L126)
- [native Pi project trust excludes project resources when the global default is never](../../../../tests/runtime.test.ts#L239)
- [native context loading includes global and ancestors across a Git root once, in order](../../../../tests/runtime.test.ts#L279)
- [native context loading deduplicates the agent directory when it is also an ancestor](../../../../tests/runtime.test.ts#L334)
- [sessions without context files retain Pi's default prompt and complete turns](../../../../tests/runtime.test.ts#L351)
- [native context remains additive to global SYSTEM and APPEND_SYSTEM customization](../../../../tests/runtime.test.ts#L360)
- [native defaults and model changes work without changing global Pi settings](../../../../tests/runtime.test.ts#L378)
- [Pi thinking capabilities are model-specific, clamped, and restored from the session transcript](../../../../tests/runtime.test.ts#L396)
- [reopening a saved Pi transcript keeps its native model and thinking despite stale launch selections](../../../../tests/runtime.test.ts#L422)
- [real Pi performs a tool turn, saves history, and reopens the same session](../../../../tests/runtime.test.ts#L439)
- [startRun exposes prompt acceptance separately from settled outcome](../../../../tests/runtime.test.ts#L480)
- [extension-handled no-op and custom input stay truthful without a model turn](../../../../tests/runtime.test.ts#L502)
- [a handled input that starts native work before acknowledgement transfers run ownership](../../../../tests/runtime.test.ts#L526)
- [a native follow-up before prompt acknowledgement keeps native run ownership](../../../../tests/runtime.test.ts#L548)
- [an extension can start a new idle execution without losing Pi runtime health](../../../../tests/runtime.test.ts#L585)
- [a native extension execution reports normal completion](../../../../tests/runtime.test.ts#L613)
- [a native extension provider failure is observed without failing RPC transport](../../../../tests/runtime.test.ts#L630)
- [stopping Pi reports a native execution as interrupted](../../../../tests/runtime.test.ts#L654)
- [real Pi observers detach without stopping work, busy runs reject, and abort settles](../../../../tests/runtime.test.ts#L672)
- [runtime state subscribers receive initial state and child lifecycle transitions](../../../../tests/runtime.test.ts#L699)
- [runtime state subscribers observe an unexpected real Pi child exit](../../../../tests/runtime.test.ts#L721)
- [passive Pi observers do not keep dialogs open without an interactive observer](../../../../tests/runtime.test.ts#L736)
- [real Pi stream fixture waits for a release barrier and aborts while waiting](../../../../tests/runtime.test.ts#L819)
- [real Pi burst fixture streams large tool updates with a bounded final message](../../../../tests/runtime.test.ts#L868)
- [real Pi reports provider failures rather than successful settlement](../../../../tests/runtime.test.ts#L898)
- [real Pi extension commands handle confirmation, cancellation, timeout and notification](../../../../tests/runtime.test.ts#L906)
- [real Pi RPC defers Reading and Web until tool_search loads each capability](../../../../tests/runtime.test.ts#L943)
- [real Pi closes after its owner disappears and receives stdin EOF](../../../../tests/runtime.test.ts#L1132)

## tests/service-boot.test.ts

验证 Linux unit ordering、exact legacy migration、manager ownership、autostart/lingering reporting 与卸载阶段。

[查看源码](../../../../tests/service-boot.test.ts)

- [Linux user unit leaves ordering to the user manager and retains default.target installation](../../../../tests/service-boot.test.ts#L167)
- [first install refuses a loaded systemd unit from a different registration path](../../../../tests/service-boot.test.ts#L177)
- [first install rechecks systemd when an identical registration wins the create race](../../../../tests/service-boot.test.ts#L202)
- [install atomically upgrades only the exact previous unit and keeps an enabled running service untouched](../../../../tests/service-boot.test.ts#L239)
- [install repairs the exact quoted-directory unit rejected by systemd without starting it](../../../../tests/service-boot.test.ts#L290)
- [systemd accepts the generated unit with special characters in its working directory](../../../../tests/service-boot.test.ts#L319)
- [install refuses a symlinked Linux unit without changing its target](../../../../tests/service-boot.test.ts#L341)
- [known legacy units can be inspected and stopped, but restart requires upgrade before stopping](../../../../tests/service-boot.test.ts#L362)
- [install refuses a previous-version unit whose executable or entry path differs](../../../../tests/service-boot.test.ts#L399)
- [status reports live runtime, persistent autostart, and user lingering read-only](../../../../tests/service-boot.test.ts#L413)
- [status distinguishes disabled and runtime-only autostart and reports disabled lingering](../../../../tests/service-boot.test.ts#L473)
- [an upgraded unit survives reload failure and install can retry without restarting work](../../../../tests/service-boot.test.ts#L506)
- [status reports unknown autostart and lingering when either state query fails](../../../../tests/service-boot.test.ts#L536)
- [install reports the actual existing enabled state rather than claiming startup is disabled](../../../../tests/service-boot.test.ts#L557)
- [status and install refuse a loaded manager unit whose FragmentPath points elsewhere](../../../../tests/service-boot.test.ts#L575)
- [uninstall stops and waits, disables autostart, removes only its unit, then reloads without touching lingering](../../../../tests/service-boot.test.ts#L597)
- [uninstall disable failure preserves the unit and user data and reports partial completion](../../../../tests/service-boot.test.ts#L671)

## tests/service.test.ts

验证 macOS/Linux registration、path serialization、private file 边界、readiness identity 和 service start/stop。

[查看源码](../../../../tests/service.test.ts)

- [macOS install writes a private, non-login-autoload LaunchAgent with a fixed production command](../../../../tests/service.test.ts#L69)
- [Linux install writes a private systemd user unit without enabling login startup](../../../../tests/service.test.ts#L103)
- [systemd serialization preserves literal path characters without shell or specifier expansion](../../../../tests/service.test.ts#L149)
- [service installation rejects repository and vault destinations before writing registrations](../../../../tests/service.test.ts#L176)
- [install is idempotent for its own registration and refuses to overwrite unrelated content](../../../../tests/service.test.ts#L185)
- [service registration reads reject hard links and oversized files](../../../../tests/service.test.ts#L210)
- [service status reports a failed systemd unit distinctly from a stopped unit](../../../../tests/service.test.ts#L232)
- [service status reports a systemd activation transition](../../../../tests/service.test.ts#L245)
- [FIFO registration is rejected promptly instead of blocking the CLI](../../../../tests/service.test.ts#L263)
- [start waits for production host readiness and matches the service manager PID](../../../../tests/service.test.ts#L297)
- [start rejects a running listener whose host identity does not match the service PID](../../../../tests/service.test.ts#L334)
- [start reports manager cleanup failure after readiness times out](../../../../tests/service.test.ts#L368)
- [macOS start bootstraps and stop unloads only the matching LaunchAgent](../../../../tests/service.test.ts#L399)
- [stop refuses a conflicting launchd label with a different registration](../../../../tests/service.test.ts#L442)
- [stop unloads an installed LaunchAgent even when its process is already idle](../../../../tests/service.test.ts#L473)
- [launchd waiting state is reported without claiming the host is stopped](../../../../tests/service.test.ts#L506)
- [stop and uninstall target only the registered service manager unit](../../../../tests/service.test.ts#L534)
- [registration paths and executable arguments reject newline injection](../../../../tests/service.test.ts#L569)

## tests/session-discovery.test.ts

验证 host directory listing，以及 isolated offline model/capability discovery、错误处理和 scan coalescing。

[查看源码](../../../../tests/session-discovery.test.ts)

- [directory listing defaults to HOME and returns visible canonical directories](../../../../tests/session-discovery.test.ts#L29)
- [directory listing rejects relative, missing, and non-directory paths](../../../../tests/session-discovery.test.ts#L57)
- [Pi model discovery validates version and runs an offline isolated CLI](../../../../tests/session-discovery.test.ts#L68)
- [model capability discovery uses Pi RPC in a private offline session](../../../../tests/session-discovery.test.ts#L185)
- [Pi discovery recognizes an empty model list and sanitizes process failures](../../../../tests/session-discovery.test.ts#L276)
- [Pi 1.7.0 lists a synthetic configured model without provider access](../../../../tests/session-discovery.test.ts#L314)
- [session discovery coalesces model scans and drains one before shutdown](../../../../tests/session-discovery.test.ts#L386)

## tests/session-events.test.ts

验证 session subscription 不启动 Pi、late observer、live/saved 状态推进、storage fault 与 host restart resync。

[查看源码](../../../../tests/session-events.test.ts)

- [session subscriptions snapshot without starting Pi and runtime closes are published](../../../../tests/session-events.test.ts#L52)
- [a late subscriber sees the partial message then final state without duplicate text](../../../../tests/session-events.test.ts#L79)
- [failed observers do not fail execution and tool events remain Dwell projections](../../../../tests/session-events.test.ts#L131)
- [ledger failure emits a stream fault and never a durable completed event](../../../../tests/session-events.test.ts#L159)
- [an idle Pi process loss is observable without submitting another turn](../../../../tests/session-events.test.ts#L219)
- [a restarted host resynchronizes an old cursor without opening a runtime](../../../../tests/session-events.test.ts#L238)

## tests/session-models.test.ts

验证 session model discovery 使用已加载 extension registry，并且不通过切换 model 或重开 closed session 来探测。

[查看源码](../../../../tests/session-models.test.ts)

- [session model discovery uses loaded extensions without switching models or reopening closed sessions](../../../../tests/session-models.test.ts#L12)

## tests/sessions-http.test.ts

验证 session HTTP authentication、configuration 权限、create/list/open/close/context、model mutation 和已完成 admission 的请求。

[查看源码](../../../../tests/sessions-http.test.ts)

- [session routes require authentication and validate configuration/body boundaries](../../../../tests/sessions-http.test.ts#L51)
- [slow authenticated configuration outlives the ordinary five-second socket timeout](../../../../tests/sessions-http.test.ts#L71)
- [browsers can read sessions but cannot configure executables or bypass mutation guards](../../../../tests/sessions-http.test.ts#L97)
- [browsers share session names, detect stale revisions and retain them across restart](../../../../tests/sessions-http.test.ts#L148)
- [HTTP create/list/open/close/context preserve one session across host restart](../../../../tests/sessions-http.test.ts#L260)
- [HTTP creation can use the configured Pi default and idle model changes are durable](../../../../tests/sessions-http.test.ts#L294)
- [disconnecting an admitted creation request does not cancel or duplicate it](../../../../tests/sessions-http.test.ts#L343)

## tests/sessions.test.ts

验证 durable session identity、native defaults、model/thinking mutation、history reopen、并发去重与 shutdown。

[查看源码](../../../../tests/sessions.test.ts)

- [sessions start without Pi configuration and create/reopen empty identities durably](../../../../tests/sessions.test.ts#L56)
- [hosted Pi preserves the configured environment instead of forcing offline mode](../../../../tests/sessions.test.ts#L77)
- [a model and thinking-level selection is one idle session mutation and survives reopen](../../../../tests/sessions.test.ts#L105)
- [host restart reloads changed native instructions while preserving session history](../../../../tests/sessions.test.ts#L125)
- [directory-only sessions use Pi defaults and persist native idle model changes](../../../../tests/sessions.test.ts#L166)
- [model changes are rejected while a session turn is active](../../../../tests/sessions.test.ts#L214)
- [a failed native model-change append closes the uncertain runtime and can reopen safely](../../../../tests/sessions.test.ts#L240)
- [create retries and concurrent opens share one persisted session and runtime](../../../../tests/sessions.test.ts#L285)
- [known populated history reopens through Pi and missing history never becomes an empty replacement](../../../../tests/sessions.test.ts#L312)
- [invalid directories and failed Pi startup do not become successful sessions](../../../../tests/sessions.test.ts#L353)
- [shutdown closes every runtime and rejects later work](../../../../tests/sessions.test.ts#L368)
- [a locked catalog prevents session dispatch before durable admission](../../../../tests/sessions.test.ts#L380)
- [a corrupt history header is rejected before Pi can replace it](../../../../tests/sessions.test.ts#L395)
- [semantic catalog corruption fails startup before any runtime is created](../../../../tests/sessions.test.ts#L410)

## tests/turn-catalog.test.ts

验证 turn validator、request deduplication、active-turn 唯一性、dispatch transaction、terminal update 与 foreign key。

[查看源码](../../../../tests/turn-catalog.test.ts)

- [turn validators enforce exact request shape, UUIDs, slash-command scope, and byte bounds](../../../../tests/turn-catalog.test.ts#L70)
- [turn catalog deduplicates per session, reserves one active turn, and orders by admission if the clock regresses](../../../../tests/turn-catalog.test.ts#L96)
- [dispatch marking atomically persists history expectation and turn state, and rolls back together](../../../../tests/turn-catalog.test.ts#L168)
- [turn terminal updates release the active slot; startup interruption records an unknown outcome](../../../../tests/turn-catalog.test.ts#L196)
- [turn writes enforce session foreign keys and reopen validates semantic identifiers](../../../../tests/turn-catalog.test.ts#L247)

## tests/turn-recovery.test.ts

验证 terminal ledger write 或 cancellation persistence 失败时如何阻止新 execution，并保留 Pi history。

[查看源码](../../../../tests/turn-recovery.test.ts)

- [a final ledger write failure blocks new execution until restart without losing Pi history](../../../../tests/turn-recovery.test.ts#L116)
- [failed cancellation persistence stops the runtime and blocks new work](../../../../tests/turn-recovery.test.ts#L199)

## tests/turns-http.test.ts

验证 turn HTTP authentication、payload limit、session-scoped idempotency、result、browser binding 与 abort。

[查看源码](../../../../tests/turns-http.test.ts)

- [turn routes retain authentication, request limits, and exact path matching](../../../../tests/turns-http.test.ts#L95)
- [HTTP turn admission is idempotent, session-scoped, and exposes finalized entries](../../../../tests/turns-http.test.ts#L148)
- [browsers must present the request marker and mutation origin for turn submission and abort](../../../../tests/turns-http.test.ts#L210)
- [an admitted turn survives client disconnect, blocks competing work, and can be aborted](../../../../tests/turns-http.test.ts#L301)

## tests/turns.test.ts

验证 turn admission、busy protection、跨 session 并行、cancellation、provider failure、shutdown 与 extension-handled input。

[查看源码](../../../../tests/turns.test.ts)

- [turn admission deduplicates before busy and saved results survive host restart](../../../../tests/turns.test.ts#L57)
- [slow turns do not block other sessions and abort is scoped to its run](../../../../tests/turns.test.ts#L93)
- [accepted work can be cancelled before dispatch and provider failures remain explicit](../../../../tests/turns.test.ts#L132)
- [database admission failure never sends a prompt and removed history is unavailable](../../../../tests/turns.test.ts#L169)
- [shutdown bounds active work and restarting never replays it](../../../../tests/turns.test.ts#L211)
- [cancel during dispatch preparation preserves an empty session; completion can win an abort race](../../../../tests/turns.test.ts#L230)
- [extension-handled input completes without model work and leaves an empty session reopenable](../../../../tests/turns.test.ts#L293)
- [extension-handled custom messages are saved without a fabricated assistant](../../../../tests/turns.test.ts#L341)

## tests/web-client.test.ts

验证连接页、会话操作、公开资源以及受保护的 discovery。

[查看源码](../../../../tests/web-client.test.ts)

- [the real conversation shell exposes connection status, history, stop, and directory creation](../../../../tests/web-client.test.ts#L5)
- [browser modules are public but directory and model discovery require browser admission or CLI credentials](../../../../tests/web-client.test.ts#L27)

## tests/web-events.test.ts

[查看测试](../../../../tests/web-events.test.ts)

- [SSEDecoder accepts fragmented CRLF frames and ignores heartbeat blocks](../../../../tests/web-events.test.ts#L207)
- [SSEDecoder permits multiline data fields but validates the JSON protocol frame](../../../../tests/web-events.test.ts#L219)
- [SSEDecoder counts fragmented Unicode as UTF-8 bytes](../../../../tests/web-events.test.ts#L228)
- [SSEDecoder reports malformed JSON, invalid frames, and mismatched event metadata](../../../../tests/web-events.test.ts#L241)
- [stream frame guards validate block text spans and thinking-only deltas](../../../../tests/web-events.test.ts#L261)
- [SSEDecoder bounds an unfinished frame](../../../../tests/web-events.test.ts#L326)
- [reduceFrame accumulates multiple assistant messages and updates tool output](../../../../tests/web-events.test.ts#L332)
- [reduceFrame retains ordered text spans and thinking deltas through snapshot resync](../../../../tests/web-events.test.ts#L408)
- [reduceFrame leaves previous state and frame payloads untouched](../../../../tests/web-events.test.ts#L498)
- [reduceFrame ignores duplicate and older cursors, and marks sequence gaps incomplete](../../../../tests/web-events.test.ts#L513)
- [resync preserves live state and a same-run snapshot merges its bounded projection](../../../../tests/web-events.test.ts#L549)
- [reconcileHistory clears only the matching covered terminal live run](../../../../tests/web-events.test.ts#L650)
- [mergeHistoryEntries keeps a loaded older prefix without duplicating overlap](../../../../tests/web-events.test.ts#L708)
- [mergeHistoryEntries drops the old fork suffix and retains its shared parent](../../../../tests/web-events.test.ts#L729)
- [mergeHistoryEntries replaces unrelated branches and clears on an empty latest page](../../../../tests/web-events.test.ts#L746)
- [new runs reset live items and a fresh session state accepts its snapshot](../../../../tests/web-events.test.ts#L757)
- [resync rejects stale cursors but accepts a lower sequence from a new epoch](../../../../tests/web-events.test.ts#L845)
- [live message and tool accumulation stay within client item and byte limits](../../../../tests/web-events.test.ts#L913)
- [reduceFrame ignores frames from another session and handles epoch replacement snapshots](../../../../tests/web-events.test.ts#L976)
- [session events and replacement snapshots preserve the newest shared name revision](../../../../tests/web-events.test.ts#L999)
- [a retired session event clears saved history and live transcript projections](../../../../tests/web-events.test.ts#L1049)
- [saved native identities take over live content while repeated text stays distinct](../../../../tests/web-events.test.ts#L1101)
- [native execution observation is separate from Dwell turns and waits for saved coverage](../../../../tests/web-events.test.ts#L1152)

## tests/web.test.ts

验证同 origin 的 browser asset、fixed module compilation，以及 directory-only creation 与 composer model selection 的 UI 结构。

[查看源码](../../../../tests/web.test.ts)

- [the conversation page loads only same-origin external code and styles](../../../../tests/web.test.ts#L6)
- [native browser compilation exposes a fixed set of credential-safe modules](../../../../tests/web.test.ts#L15)
- [creation asks only for a directory and model selection sits above the composer](../../../../tests/web.test.ts#L41)
- [the Web client has no conversation name editor](../../../../tests/web.test.ts#L53)
- [the sidebars use one heading and avoid duplicate search instructions](../../../../tests/web.test.ts#L66)

## tests/integrations.test.ts

[查看测试](../../../../tests/integrations.test.ts)

- optional integrations normalize legacy and store-only configuration

## tests/integrations-host.test.ts

[查看测试](../../../../tests/integrations-host.test.ts)

- host loads configured Distill and closes children before its adapter
- a corrupt configured Distill store fails host startup explicitly

## tests/distill-adapter.test.ts

[查看测试](../../../../tests/distill-adapter.test.ts)

- the bundled Distill API coordinates Dwell reads and durable child use

## tests/distill-sessions.test.ts

[查看测试](../../../../tests/distill-sessions.test.ts)

- configured Distill use follows fresh Pi startup, close and reopen

## tests/runtime-spawn.test.ts

[查看测试](../../../../tests/runtime-spawn.test.ts)

- onSpawn receives the live Pi PID and its close promise resolves after stop
- an onSpawn failure rejects startup after stopping and closing the child

## tests/session-source-access.test.ts

[查看测试](../../../../tests/session-source-access.test.ts)

- [source reads hold only a short gate and release it on success and error](../../../../tests/session-source-access.test.ts#L13)
- [fresh session use is reserved before spawn and released only after child close](../../../../tests/session-source-access.test.ts#L57)
- [only a known unspawned opening is abandoned automatically](../../../../tests/session-source-access.test.ts#L97)
- [a refused child release remains available for shutdown retry](../../../../tests/session-source-access.test.ts#L120)
- [drain attempts pending host-use releases after a SQLite read-release failure](../../../../tests/session-source-access.test.ts#L168)

## tests/current-library.test.ts

[Open source](../../../../tests/current-library.test.ts)

- [Current stays optional when no binding is configured](../../../../tests/current-library.test.ts#L21)
- [library references accept the configured binding shape](../../../../tests/current-library.test.ts#L25)
- [Current reads exact saved versions and reports removed items](../../../../tests/current-library.test.ts#L38)
- [Current API v2 preserves candidate discovery without inventing article content](../../../../tests/current-library.test.ts#L198)

## tests/library-http.test.ts

[Open source](../../../../tests/library-http.test.ts)

- [authenticated library routes search and read an exact saved Current version](../../../../tests/library-http.test.ts#L17)
- [authenticated library routes report when the optional library is absent](../../../../tests/library-http.test.ts#L154)
- [an unavailable configured Current store leaves Dwell running](../../../../tests/library-http.test.ts#L180)
- [malformed integration configuration prevents host startup](../../../../tests/library-http.test.ts#L206)
- [a Current close failure still closes the host listener](../../../../tests/library-http.test.ts#L222)
- [Web Library 在写事务打开时仍读取已提交的 v5 快照](../../../../tests/library-http.test.ts#L262)

## tests/library-references.test.ts

[查看测试](../../../../tests/library-references.test.ts)

- [library references persist exact versions without changing turns or Pi context](../../../../tests/library-references.test.ts#L35)
- [catalog schema v6 migrates to v8 and keeps names, turns, and usable references](../../../../tests/library-references.test.ts#L228)

## tests/library-web.test.ts

[Open source](../../../../tests/library-web.test.ts)

- [the browser exposes Library in the Knowledge rail, not a separate modal](../../../../tests/library-web.test.ts#L6)
- [the browser reads exact library references and keeps attach actions out of turn submission](../../../../tests/library-web.test.ts#L23)
- [library reference mutations stay serialized and reload saved state after writes](../../../../tests/library-web.test.ts#L42)

## tests/memory-http.test.ts

[查看源码](../../../../tests/memory-http.test.ts)

- [authenticated memory routes page search and revision-pinned reads](../../../../tests/memory-http.test.ts#L11)
- [memory routes use browser authentication and validate request and reader results](../../../../tests/memory-http.test.ts#L116)
- [reader opening failures are nonfatal and capabilities retain configured state](../../../../tests/memory-http.test.ts#L206)
- [the actual Distill reader preserves partial search pages, NUL text, revisions, and errors](../../../../tests/memory-http.test.ts#L239)

## scripts/check-web.ts

- [单状态入口；断连期间保持安静；HTTP 和事件流自动恢复；面板状态与对话框内手动重试](../../../../scripts/check-web.ts#L2534)

## tests/memory-web.test.ts

[查看源码](../../../../tests/memory-web.test.ts)

- [the browser exposes a real Memory search and reader surface](../../../../tests/memory-web.test.ts#L13)
- [导航页脚只有一个状态按钮，Retry 位于 Host 对话框内](../../../../tests/memory-web.test.ts#L42)
- [Memory uses the authenticated client API and ships its controller module](../../../../tests/memory-web.test.ts#L57)
- [an empty query pages recent memories and does not reuse a search cursor](../../../../tests/memory-web.test.ts#L65)
- [Memory search scans continue across empty batches and reads append bounded pages](../../../../tests/memory-web.test.ts#L92)
- [a newer query and disconnect fence delayed search and read responses](../../../../tests/memory-web.test.ts#L136)
- [a changed memory revision reports that the user should search again](../../../../tests/memory-web.test.ts#L193)
- [invalid search cursors stop offering continuation](../../../../tests/memory-web.test.ts#L209)
- [changed reading cursors clear partial text and stop offering continuation](../../../../tests/memory-web.test.ts#L223)
- [invalid reading cursors clear partial text and stop offering continuation](../../../../tests/memory-web.test.ts#L242)
- [temporary memory failures keep cursors and already read text for retry](../../../../tests/memory-web.test.ts#L266)

## tests/storage-composition.test.ts

[Open source](../../../../tests/storage-composition.test.ts)

四个配置组合：standalone、Distill only、Current only、both。覆盖 native turn、history、shared name、restart、exact-version reference、Pi context 保持独立，以及 source-read/child reservation 的释放。

## tests/memory/integration/consolidation-store.test.mjs

[打开源码](../../../../tests/memory/integration/consolidation-store.test.mjs)

- [空库直接初始化为与生产一致的 v16 schema](../../../../tests/memory/integration/consolidation-store.test.mjs#L67)
- [v16 初始化失败时，schema 和版本号一并回滚](../../../../tests/memory/integration/consolidation-store.test.mjs#L86)
- [打开已有数据的 v16 库不改写文件，随后仍可写入](../../../../tests/memory/integration/consolidation-store.test.mjs#L103)
- [拒绝所有非空旧库及所有未来版本，不写入原库](../../../../tests/memory/integration/consolidation-store.test.mjs#L122)
- [拒绝包含未知对象的 v16 库并保留数据](../../../../tests/memory/integration/consolidation-store.test.mjs#L689)
- [v16 的来源注册表补录可跨重开分批继续](../../../../tests/memory/integration/source-backfill.test.mjs#L53)
- [v16 调度补录可跨重开继续，分批找全待处理工作](../../../../tests/memory/integration/distill-scheduling.test.mjs#L447)

## tests/memory/integration/memory-rpc-tools.test.mjs

[查看源码](../../../../tests/memory/integration/memory-rpc-tools.test.mjs)

- 通过 Pi 加载托管 Memory adapter，验证 JSON 文本、结构化 details 和 revision 冲突，不依赖自定义渲染器。

## tests/reading/library/store.test.mjs

[查看源码](../../../../tests/reading/library/store.test.mjs)

- [ranking signals are a read-only view of v5 history, with one vote per item](../../../../tests/reading/library/store.test.mjs#L66)
- [同一 adapter 的写操作等待 SQLite 锁时仍可读取](../../../../tests/reading/library/store.test.mjs#L663)

## tests/reading-background.test.ts

[查看源码](../../../../tests/reading-background.test.ts)

- [零会话时 Host 也会刷新，到期前不发送请求](../../../../tests/reading-background.test.ts#L135)
- [失败后恢复、任务不重叠、关闭时取消抓取](../../../../tests/reading-background.test.ts#L155)
- [两个托管 Pi 会话共用 Host 快照，显式新增只抓取新来源](../../../../tests/reading-background.test.ts#L202)

## tests/reading/sources/prepare.test.mjs

[查看源码](../../../../tests/reading/sources/prepare.test.mjs)

- [刷新失败时保留上次成功快照](../../../../tests/reading/sources/prepare.test.mjs#L131)
- [失败退避翻倍至一小时，不阻塞健康来源](../../../../tests/reading/sources/prepare.test.mjs#L235)
- [只刷新从未准备过或已过期的启用来源，重用新鲜快照](../../../../tests/reading/sources/prepare.test.mjs#L283)
- [TTL 与退避同时生效，离线读取不改写数据库](../../../../tests/reading/sources/prepare.test.mjs#L319)
- [取消进行中的抓取，不记录失败或开启下一组](../../../../tests/reading/sources/prepare.test.mjs#L382)

## tests/reading/web/arxiv.test.mjs

[查看源码](../../../../tests/reading/web/arxiv.test.mjs)

- [读取同版本 HTML 并保留 URL 溯源](../../../../tests/reading/web/arxiv.test.mjs#L12)
- [HTML 不可用时只返回明确标注的摘要](../../../../tests/reading/web/arxiv.test.mjs#L36)
- [arXiv RSS 和 Atom 链接只在打开时请求 HTML](../../../../tests/reading/web/arxiv.test.mjs#L77)

## tests/reading/web/sections.test.mjs

[查看源码](../../../../tests/reading/web/sections.test.mjs)

- [嵌套章节的确定性 Unicode 范围](../../../../tests/reading/web/sections.test.mjs#L22)
- [有界单节摘录沿用完整正文的坐标](../../../../tests/reading/web/sections.test.mjs#L59)
- [目录达到上限后仍准确记录章节终点](../../../../tests/reading/web/sections.test.mjs#L90)

## tests/reading/reading/discover.test.mjs

[查看源码](../../../../tests/reading/reading/discover.test.mjs)

- [mixed discovery balances freshness and source diversity without history](../../../../tests/reading/reading/discover.test.mjs#L82)
- [a second five-item slate cools recent exposures and backfills when supply is thin](../../../../tests/reading/reading/discover.test.mjs#L131)
- [disliked items are excluded even from a one-item topic slate](../../../../tests/reading/reading/discover.test.mjs#L150)
- [positive history lifts a source without beating the current intent or filling exploration slots](../../../../tests/reading/reading/discover.test.mjs#L167)

## tests/reading/reading/rpc-adapter.test.mjs

[查看源码](../../../../tests/reading/reading/rpc-adapter.test.mjs)

- 检查 Reading 工具列表，验证 Library 搜索不传送已保存的正文，且重复添加禁用来源不会更改其状态或提示使用已移除的菜单。

## tests/history-retirement.test.ts

[查看测试](../../../../tests/history-retirement.test.ts)

- [actual Distill cleanup retires the exact cached source and restored files clear retirement](../../../../tests/history-retirement.test.ts#L132)
- [concurrent history reads settle and manual removal remains missing without a receipt](../../../../tests/history-retirement.test.ts#L441)
