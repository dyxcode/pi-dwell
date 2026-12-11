# Source and symbol atlas

English | [简体中文](../i18n/zh-CN/handbook/source-map.md)

[Documentation index](README.md) · [Internals overview](system.md)

This atlas lists production TypeScript dependencies, declarations and named members. Each callable links to its source location and relevant feature context. Feature chapters explain module responsibilities, data and execution mechanisms. Refresh line anchors when code moves.

## src/cli.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/cli.ts) · 8 lines

Local dependencies: [clients/cli/main.ts](../../src/clients/cli/main.ts).

This entry point delegates through imports; the linked CLI chapter explains its top-level execution.


## src/clients/cli/arguments.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/clients/cli/arguments.ts) · 108 lines

Local dependencies: [local/paths.ts](../../src/local/paths.ts), [service/service.ts](../../src/service/service.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`Command`](../../src/clients/cli/arguments.ts#L5) | TypeAlias |  | [Feature context](implementation/host-service.md#behavior) |
| [`ParsedOptions`](../../src/clients/cli/arguments.ts#L11) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`parseOptions`](../../src/clients/cli/arguments.ts#L17) | Function | args, valueOptions | [Feature context](implementation/host-service.md#execution) |
| [`requiredValue`](../../src/clients/cli/arguments.ts#L47) | Function | values, option | [Feature context](implementation/host-service.md#execution) |
| [`absolutePath`](../../src/clients/cli/arguments.ts#L54) | Function | value, option | [Feature context](implementation/host-service.md#execution) |
| [`parseCommand`](../../src/clients/cli/arguments.ts#L59) | Function | args | [Feature context](implementation/host-service.md#execution) |


## src/clients/cli/main.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/clients/cli/main.ts) · 87 lines

Local dependencies: [local/paths.ts](../../src/local/paths.ts), [server/http.ts](../../src/server/http.ts), [service/service.ts](../../src/service/service.ts), [clients/cli/arguments.ts](../../src/clients/cli/arguments.ts), [clients/cli/runtime.ts](../../src/clients/cli/runtime.ts), [clients/cli/status.ts](../../src/clients/cli/status.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`runCli`](../../src/clients/cli/main.ts#L9) | Function | args, overrides | [Feature context](implementation/host-service.md#execution) |


## src/clients/cli/runtime.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/clients/cli/runtime.ts) · 26 lines

Local dependencies: [shared/sessions.ts](../../src/shared/sessions.ts), [clients/cli/status.ts](../../src/clients/cli/status.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`CONFIGURATION_REQUEST_TIMEOUT_MS`](../../src/clients/cli/runtime.ts#L4) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`configurationOptions`](../../src/clients/cli/runtime.ts#L6) | Function | options | [Feature context](implementation/host-service.md#mechanisms) |
| [`configureRuntime`](../../src/clients/cli/runtime.ts#L13) | Function | options, configuration | [Feature context](implementation/host-service.md#mechanisms) |


## src/clients/cli/status.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/clients/cli/status.ts) · 105 lines

Local dependencies: [local/files.ts](../../src/local/files.ts), [local/paths.ts](../../src/local/paths.ts), [shared/protocol.ts](../../src/shared/protocol.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ClientOptions`](../../src/clients/cli/status.ts#L5) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`localRequest`](../../src/clients/cli/status.ts#L11) | Function | path, options, method, body | [Feature context](implementation/host-service.md#mechanisms) |
| [`errorMessage`](../../src/clients/cli/status.ts#L86) | Function | value | [Feature context](implementation/host-service.md#mechanisms) |
| [`readHostStatus`](../../src/clients/cli/status.ts#L101) | Function | options | [Feature context](implementation/host-service.md#mechanisms) |


## src/clients/web/attachments.ts

Feature context: [Compose a message](implementation/compose-message.md)

[Open source](../../src/clients/web/attachments.ts) · 194 lines

Local dependencies: [clients/web/icons.ts](../../src/clients/web/icons.ts), [shared/images.ts](../../src/shared/images.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`Attachment`](../../src/clients/web/attachments.ts#L11) | Interface |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments`](../../src/clients/web/attachments.ts#L17) | Class |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#drafts`](../../src/clients/web/attachments.ts#L18) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#pending`](../../src/clients/web/attachments.ts#L19) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#session`](../../src/clients/web/attachments.ts#L20) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#disabled`](../../src/clients/web/attachments.ts#L21) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#intakeDisabled`](../../src/clients/web/attachments.ts#L22) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#generation`](../../src/clients/web/attachments.ts#L23) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#input`](../../src/clients/web/attachments.ts#L24) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#tray`](../../src/clients/web/attachments.ts#L25) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#button`](../../src/clients/web/attachments.ts#L26) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#change`](../../src/clients/web/attachments.ts#L27) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#error`](../../src/clients/web/attachments.ts#L28) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.#preview`](../../src/clients/web/attachments.ts#L29) | Property |  | [Feature context](implementation/compose-message.md#behavior) |
| [`Attachments.constructor`](../../src/clients/web/attachments.ts#L30) | Constructor | options | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.select`](../../src/clients/web/attachments.ts#L50) | Method | id | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.setDisabled`](../../src/clients/web/attachments.ts#L54) | Method | disabled, intakeDisabled | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.busy`](../../src/clients/web/attachments.ts#L61) | GetAccessor |  | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.count`](../../src/clients/web/attachments.ts#L64) | GetAccessor |  | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.payload`](../../src/clients/web/attachments.ts#L67) | Method |  | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.clear`](../../src/clients/web/attachments.ts#L70) | Method | id | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.dispose`](../../src/clients/web/attachments.ts#L75) | Method |  | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.paste`](../../src/clients/web/attachments.ts#L82) | Method | event | [Feature context](implementation/compose-message.md#ownership) |
| [`Attachments.add`](../../src/clients/web/attachments.ts#L88) | Method | files, pasted | [Feature context](implementation/compose-message.md#mechanisms) |
| [`Attachments.#render`](../../src/clients/web/attachments.ts#L154) | Method |  | [Feature context](implementation/compose-message.md#mechanisms) |


## src/clients/web/client.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/client.ts) · 3128 lines

Local dependencies: [clients/web/attachments.ts](../../src/clients/web/attachments.ts), [clients/web/conversation.ts](../../src/clients/web/conversation.ts), [clients/web/dom.ts](../../src/clients/web/dom.ts), [clients/web/events.ts](../../src/clients/web/events.ts), [clients/web/icons.ts](../../src/clients/web/icons.ts), [clients/web/input.ts](../../src/clients/web/input.ts), [clients/web/markdown.ts](../../src/clients/web/markdown.ts), [clients/web/memory.ts](../../src/clients/web/memory.ts), [clients/web/tool-command.ts](../../src/clients/web/tool-command.ts), [clients/web/transport.ts](../../src/clients/web/transport.ts), [shared/discovery.ts](../../src/shared/discovery.ts), [shared/events.ts](../../src/shared/events.ts), [shared/history.ts](../../src/shared/history.ts), [shared/images.ts](../../src/shared/images.ts), [shared/library.ts](../../src/shared/library.ts), [shared/memory.ts](../../src/shared/memory.ts), [shared/protocol.ts](../../src/shared/protocol.ts), [shared/sessions.ts](../../src/shared/sessions.ts), [shared/thinking.ts](../../src/shared/thinking.ts), [shared/turns.ts](../../src/shared/turns.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`el`](../../src/clients/web/client.ts#L56) | Function | id, type | [Feature context](implementation/read-conversation.md#ownership) |
| [`node`](../../src/clients/web/client.ts#L61) | Function | tag, text, className | [Feature context](implementation/read-conversation.md#ownership) |
| [`input`](../../src/clients/web/client.ts#L71) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`form`](../../src/clients/web/client.ts#L72) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`rail`](../../src/clients/web/client.ts#L73) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`main`](../../src/clients/web/client.ts#L73) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`gate`](../../src/clients/web/client.ts#L75) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`app`](../../src/clients/web/client.ts#L75) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`scroll`](../../src/clients/web/client.ts#L77) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`conversation`](../../src/clients/web/client.ts#L77) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`composer`](../../src/clients/web/client.ts#L79) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`savedRenderer`](../../src/clients/web/client.ts#L80) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`imageGeneration`](../../src/clients/web/client.ts#L81) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`send`](../../src/clients/web/client.ts#L82) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`notice`](../../src/clients/web/client.ts#L82) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`dialog`](../../src/clients/web/client.ts#L84) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`directory`](../../src/clients/web/client.ts#L85) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`createButton`](../../src/clients/web/client.ts#L86) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`closeDialog`](../../src/clients/web/client.ts#L87) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`closeDirectory`](../../src/clients/web/client.ts#L88) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`closeTitle`](../../src/clients/web/client.ts#L89) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`closeCopy`](../../src/clients/web/client.ts#L90) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`closeError`](../../src/clients/web/client.ts#L91) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`cancelClose`](../../src/clients/web/client.ts#L92) | Module value | Inferred from initializer | [Feature context](implementation/stop-work.md#mechanisms) |
| [`confirmClose`](../../src/clients/web/client.ts#L93) | Module value | Inferred from initializer | [Feature context](implementation/stop-work.md#mechanisms) |
| [`modelDialog`](../../src/clients/web/client.ts#L95) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`modelSearch`](../../src/clients/web/client.ts#L96) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`chooseModel`](../../src/clients/web/client.ts#L97) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`availableModels`](../../src/clients/web/client.ts#L155) | Module value | `PiModelOption[]` | [Feature context](implementation/models.md#mechanisms) |
| [`capabilities`](../../src/clients/web/client.ts#L156) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`capabilityRequests`](../../src/clients/web/client.ts#L157) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`capabilityErrors`](../../src/clients/web/client.ts#L158) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`capabilityGeneration`](../../src/clients/web/client.ts#L159) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`resetCapabilities`](../../src/clients/web/client.ts#L160) | Function |  | [Feature context](implementation/models.md#mechanisms) |
| [`thinkingChoice`](../../src/clients/web/client.ts#L166) | Module value | `PiModelOption \| null` | [Feature context](implementation/models.md#mechanisms) |
| [`levelNames`](../../src/clients/web/client.ts#L167) | Module value | `Record<ThinkingLevel, string>` | [Feature context](implementation/read-conversation.md#behavior) |
| [`modelSession`](../../src/clients/web/client.ts#L176) | Module value | `string \| null` | [Feature context](implementation/models.md#mechanisms) |
| [`changingModel`](../../src/clients/web/client.ts#L176) | Module value | `string \| null` | [Feature context](implementation/models.md#mechanisms) |
| [`older`](../../src/clients/web/client.ts#L178) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`drafts`](../../src/clients/web/client.ts#L195) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`turns`](../../src/clients/web/client.ts#L196) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`sessions`](../../src/clients/web/client.ts#L197) | Module value | `SessionInfo[]` | [Feature context](implementation/read-conversation.md#behavior) |
| [`selected`](../../src/clients/web/client.ts#L197) | Module value | `string \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`state`](../../src/clients/web/client.ts#L199) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`contextSources`](../../src/clients/web/client.ts#L200) | Module value | `ContextSource[]` | [Feature context](implementation/read-conversation.md#behavior) |
| [`contextSourcesTruncated`](../../src/clients/web/client.ts#L201) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`entries`](../../src/clients/web/client.ts#L202) | Module value | `HistoryEntry[]` | [Feature context](implementation/read-conversation.md#behavior) |
| [`nextCursor`](../../src/clients/web/client.ts#L202) | Module value | `string \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`controller`](../../src/clients/web/client.ts#L204) | Module value | `AbortController \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`generation`](../../src/clients/web/client.ts#L204) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`authenticated`](../../src/clients/web/client.ts#L204) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`reconnectTimer`](../../src/clients/web/client.ts#L209) | Module value | `number \| undefined` | [Feature context](implementation/read-conversation.md#behavior) |
| [`pollTimer`](../../src/clients/web/client.ts#L209) | Module value | `number \| undefined` | [Feature context](implementation/read-conversation.md#behavior) |
| [`polling`](../../src/clients/web/client.ts#L210) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`suspended`](../../src/clients/web/client.ts#L210) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`HistoryReadRecovery`](../../src/clients/web/client.ts#L213) | Interface |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`historyRecovery`](../../src/clients/web/client.ts#L218) | Module value | `Record<"latest" \| "older", HistoryReadRecovery>` | [Feature context](implementation/read-conversation.md#behavior) |
| [`historyContentFailed`](../../src/clients/web/client.ts#L222) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`historyCoverageReads`](../../src/clients/web/client.ts#L223) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`historyCoverageRun`](../../src/clients/web/client.ts#L224) | Module value | `string \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`resetHistoryPagination`](../../src/clients/web/client.ts#L225) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`historyPending`](../../src/clients/web/client.ts#L226) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`sending`](../../src/clients/web/client.ts#L226) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`pendingSend`](../../src/clients/web/client.ts#L228) | Module value | `{   session: string;   requestId: string;   message: string;   images: ImageContent[]; } \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`pendingCreate`](../../src/clients/web/client.ts#L234) | Module value | `{   requestId: string;   directory: string; } \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`tabSlots`](../../src/clients/web/client.ts#L238) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`openingSessions`](../../src/clients/web/client.ts#L239) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`closeArmedSession`](../../src/clients/web/client.ts#L240) | Module value | `string \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`preparingCloseSession`](../../src/clients/web/client.ts#L241) | Module value | `string \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`closeTarget`](../../src/clients/web/client.ts#L242) | Module value | `{   id: string;   activeRunId: string \| null;   nativeExecutionId: string \| null;   attempted: boolean; } \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`closingSession`](../../src/clients/web/client.ts#L248) | Module value | `string \| null` | [Feature context](implementation/read-conversation.md#behavior) |
| [`closePreparationGeneration`](../../src/clients/web/client.ts#L249) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`closeAttemptGeneration`](../../src/clients/web/client.ts#L250) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`sessionRefreshGeneration`](../../src/clients/web/client.ts#L251) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`sessionStateGeneration`](../../src/clients/web/client.ts#L252) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`selectionGeneration`](../../src/clients/web/client.ts#L253) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`openIntentGeneration`](../../src/clients/web/client.ts#L254) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`authAttempt`](../../src/clients/web/client.ts#L255) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`browseAttempt`](../../src/clients/web/client.ts#L255) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`modelAttempt`](../../src/clients/web/client.ts#L255) | Module value | Inferred from initializer | [Feature context](implementation/models.md#mechanisms) |
| [`hostMode`](../../src/clients/web/client.ts#L260) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#connection-status) |
| [`streamConnected`](../../src/clients/web/client.ts#L260) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#connection-status) |
| [`imageDialog`](../../src/clients/web/client.ts#L263) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`showImage`](../../src/clients/web/client.ts#L264) | Function | url, name | [Feature context](implementation/read-conversation.md#ownership) |
| [`attachments`](../../src/clients/web/client.ts#L786) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`attachButton`](../../src/clients/web/client.ts#L794) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`imageFiles`](../../src/clients/web/client.ts#L795) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`imageCache`](../../src/clients/web/client.ts#L833) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`imageQueue`](../../src/clients/web/client.ts#L834) | Module value | `Promise<unknown>` | [Feature context](implementation/read-conversation.md#behavior) |
| [`liveOrder`](../../src/clients/web/client.ts#L835) | Module value | `{ kind: "message" \| "tool"; id: string }[]` | [Feature context](implementation/read-conversation.md#behavior) |
| [`releaseImages`](../../src/clients/web/client.ts#L836) | Function |  | [Feature context](implementation/read-conversation.md#ownership) |
| [`historyImage`](../../src/clients/web/client.ts#L872) | Function | entryId, index, mimeType | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`localPreferences`](../../src/clients/web/client.ts#L951) | Module value | `Record<string, string>` | [Feature context](implementation/read-conversation.md#behavior) |
| [`savePreference`](../../src/clients/web/client.ts#L960) | Function | key, value | [Feature context](implementation/models.md#ownership) |
| [`activeSession`](../../src/clients/web/client.ts#L968) | Function |  | [Feature context](implementation/models.md#ownership) |
| [`modelCapabilityKey`](../../src/clients/web/client.ts#L971) | Function | provider, model, sessionId | [Feature context](implementation/models.md#mechanisms) |
| [`requestModelCapabilities`](../../src/clients/web/client.ts#L980) | Function | choice, sessionId | [Feature context](implementation/models.md#mechanisms) |
| [`probeCurrentModel`](../../src/clients/web/client.ts#L1020) | Function | sessionId | [Feature context](implementation/models.md#mechanisms) |
| [`label`](../../src/clients/web/client.ts#L1048) | Function | s | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`directoryName`](../../src/clients/web/client.ts#L1057) | Function | directory | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`workspaceTabs`](../../src/clients/web/client.ts#L1072) | Function |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`nativeRunning`](../../src/clients/web/client.ts#L1082) | Function | s | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`sessionBusy`](../../src/clients/web/client.ts#L1085) | Function | s | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`status`](../../src/clients/web/client.ts#L1088) | Function | s | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`TabStatus`](../../src/clients/web/client.ts#L1110) | TypeAlias |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`tabStatus`](../../src/clients/web/client.ts#L1111) | Function | s | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`tabStatusLabel`](../../src/clients/web/client.ts#L1120) | Function | value | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`SVG_NS`](../../src/clients/web/client.ts#L1131) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`statusPaths`](../../src/clients/web/client.ts#L1132) | Module value | `Record<   "ready" \| "working" \| "attention" \| "stopped" \| "opening" \| "close",   string >` | [Feature context](implementation/read-conversation.md#behavior) |
| [`tabSymbol`](../../src/clients/web/client.ts#L1143) | Function | value | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`synchronizeTabSlots`](../../src/clients/web/client.ts#L1159) | Function |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`openTabIds`](../../src/clients/web/client.ts#L1172) | Function |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`closeBlockedReason`](../../src/clients/web/client.ts#L1175) | Function |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`showError`](../../src/clients/web/client.ts#L1185) | Function | error | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`clearNotice`](../../src/clients/web/client.ts#L1193) | Function |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`nav`](../../src/clients/web/client.ts#L1213) | Function | open | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`sidebarOpen`](../../src/clients/web/client.ts#L1197) | Function |  | [Feature context](implementation/memory.md#behavior) |
| [`renderSidebar`](../../src/clients/web/client.ts#L1200) | Function |  | [Feature context](implementation/memory.md#behavior) |
| [`navigation`](../../src/clients/web/client.ts#L1220) | Function |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`updatedSession`](../../src/clients/web/client.ts#L1414) | Function | session | [Feature context](implementation/session-lifecycle.md#execution) |
| [`neighborAfterClose`](../../src/clients/web/client.ts#L1426) | Function | id, previousTabs | [Feature context](implementation/session-lifecycle.md#execution) |
| [`reconcileClosedWorkspace`](../../src/clients/web/client.ts#L1441) | Function | id, previousTabs | [Feature context](implementation/session-lifecycle.md#execution) |
| [`userMessageSnippet`](../../src/clients/web/client.ts#L1450) | Function | values | [Feature context](implementation/session-lifecycle.md#execution) |
| [`showCloseError`](../../src/clients/web/client.ts#L1463) | Function | error | [Feature context](implementation/session-lifecycle.md#execution) |
| [`prepareClose`](../../src/clients/web/client.ts#L1467) | Function | id | [Feature context](implementation/session-lifecycle.md#execution) |
| [`sessionSnapshot`](../../src/clients/web/client.ts#L1551) | Function | id | [Feature context](implementation/session-lifecycle.md#execution) |
| [`turnSnapshot`](../../src/clients/web/client.ts#L1557) | Function | id, runId | [Feature context](implementation/session-lifecycle.md#execution) |
| [`turnIsActive`](../../src/clients/web/client.ts#L1563) | Function | turn | [Feature context](implementation/session-lifecycle.md#execution) |
| [`waitForTurnAndRuntime`](../../src/clients/web/client.ts#L1566) | Function | id, runId, authentication | [Feature context](implementation/session-lifecycle.md#execution) |
| [`finishClose`](../../src/clients/web/client.ts#L1587) | Function | id, previousTabs | [Feature context](implementation/session-lifecycle.md#execution) |
| [`confirmSessionClose`](../../src/clients/web/client.ts#L1593) | Function |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`openFromSidebar`](../../src/clients/web/client.ts#L1705) | Function | id | [Feature context](implementation/session-lifecycle.md#execution) |
| [`identifyLiveThinking`](../../src/clients/web/client.ts#L1741) | Function | message | [Feature context](implementation/models.md#mechanisms) |
| [`renderConversation`](../../src/clients/web/client.ts#L1757) | Function |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`historyProblem`](../../src/clients/web/client.ts#L1988) | Function |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`resetHistoryRecovery`](../../src/clients/web/client.ts#L1992) | Function | more | [Feature context](implementation/saved-history.md#mechanisms) |
| [`uncoveredHistoryRun`](../../src/clients/web/client.ts#L2008) | Function |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`scheduleHistoryRecovery`](../../src/clients/web/client.ts#L2019) | Function | more | [Feature context](implementation/saved-history.md#mechanisms) |
| [`loadHistory`](../../src/clients/web/client.ts#L2028) | Function | more | [Feature context](implementation/saved-history.md#mechanisms) |
| [`stopStream`](../../src/clients/web/client.ts#L2134) | Function |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`renderFrame`](../../src/clients/web/client.ts#L2140) | Module value | `number \| undefined` | [Feature context](implementation/read-conversation.md#behavior) |
| [`scheduleStreamRender`](../../src/clients/web/client.ts#L2141) | Function |  | [Feature context](implementation/reconnect.md#execution) |
| [`stream`](../../src/clients/web/client.ts#L2149) | Function | id, epoch | [Feature context](implementation/reconnect.md#execution) |
| [`select`](../../src/clients/web/client.ts#L2287) | Function | id | [Feature context](implementation/reconnect.md#execution) |
| [`connection`](../../src/clients/web/client.ts#L2363) | Function | status | [Feature context](implementation/read-conversation.md#connection-status) |
| [`refresh`](../../src/clients/web/client.ts#L2369) | Function |  | [Feature context](implementation/reconnect.md#execution) |
| [`poll`](../../src/clients/web/client.ts#L2434) | Function |  | [Feature context](implementation/reconnect.md#execution) |
| [`disconnect`](../../src/clients/web/client.ts#L2462) | Function | reason | [Feature context](implementation/reconnect.md#execution) |
| [`connect`](../../src/clients/web/client.ts#L2495) | Function |  | [Feature context](implementation/reconnect.md#execution) |
| [`submit`](../../src/clients/web/client.ts#L2531) | Function |  | [Feature context](implementation/send-message.md#mechanisms) |
| [`browse`](../../src/clients/web/client.ts#L2634) | Function | path | [Feature context](implementation/models.md#execution) |
| [`renderModels`](../../src/clients/web/client.ts#L2683) | Function |  | [Feature context](implementation/models.md#mechanisms) |
| [`showModels`](../../src/clients/web/client.ts#L2711) | Function |  | [Feature context](implementation/models.md#mechanisms) |
| [`showThinking`](../../src/clients/web/client.ts#L2762) | Function | choice | [Feature context](implementation/models.md#mechanisms) |
| [`changeModel`](../../src/clients/web/client.ts#L2823) | Function | choice, thinkingLevel | [Feature context](implementation/models.md#mechanisms) |
| [`newSession`](../../src/clients/web/client.ts#L2868) | Function |  | [Feature context](implementation/models.md#execution) |
| [`createSession`](../../src/clients/web/client.ts#L2876) | Function |  | [Feature context](implementation/models.md#execution) |
| [`resetCloseDialog`](../../src/clients/web/client.ts#L2972) | Function |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`dismissCloseDialog`](../../src/clients/web/client.ts#L2985) | Function |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`viewport`](../../src/clients/web/client.ts#L105) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`resume`](../../src/clients/web/client.ts#L3097) | Function |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`savedHistoryWarning`](../../src/clients/web/client.ts#L1060) | Function | | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`openKnowledgeReader`](../../src/clients/web/client.ts#L273) | Function | kind, key | [Feature context](implementation/memory.md#behavior) |
| [`closeKnowledgeReader`](../../src/clients/web/client.ts#L288) | Function | restoreFocus | [Feature context](implementation/memory.md#behavior) |
| [`sameLibraryReference`](../../src/clients/web/client.ts#L270) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`libraryFailure`](../../src/clients/web/client.ts#L319) | Function | error, feedback | [Feature context](implementation/library.md#mechanisms) |
| [`libraryMetadata`](../../src/clients/web/client.ts#L323) | Function | item | [Feature context](implementation/library.md#behavior) |
| [`renderLibraryReferences`](../../src/clients/web/client.ts#L334) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`renderLibraryItems`](../../src/clients/web/client.ts#L363) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`renderLibraryReader`](../../src/clients/web/client.ts#L383) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`loadLibraryReferences`](../../src/clients/web/client.ts#L417) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`loadLibraryItems`](../../src/clients/web/client.ts#L446) | Function | query | [Feature context](implementation/library.md#mechanisms) |
| [`readLibraryItem`](../../src/clients/web/client.ts#L471) | Function | reference, title, key | [Feature context](implementation/library.md#mechanisms) |
| [`changeLibraryReference`](../../src/clients/web/client.ts#L499) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`libraryActive`](../../src/clients/web/client.ts#L538) | Function |  | [Feature context](implementation/library.md#mechanisms) |
| [`clearLibrary`](../../src/clients/web/client.ts#L541) | Function |  | [Feature context](implementation/library.md#mechanisms) |
| [`clearRetiredHistory`](../../src/clients/web/client.ts#L846) | Function | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`memoryConfigured`](../../src/clients/web/client.ts#L552) | Function |  | [Feature context](implementation/memory.md#behavior) |
| [`memoryReady`](../../src/clients/web/client.ts#L555) | Function |  | [Feature context](implementation/memory.md#behavior) |
| [`renderMemoryPanel`](../../src/clients/web/client.ts#L558) | Function | state | [Feature context](implementation/memory.md#behavior) |
| [`loadRecentMemory`](../../src/clients/web/client.ts#L659) | Function | refresh | [Feature context](implementation/memory.md#execution) |
| [`setSidebarView`](../../src/clients/web/client.ts#L671) | Function | view | [Feature context](implementation/memory.md#execution) |
| [`updateClientCapabilityView`](../../src/clients/web/client.ts#L698) | Function |  | [Feature context](implementation/memory.md#execution) |
| [`reloadClientCapabilities`](../../src/clients/web/client.ts#L747) | Function |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`memoryView`](../../src/clients/web/client.ts#L114) | Module value |  | [Feature context](implementation/memory.md#behavior) |
| [`memoryQuery`](../../src/clients/web/client.ts#L115) | Module value |  | [Feature context](implementation/memory.md#behavior) |
| [`memoryResults`](../../src/clients/web/client.ts#L116) | Module value |  | [Feature context](implementation/memory.md#behavior) |
| [`memoryReader`](../../src/clients/web/client.ts#L117) | Module value |  | [Feature context](implementation/memory.md#behavior) |
| [`memoryText`](../../src/clients/web/client.ts#L118) | Module value |  | [Feature context](implementation/memory.md#behavior) |
| [`memorySearchMore`](../../src/clients/web/client.ts#L121) | Module value |  | [Feature context](implementation/memory.md#behavior) |
| [`memoryReadMore`](../../src/clients/web/client.ts#L122) | Module value |  | [Feature context](implementation/memory.md#behavior) |
| [`clientCapabilities`](../../src/clients/web/client.ts#L143) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`clientCapabilityGeneration`](../../src/clients/web/client.ts#L144) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`clientCapabilityRequestPending`](../../src/clients/web/client.ts#L145) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`memoryPanel`](../../src/clients/web/client.ts#L147) | Module value |  | [Feature context](implementation/memory.md#behavior) |
| [`connectionBadge`](../../src/clients/web/client.ts#L123) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`hostDialog`](../../src/clients/web/client.ts#L124) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`hostRetry`](../../src/clients/web/client.ts#L125) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`libraryCapabilityStatus`](../../src/clients/web/client.ts#L112) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`librarySearch`](../../src/clients/web/client.ts#L113) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`clientCapabilityState`](../../src/clients/web/client.ts#L146) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`ConnectionStatus`](../../src/clients/web/client.ts#L258) | Type alias |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`connectionStatus`](../../src/clients/web/client.ts#L259) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`streamRecoveryPending`](../../src/clients/web/client.ts#L212) | Module value |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`invalidateClientCapabilities`](../../src/clients/web/client.ts#L742) | Function |  | [Feature context](implementation/read-conversation.md#connection-status) |
| [`renderConnectionStatus`](../../src/clients/web/client.ts#L2326) | Function |  | [Feature context](implementation/read-conversation.md#connection-status) |

## src/clients/web/conversation.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/conversation.ts) · 646 lines

Local dependencies: [shared/events.ts](../../src/shared/events.ts), [shared/history.ts](../../src/shared/history.ts), [clients/web/icons.ts](../../src/clients/web/icons.ts), [clients/web/markdown.ts](../../src/clients/web/markdown.ts), [clients/web/tool-command.ts](../../src/clients/web/tool-command.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SavedConversationGroup`](../../src/clients/web/conversation.ts#L9) | TypeAlias |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`groupConversationEntries`](../../src/clients/web/conversation.ts#L14) | Function | entries | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`ToolResultPairs`](../../src/clients/web/conversation.ts#L37) | Interface |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`pairToolResults`](../../src/clients/web/conversation.ts#L44) | Function | entries | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`SavedImageRenderer`](../../src/clients/web/conversation.ts#L78) | TypeAlias |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`node`](../../src/clients/web/conversation.ts#L84) | Function | tag, text, className | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`keyed`](../../src/clients/web/conversation.ts#L95) | Function | details, key, entryId | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`markdown`](../../src/clients/web/conversation.ts#L101) | Function | parent, source | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`appendImage`](../../src/clients/web/conversation.ts#L105) | Function | parent, entry, block, renderImage | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`appendMarkdownBlocks`](../../src/clients/web/conversation.ts#L125) | Function | parent, entry, renderImage | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`thinkingPresentation`](../../src/clients/web/conversation.ts#L137) | Function | source | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`thinkingDisclosureKey`](../../src/clients/web/conversation.ts#L145) | Function | identity, contentIndex | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`thinkingDisclosure`](../../src/clients/web/conversation.ts#L149) | Function | text, key, entryId | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`renderLiveMessageBlock`](../../src/clients/web/conversation.ts#L164) | Function | message, block | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`groupActivity`](../../src/clients/web/conversation.ts#L194) | Function | body, working | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`thinkingDetails`](../../src/clients/web/conversation.ts#L266) | Function | entry, block, index | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`appendRawOutput`](../../src/clients/web/conversation.ts#L278) | Function | parent, entry, renderImage, blocks | [Feature context](implementation/read-conversation.md#execution) |
| [`bashCommand`](../../src/clients/web/conversation.ts#L299) | Function | call | [Feature context](implementation/read-conversation.md#execution) |
| [`toolRun`](../../src/clients/web/conversation.ts#L317) | Function | owner, call, result, renderImage, key, options | [Feature context](implementation/read-conversation.md#execution) |
| [`appendTruncated`](../../src/clients/web/conversation.ts#L384) | Function | parent, entry | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`renderUser`](../../src/clients/web/conversation.ts#L389) | Function | entry, renderImage | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`renderAssistant`](../../src/clients/web/conversation.ts#L401) | Function | entries, renderImage, liveTools | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`renderSpecial`](../../src/clients/web/conversation.ts#L486) | Function | entry, renderImage | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`renderContext`](../../src/clients/web/conversation.ts#L514) | Function | sources, truncated | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`renderSavedConversation`](../../src/clients/web/conversation.ts#L545) | Function | entries, contextSources, contextSourcesTruncated, renderImage, liveTools | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`SavedConversationRenderer`](../../src/clients/web/conversation.ts#L569) | Class |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`SavedConversationRenderer.#entries`](../../src/clients/web/conversation.ts#L570) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`SavedConversationRenderer.#groups`](../../src/clients/web/conversation.ts#L571) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`SavedConversationRenderer.#contextSources`](../../src/clients/web/conversation.ts#L572) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`SavedConversationRenderer.#contextTruncated`](../../src/clients/web/conversation.ts#L573) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`SavedConversationRenderer.#contextSignature`](../../src/clients/web/conversation.ts#L574) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`SavedConversationRenderer.#versions`](../../src/clients/web/conversation.ts#L575) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`SavedConversationRenderer.#serial`](../../src/clients/web/conversation.ts#L576) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`SavedConversationRenderer.clear`](../../src/clients/web/conversation.ts#L578) | Method |  | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`SavedConversationRenderer.render`](../../src/clients/web/conversation.ts#L584) | Method | entries, contextSources, contextSourcesTruncated, renderImage, liveTools | [Feature context](implementation/read-conversation.md#mechanisms) |


## src/clients/web/dom.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/dom.ts) · 128 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`elementIdentity`](../../src/clients/web/dom.ts#L3) | Function | element | [Feature context](implementation/read-conversation.md#ownership) |
| [`compatible`](../../src/clients/web/dom.ts#L12) | Function | left, right | [Feature context](implementation/read-conversation.md#ownership) |
| [`synchronizeAttributes`](../../src/clients/web/dom.ts#L19) | Function | current, desired | [Feature context](implementation/read-conversation.md#ownership) |
| [`hasSamePreserveMarker`](../../src/clients/web/dom.ts#L29) | Function | current, desired | [Feature context](implementation/read-conversation.md#ownership) |
| [`reconcileElement`](../../src/clients/web/dom.ts#L35) | Function | current, desired | [Feature context](implementation/read-conversation.md#ownership) |
| [`reconcileChildren`](../../src/clients/web/dom.ts#L56) | Function | target, desired | [Feature context](implementation/read-conversation.md#ownership) |


## src/clients/web/events.ts

Feature context: [Reconnect to ongoing work](implementation/reconnect.md)

[Open source](../../src/clients/web/events.ts) · 866 lines

Local dependencies: [shared/events.ts](../../src/shared/events.ts), [shared/history.ts](../../src/shared/history.ts), [shared/sessions.ts](../../src/shared/sessions.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MAX_SSE_FRAME_BYTES`](../../src/clients/web/events.ts#L13) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_LIVE_MESSAGES`](../../src/clients/web/events.ts#L14) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_LIVE_TOOLS`](../../src/clients/web/events.ts#L15) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_LIVE_MESSAGE_BYTES`](../../src/clients/web/events.ts#L16) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`ResyncReason`](../../src/clients/web/events.ts#L18) | TypeAlias |  | [Feature context](implementation/reconnect.md#behavior) |
| [`ConversationState`](../../src/clients/web/events.ts#L20) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SseDecodeErrorCode`](../../src/clients/web/events.ts#L43) | TypeAlias |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SseDecodeError`](../../src/clients/web/events.ts#L51) | Class |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SseDecodeError.code`](../../src/clients/web/events.ts#L52) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SseDecodeError.constructor`](../../src/clients/web/events.ts#L54) | Constructor | code, message | [Feature context](implementation/reconnect.md#ownership) |
| [`EventFields`](../../src/clients/web/events.ts#L61) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SSEDecoder`](../../src/clients/web/events.ts#L69) | Class |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SSEDecoder.#line`](../../src/clients/web/events.ts#L70) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SSEDecoder.#lineBytes`](../../src/clients/web/events.ts#L71) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SSEDecoder.#pendingHighSurrogate`](../../src/clients/web/events.ts#L72) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SSEDecoder.#pendingCR`](../../src/clients/web/events.ts#L73) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SSEDecoder.#atStart`](../../src/clients/web/events.ts#L74) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SSEDecoder.#fields`](../../src/clients/web/events.ts#L75) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SSEDecoder.push`](../../src/clients/web/events.ts#L77) | Method | chunk | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SSEDecoder.#lineEnding`](../../src/clients/web/events.ts#L120) | Method | endingBytes, frames | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SSEDecoder.#dispatch`](../../src/clients/web/events.ts#L156) | Method |  | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SSEDecoder.#emptyFields`](../../src/clients/web/events.ts#L181) | Method |  | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SSEDecoder.#fail`](../../src/clients/web/events.ts#L185) | Method | code, message | [Feature context](implementation/reconnect.md#mechanisms) |
| [`emptyConversationState`](../../src/clients/web/events.ts#L190) | Function | sessionId | [Feature context](implementation/reconnect.md#ownership) |
| [`CursorParts`](../../src/clients/web/events.ts#L210) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`cursorParts`](../../src/clients/web/events.ts#L216) | Function | cursor | [Feature context](implementation/reconnect.md#ownership) |
| [`copyTurn`](../../src/clients/web/events.ts#L226) | Function | value | [Feature context](implementation/reconnect.md#ownership) |
| [`copyMessage`](../../src/clients/web/events.ts#L231) | Function | value | [Feature context](implementation/reconnect.md#ownership) |
| [`copyTool`](../../src/clients/web/events.ts#L246) | Function | value | [Feature context](implementation/reconnect.md#ownership) |
| [`copyHistory`](../../src/clients/web/events.ts#L250) | Function | value | [Feature context](implementation/reconnect.md#ownership) |
| [`mergeHistoryEntries`](../../src/clients/web/events.ts#L273) | Function | previous, incoming | [Feature context](implementation/reconnect.md#ownership) |
| [`utf8Bytes`](../../src/clients/web/events.ts#L289) | Function | character | [Feature context](implementation/reconnect.md#ownership) |
| [`isHighSurrogate`](../../src/clients/web/events.ts#L297) | Function | character | [Feature context](implementation/reconnect.md#ownership) |
| [`isLowSurrogate`](../../src/clients/web/events.ts#L302) | Function | character | [Feature context](implementation/reconnect.md#ownership) |
| [`isTerminal`](../../src/clients/web/events.ts#L307) | Function | status | [Feature context](implementation/reconnect.md#mechanisms) |
| [`coveredLiveRun`](../../src/clients/web/events.ts#L316) | Function | history, liveRunId, activeTurn, latestTurn, nativeExecution | [Feature context](implementation/reconnect.md#mechanisms) |
| [`applyCoveredHistory`](../../src/clients/web/events.ts#L335) | Function | state | [Feature context](implementation/reconnect.md#mechanisms) |
| [`preserveCompatiblePrefix`](../../src/clients/web/events.ts#L355) | Function | previous, incoming, truncated | [Feature context](implementation/reconnect.md#mechanisms) |
| [`mergeSnapshotMessage`](../../src/clients/web/events.ts#L364) | Function | previous, incoming | [Feature context](implementation/reconnect.md#mechanisms) |
| [`copyMessageBlock`](../../src/clients/web/events.ts#L391) | Function | block | [Feature context](implementation/reconnect.md#mechanisms) |
| [`mergeSnapshotTool`](../../src/clients/web/events.ts#L397) | Function | previous, incoming | [Feature context](implementation/reconnect.md#mechanisms) |
| [`upsertSnapshotMessage`](../../src/clients/web/events.ts#L408) | Function | messages, value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`upsertSnapshotTool`](../../src/clients/web/events.ts#L424) | Function | tools, value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`snapshotState`](../../src/clients/web/events.ts#L437) | Function | state, frame | [Feature context](implementation/reconnect.md#mechanisms) |
| [`upsertMessage`](../../src/clients/web/events.ts#L537) | Function | messages, value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`appendDelta`](../../src/clients/web/events.ts#L557) | Function | messages, messageId, delta, truncated, blockDelta | [Feature context](implementation/reconnect.md#mechanisms) |
| [`messageThinkingBytes`](../../src/clients/web/events.ts#L652) | Function | message | [Feature context](implementation/reconnect.md#mechanisms) |
| [`upsertTool`](../../src/clients/web/events.ts#L660) | Function | tools, value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`reduceFrame`](../../src/clients/web/events.ts#L679) | Function | state, frame | [Feature context](implementation/reconnect.md#mechanisms) |
| [`reconcileHistory`](../../src/clients/web/events.ts#L833) | Function | state, page | [Feature context](implementation/reconnect.md#mechanisms) |
| [`visibleLiveContent`](../../src/clients/web/events.ts#L841) | Function | state, entries | [Feature context](implementation/reconnect.md#mechanisms) |
| [`clearRetiredProjection`](../../src/clients/web/events.ts#L260) | Function | | [Feature context](implementation/history-retirement.md#mechanisms) |


## src/clients/web/icons.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/icons.ts) · 43 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ActionIcon`](../../src/clients/web/icons.ts#L3) | TypeAlias |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`actionIcon`](../../src/clients/web/icons.ts#L5) | Function | name | [Feature context](implementation/read-conversation.md#execution) |
| [`labelWithIcon`](../../src/clients/web/icons.ts#L31) | Function | button, text, name, leading | [Feature context](implementation/read-conversation.md#execution) |


## src/clients/web/input.ts

Feature context: [Compose a message](implementation/compose-message.md)

[Open source](../../src/clients/web/input.ts) · 306 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`BackspaceHold`](../../src/clients/web/input.ts#L3) | Interface |  | [Feature context](implementation/compose-message.md#behavior) |
| [`MAX_HEIGHT_PX`](../../src/clients/web/input.ts#L9) | Module value | Inferred from initializer | [Feature context](implementation/compose-message.md#behavior) |
| [`MIN_HEIGHT_PX`](../../src/clients/web/input.ts#L10) | Module value | Inferred from initializer | [Feature context](implementation/compose-message.md#behavior) |
| [`VIEWPORT_HEIGHT_RATIO`](../../src/clients/web/input.ts#L11) | Module value | Inferred from initializer | [Feature context](implementation/compose-message.md#behavior) |
| [`setupComposer`](../../src/clients/web/input.ts#L13) | Function | input, form, scroll | [Feature context](implementation/compose-message.md#mechanisms) |
| [`setupComposer.dispose`](../../src/clients/web/input.ts#L277) | Method | — | [Feature context](implementation/compose-message.md#verification) |


## src/clients/web/markdown.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/markdown.ts) · 175 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`record`](../../src/clients/web/markdown.ts#L4) | Function | value | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`text`](../../src/clients/web/markdown.ts#L9) | Function | value | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`entities`](../../src/clients/web/markdown.ts#L12) | Function | value | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`safeLink`](../../src/clients/web/markdown.ts#L33) | Function | value | [Feature context](implementation/read-conversation.md#mechanisms) |
| [`renderMarkdown`](../../src/clients/web/markdown.ts#L42) | Function | parent, source, minimumHeadingLevel | [Feature context](implementation/read-conversation.md#mechanisms) |


## src/clients/web/memory.ts

Feature context: [Search and read Memory](implementation/memory.md)

[Open source](../../src/clients/web/memory.ts) · 298 lines

Local dependencies: [shared/memory.ts](../../src/shared/memory.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MemoryResult`](../../src/clients/web/memory.ts#L16) | TypeAlias |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanelState`](../../src/clients/web/memory.ts#L18) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryRequest`](../../src/clients/web/memory.ts#L32) | TypeAlias |  | [Feature context](implementation/memory.md#mechanisms) |
| [`StateChange`](../../src/clients/web/memory.ts#L33) | TypeAlias |  | [Feature context](implementation/memory.md#mechanisms) |
| [`emptyState`](../../src/clients/web/memory.ts#L35) | Function | query | [Feature context](implementation/memory.md#mechanisms) |
| [`errorCode`](../../src/clients/web/memory.ts#L51) | Function | error | [Feature context](implementation/memory.md#mechanisms) |
| [`errorText`](../../src/clients/web/memory.ts#L62) | Function | error | [Feature context](implementation/memory.md#mechanisms) |
| [`copyState`](../../src/clients/web/memory.ts#L78) | Function | state | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel`](../../src/clients/web/memory.ts#L86) | Class |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.#request`](../../src/clients/web/memory.ts#L87) | Property |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.#changed`](../../src/clients/web/memory.ts#L88) | Property |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.#state`](../../src/clients/web/memory.ts#L89) | Property |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.#searchGeneration`](../../src/clients/web/memory.ts#L90) | Property |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.#readGeneration`](../../src/clients/web/memory.ts#L91) | Property |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.constructor`](../../src/clients/web/memory.ts#L93) | Constructor | request, changed | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.state`](../../src/clients/web/memory.ts#L98) | GetAccessor |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.setQuery`](../../src/clients/web/memory.ts#L102) | Method | query | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.search`](../../src/clients/web/memory.ts#L109) | Method | query | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.#resetSearch`](../../src/clients/web/memory.ts#L126) | Method | query | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.continueSearch`](../../src/clients/web/memory.ts#L131) | Method |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.#loadPage`](../../src/clients/web/memory.ts#L140) | Method | searchGeneration, query, cursor | [Feature context](implementation/memory.md#execution) |
| [`MemoryPanel.read`](../../src/clients/web/memory.ts#L178) | Method | id, revision, updatedAt | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.continueReading`](../../src/clients/web/memory.ts#L227) | Method |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.closeReader`](../../src/clients/web/memory.ts#L275) | Method |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.clear`](../../src/clients/web/memory.ts#L288) | Method |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryPanel.#emit`](../../src/clients/web/memory.ts#L295) | Method |  | [Feature context](implementation/memory.md#mechanisms) |

## src/clients/web/page.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/page.ts) · 1050 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`HOST_PAGE`](../../src/clients/web/page.ts#L1) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`STYLE`](../../src/clients/web/page.ts#L197) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |

## src/clients/web/script.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/script.ts) · 41 lines

Local dependencies: [clients/web/memory.ts](../../src/clients/web/memory.ts), [shared/memory.ts](../../src/shared/memory.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`modules`](../../src/clients/web/script.ts#L6) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`BROWSER_ASSETS`](../../src/clients/web/script.ts#L29) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |
| [`BROWSER_SCRIPT`](../../src/clients/web/script.ts#L41) | Module value | Inferred from initializer | [Feature context](implementation/read-conversation.md#behavior) |


## src/clients/web/tool-command.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/tool-command.ts) · 46 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`CommandPresentation`](../../src/clients/web/tool-command.ts#L3) | Interface |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`commandLines`](../../src/clients/web/tool-command.ts#L9) | Function | command | [Feature context](implementation/read-conversation.md#execution) |
| [`commandPresentation`](../../src/clients/web/tool-command.ts#L15) | Function | command | [Feature context](implementation/read-conversation.md#execution) |
| [`appendToolCommand`](../../src/clients/web/tool-command.ts#L28) | Function | summary, command | [Feature context](implementation/read-conversation.md#execution) |


## src/clients/web/transport.ts

Feature context: [Read and navigate a conversation](implementation/read-conversation.md)

[Open source](../../src/clients/web/transport.ts) · 58 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ApiError`](../../src/clients/web/transport.ts#L2) | Class |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`ApiError.status`](../../src/clients/web/transport.ts#L3) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`ApiError.code`](../../src/clients/web/transport.ts#L4) | Property |  | [Feature context](implementation/read-conversation.md#behavior) |
| [`ApiError.constructor`](../../src/clients/web/transport.ts#L5) | Constructor | status, code, message | [Feature context](implementation/browser-access.md#mechanisms) |
| [`headers`](../../src/clients/web/transport.ts#L11) | Function |  | [Feature context](implementation/browser-access.md#mechanisms) |
| [`responseError`](../../src/clients/web/transport.ts#L14) | Function | response | [Feature context](implementation/browser-access.md#mechanisms) |
| [`api`](../../src/clients/web/transport.ts#L35) | Function | path, body | [Feature context](implementation/browser-access.md#mechanisms) |
| [`message`](../../src/clients/web/transport.ts#L56) | Function | error | [Feature context](implementation/browser-access.md#mechanisms) |


## src/local/files.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/local/files.ts) · 65 lines

Local dependencies: [local/paths.ts](../../src/local/paths.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`prepareDataDirectory`](../../src/local/files.ts#L6) | Function | path | [Feature context](implementation/host-service.md#mechanisms) |
| [`readPrivateFile`](../../src/local/files.ts#L16) | Function | path | [Feature context](implementation/host-service.md#mechanisms) |
| [`createPrivateFile`](../../src/local/files.ts#L37) | Function | path, contents | [Feature context](implementation/host-service.md#mechanisms) |
| [`readCredential`](../../src/local/files.ts#L51) | Function | dataDir | [Feature context](implementation/host-service.md#mechanisms) |


## src/local/paths.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/local/paths.ts) · 50 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`HostMode`](../../src/local/paths.ts#L5) | TypeAlias |  | [Feature context](implementation/host-service.md#behavior) |
| [`dataDirectory`](../../src/local/paths.ts#L7) | Function | mode | [Feature context](implementation/host-service.md#mechanisms) |
| [`hasCode`](../../src/local/paths.ts#L11) | Function | error, code | [Feature context](implementation/host-service.md#mechanisms) |
| [`canonicalDestination`](../../src/local/paths.ts#L15) | Function | path | [Feature context](implementation/host-service.md#mechanisms) |
| [`validateDataDirectory`](../../src/local/paths.ts#L27) | Function | path | [Feature context](implementation/host-service.md#mechanisms) |


## src/runtime/message-identity.ts

Feature context: [Read saved history](implementation/saved-history.md)

[Open source](../../src/runtime/message-identity.ts) · 52 lines

Local dependencies: [runtime/pi-process.ts](../../src/runtime/pi-process.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`canonical`](../../src/runtime/message-identity.ts#L5) | Function | value, depth | [Feature context](implementation/saved-history.md#ownership) |
| [`nextMessageKey`](../../src/runtime/message-identity.ts#L17) | Function | message, counts | [Feature context](implementation/saved-history.md#ownership) |
| [`savedMessageKeys`](../../src/runtime/message-identity.ts#L32) | Function | entries | [Feature context](implementation/saved-history.md#ownership) |


## src/runtime/pi-history-budget.ts

Feature context: [Read saved history](implementation/saved-history.md)

[Open source](../../src/runtime/pi-history-budget.ts) · 101 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MAX_ACTIVE_READS`](../../src/runtime/pi-history-budget.ts#L1) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_QUEUED_READS`](../../src/runtime/pi-history-budget.ts#L2) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadBudgetError`](../../src/runtime/pi-history-budget.ts#L4) | Class |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadBudgetError.constructor`](../../src/runtime/pi-history-budget.ts#L5) | Constructor |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`Waiter`](../../src/runtime/pi-history-budget.ts#L11) | Interface |  | [Feature context](implementation/saved-history.md#behavior) |
| [`abortError`](../../src/runtime/pi-history-budget.ts#L17) | Function |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryReadBudget`](../../src/runtime/pi-history-budget.ts#L23) | Class |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadBudget.#active`](../../src/runtime/pi-history-budget.ts#L24) | Property |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadBudget.#queue`](../../src/runtime/pi-history-budget.ts#L25) | Property |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadBudget.run`](../../src/runtime/pi-history-budget.ts#L27) | Method | operation, signal, { cancelQueuedOnly = false } | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryReadBudget.#release`](../../src/runtime/pi-history-budget.ts#L73) | Method |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`historyReadBudget`](../../src/runtime/pi-history-budget.ts#L92) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`runWithHistoryReadBudget`](../../src/runtime/pi-history-budget.ts#L95) | Function | operation, signal, options | [Feature context](implementation/saved-history.md#mechanisms) |


## src/runtime/pi-history.ts

Feature context: [Read saved history](implementation/saved-history.md)

[Open source](../../src/runtime/pi-history.ts) · 348 lines

Local dependencies: [runtime/pi-history-budget.ts](../../src/runtime/pi-history-budget.ts), [runtime/pi-process.ts](../../src/runtime/pi-process.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MAX_SOURCE_BYTES`](../../src/runtime/pi-history.ts#L7) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_RECORD_BYTES`](../../src/runtime/pi-history.ts#L8) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_ENTRIES`](../../src/runtime/pi-history.ts#L9) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_NATIVE_ID_BYTES`](../../src/runtime/pi-history.ts#L10) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_TIMESTAMP_BYTES`](../../src/runtime/pi-history.ts#L11) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`READ_CHUNK_BYTES`](../../src/runtime/pi-history.ts#L12) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`REVISION_PATTERN`](../../src/runtime/pi-history.ts#L13) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadError`](../../src/runtime/pi-history.ts#L15) | Class |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadError.status`](../../src/runtime/pi-history.ts#L16) | Property |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadError.code`](../../src/runtime/pi-history.ts#L17) | Property |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryReadError.constructor`](../../src/runtime/pi-history.ts#L19) | Constructor | status, code, message | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryPrefix`](../../src/runtime/pi-history.ts#L27) | Interface |  | [Feature context](implementation/saved-history.md#behavior) |
| [`SavedHistory`](../../src/runtime/pi-history.ts#L32) | Interface |  | [Feature context](implementation/saved-history.md#behavior) |
| [`SavedHistoryReadOptions`](../../src/runtime/pi-history.ts#L40) | Interface |  | [Feature context](implementation/saved-history.md#behavior) |
| [`changed`](../../src/runtime/pi-history.ts#L50) | Function |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`invalid`](../../src/runtime/pi-history.ts#L54) | Function |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`unavailable`](../../src/runtime/pi-history.ts#L58) | Function |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`overLimit`](../../src/runtime/pi-history.ts#L62) | Function |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`busy`](../../src/runtime/pi-history.ts#L70) | Function |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`isRecord`](../../src/runtime/pi-history.ts#L78) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`errorCode`](../../src/runtime/pi-history.ts#L82) | Function | error | [Feature context](implementation/saved-history.md#mechanisms) |
| [`openError`](../../src/runtime/pi-history.ts#L88) | Function | error, hasPrefix | [Feature context](implementation/saved-history.md#mechanisms) |
| [`validatePrefix`](../../src/runtime/pi-history.ts#L96) | Function | prefix | [Feature context](implementation/saved-history.md#mechanisms) |
| [`sameIdentity`](../../src/runtime/pi-history.ts#L105) | Function | first, second | [Feature context](implementation/saved-history.md#mechanisms) |
| [`sameReadMetadata`](../../src/runtime/pi-history.ts#L112) | Function | first, second | [Feature context](implementation/saved-history.md#mechanisms) |
| [`assertSafeFile`](../../src/runtime/pi-history.ts#L123) | Function | info | [Feature context](implementation/saved-history.md#mechanisms) |
| [`assertPathIdentity`](../../src/runtime/pi-history.ts#L129) | Function | file, identity, hasPrefix | [Feature context](implementation/saved-history.md#mechanisms) |
| [`readBoundary`](../../src/runtime/pi-history.ts#L141) | Function | handle, byteLength | [Feature context](implementation/saved-history.md#mechanisms) |
| [`validTimestamp`](../../src/runtime/pi-history.ts#L161) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`parseRecord`](../../src/runtime/pi-history.ts#L173) | Function | buffer | [Feature context](implementation/saved-history.md#mechanisms) |
| [`parseEntries`](../../src/runtime/pi-history.ts#L193) | Function | content, completeBytes, options | [Feature context](implementation/saved-history.md#mechanisms) |
| [`makeRevision`](../../src/runtime/pi-history.ts#L254) | Function | dev, ino, content | [Feature context](implementation/saved-history.md#mechanisms) |
| [`completedBytes`](../../src/runtime/pi-history.ts#L266) | Function | content | [Feature context](implementation/saved-history.md#mechanisms) |
| [`readSavedHistorySnapshot`](../../src/runtime/pi-history.ts#L270) | Function | options, prefixBytes | [Feature context](implementation/saved-history.md#mechanisms) |
| [`readSavedHistory`](../../src/runtime/pi-history.ts#L336) | Function | options | [Feature context](implementation/saved-history.md#mechanisms) |


## src/runtime/pi-models.ts

Feature context: [Create and return to a conversation](implementation/session-lifecycle.md)

[Open source](../../src/runtime/pi-models.ts) · 57 lines

Local dependencies: [shared/discovery.ts](../../src/shared/discovery.ts), [shared/thinking.ts](../../src/shared/thinking.ts), [runtime/pi-rpc.ts](../../src/runtime/pi-rpc.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`parsePiSessionModels`](../../src/runtime/pi-models.ts#L6) | Function | value | [Feature context](implementation/models.md#mechanisms) |


## src/runtime/pi-process.ts

Feature context: [Create and return to a conversation](implementation/session-lifecycle.md)

[Open source](../../src/runtime/pi-process.ts) · 941 lines

Local dependencies: [local/paths.ts](../../src/local/paths.ts), [shared/discovery.ts](../../src/shared/discovery.ts), [shared/images.ts](../../src/shared/images.ts), [shared/sessions.ts](../../src/shared/sessions.ts), [shared/thinking.ts](../../src/shared/thinking.ts), [runtime/pi-models.ts](../../src/runtime/pi-models.ts), [runtime/pi-rpc.ts](../../src/runtime/pi-rpc.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`exec`](../../src/runtime/pi-process.ts#L18) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SUPPORTED_PI_VERSION`](../../src/runtime/pi-process.ts#L19) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`RuntimeState`](../../src/runtime/pi-process.ts#L20) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiOptions`](../../src/runtime/pi-process.ts#L21) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionState`](../../src/runtime/pi-process.ts#L41) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`RunResult`](../../src/runtime/pi-process.ts#L51) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`NativeExecutionResult`](../../src/runtime/pi-process.ts#L55) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`ActiveExecution`](../../src/runtime/pi-process.ts#L59) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`NativeExecutionEvent`](../../src/runtime/pi-process.ts#L61) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiEntry`](../../src/runtime/pi-process.ts#L64) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`Listener`](../../src/runtime/pi-process.ts#L69) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`StateListener`](../../src/runtime/pi-process.ts#L70) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`NativeExecutionListener`](../../src/runtime/pi-process.ts#L71) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`Subscription`](../../src/runtime/pi-process.ts#L72) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`Run`](../../src/runtime/pi-process.ts#L76) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`NativeRun`](../../src/runtime/pi-process.ts#L88) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`ActiveRun`](../../src/runtime/pi-process.ts#L94) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`UiResponse`](../../src/runtime/pi-process.ts#L95) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`sessionState`](../../src/runtime/pi-process.ts#L101) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`isSelectedModel`](../../src/runtime/pi-process.ts#L135) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`sessionEntries`](../../src/runtime/pi-process.ts#L145) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`verifyPiConfiguration`](../../src/runtime/pi-process.ts#L174) | Function | configuration, cwd, env, timeout | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess`](../../src/runtime/pi-process.ts#L217) | Class |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#state`](../../src/runtime/pi-process.ts#L218) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#child`](../../src/runtime/pi-process.ts#L219) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#rpc`](../../src/runtime/pi-process.ts#L220) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#listeners`](../../src/runtime/pi-process.ts#L221) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#stateListeners`](../../src/runtime/pi-process.ts#L222) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#nativeExecutionListeners`](../../src/runtime/pi-process.ts#L223) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#dialogs`](../../src/runtime/pi-process.ts#L224) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#requestMs`](../../src/runtime/pi-process.ts#L225) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#shutdownMs`](../../src/runtime/pi-process.ts#L226) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#closed`](../../src/runtime/pi-process.ts#L227) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#stderr`](../../src/runtime/pi-process.ts#L228) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#run`](../../src/runtime/pi-process.ts#L229) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#lastNativeExecution`](../../src/runtime/pi-process.ts#L230) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#stopping`](../../src/runtime/pi-process.ts#L231) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.#expectedExit`](../../src/runtime/pi-process.ts#L232) | Property |  | [Feature context](implementation/host-service.md#mechanisms) |
| [`PiProcess.#error`](../../src/runtime/pi-process.ts#L233) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiProcess.constructor`](../../src/runtime/pi-process.ts#L235) | Constructor | child, requestMs, shutdownMs | [Feature context](implementation/session-lifecycle.md#execution) |
| [`PiProcess.start`](../../src/runtime/pi-process.ts#L280) | Method | options | [Feature context](implementation/session-lifecycle.md#execution) |
| [`PiProcess.state`](../../src/runtime/pi-process.ts#L404) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.pid`](../../src/runtime/pi-process.ts#L407) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.stderrTail`](../../src/runtime/pi-process.ts#L410) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.isIdle`](../../src/runtime/pi-process.ts#L414) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`PiProcess.activeExecution`](../../src/runtime/pi-process.ts#L423) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.subscribe`](../../src/runtime/pi-process.ts#L431) | Method | listener, options | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.subscribeState`](../../src/runtime/pi-process.ts#L440) | Method | listener | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.subscribeNativeExecution`](../../src/runtime/pi-process.ts#L446) | Method | listener | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.getState`](../../src/runtime/pi-process.ts#L459) | Method |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.getAvailableModels`](../../src/runtime/pi-process.ts#L469) | Method |  | [Feature context](implementation/models.md#mechanisms) |
| [`PiProcess.getAvailableThinkingLevels`](../../src/runtime/pi-process.ts#L475) | Method |  | [Feature context](implementation/models.md#mechanisms) |
| [`PiProcess.setThinkingLevel`](../../src/runtime/pi-process.ts#L498) | Method | level | [Feature context](implementation/models.md#mechanisms) |
| [`PiProcess.setModel`](../../src/runtime/pi-process.ts#L507) | Method | provider, model | [Feature context](implementation/models.md#mechanisms) |
| [`PiProcess.getMessages`](../../src/runtime/pi-process.ts#L536) | Method |  | [Feature context](implementation/models.md#mechanisms) |
| [`PiProcess.getEntries`](../../src/runtime/pi-process.ts#L552) | Method |  | [Feature context](implementation/models.md#mechanisms) |
| [`PiProcess.supportsImages`](../../src/runtime/pi-process.ts#L562) | Method |  | [Feature context](implementation/models.md#mechanisms) |
| [`PiProcess.startRun`](../../src/runtime/pi-process.ts#L598) | Method | message, images | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.run`](../../src/runtime/pi-process.ts#L668) | Method | message | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.abort`](../../src/runtime/pi-process.ts#L674) | Method |  | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.respondToUi`](../../src/runtime/pi-process.ts#L679) | Method | response | [Feature context](implementation/stop-work.md#mechanisms) |
| [`PiProcess.stop`](../../src/runtime/pi-process.ts#L702) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`PiProcess.#stop`](../../src/runtime/pi-process.ts#L707) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`PiProcess.#finish`](../../src/runtime/pi-process.ts#L726) | Method | run, result | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#rejectRun`](../../src/runtime/pi-process.ts#L734) | Method | run, error | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#fail`](../../src/runtime/pi-process.ts#L742) | Method | error | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#onRecord`](../../src/runtime/pi-process.ts#L751) | Method | record | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#setState`](../../src/runtime/pi-process.ts#L805) | Method | state | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.#beginNativeRun`](../../src/runtime/pi-process.ts#L813) | Method |  | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#finishNativeRun`](../../src/runtime/pi-process.ts#L821) | Method | run, result | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#transferHandledRun`](../../src/runtime/pi-process.ts#L829) | Method | run | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#interruptRun`](../../src/runtime/pi-process.ts#L856) | Method | error | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#publishNativeExecution`](../../src/runtime/pi-process.ts#L872) | Method | event | [Feature context](implementation/send-message.md#mechanisms) |
| [`PiProcess.#notifyNativeExecutionListener`](../../src/runtime/pi-process.ts#L878) | Method | listener, event | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.#notifyStateListener`](../../src/runtime/pi-process.ts#L890) | Method | listener, state | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`PiProcess.#hasInteractiveObservers`](../../src/runtime/pi-process.ts#L899) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`PiProcess.#cancelDialogs`](../../src/runtime/pi-process.ts#L903) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`PiProcess.#uiRequest`](../../src/runtime/pi-process.ts#L908) | Method | record | [Feature context](implementation/stop-work.md#mechanisms) |
| [`PiProcess.#clearDialogs`](../../src/runtime/pi-process.ts#L946) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |


## src/runtime/pi-rpc.ts

Feature context: [Create and return to a conversation](implementation/session-lifecycle.md)

[Open source](../../src/runtime/pi-rpc.ts) · 176 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`RpcRecord`](../../src/runtime/pi-rpc.ts#L4) | TypeAlias |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`RpcCommandError`](../../src/runtime/pi-rpc.ts#L7) | Class |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`RpcCommandError.command`](../../src/runtime/pi-rpc.ts#L8) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`RpcCommandError.rejection`](../../src/runtime/pi-rpc.ts#L9) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`RpcCommandError.constructor`](../../src/runtime/pi-rpc.ts#L11) | Constructor | command, rejection | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`isRecord`](../../src/runtime/pi-rpc.ts#L19) | Function | value | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`Pending`](../../src/runtime/pi-rpc.ts#L23) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc`](../../src/runtime/pi-rpc.ts#L31) | Class |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#input`](../../src/runtime/pi-rpc.ts#L32) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#record`](../../src/runtime/pi-rpc.ts#L33) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#failure`](../../src/runtime/pi-rpc.ts#L34) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#timeout`](../../src/runtime/pi-rpc.ts#L35) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#pending`](../../src/runtime/pi-rpc.ts#L36) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#decoder`](../../src/runtime/pi-rpc.ts#L37) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#buffer`](../../src/runtime/pi-rpc.ts#L38) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#nextId`](../../src/runtime/pi-rpc.ts#L39) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#closed`](../../src/runtime/pi-rpc.ts#L40) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#writes`](../../src/runtime/pi-rpc.ts#L41) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.#queuedBytes`](../../src/runtime/pi-rpc.ts#L42) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PiRpc.constructor`](../../src/runtime/pi-rpc.ts#L44) | Constructor | input, output, timeout, record, failure | [Feature context](implementation/session-lifecycle.md#execution) |
| [`PiRpc.hasPendingRequest`](../../src/runtime/pi-rpc.ts#L66) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`PiRpc.request`](../../src/runtime/pi-rpc.ts#L70) | Method | command, fields | [Feature context](implementation/session-lifecycle.md#execution) |
| [`PiRpc.write`](../../src/runtime/pi-rpc.ts#L86) | Method | record | [Feature context](implementation/session-lifecycle.md#execution) |
| [`PiRpc.close`](../../src/runtime/pi-rpc.ts#L111) | Method | error | [Feature context](implementation/stop-work.md#mechanisms) |
| [`PiRpc.fail`](../../src/runtime/pi-rpc.ts#L122) | Method | error | [Feature context](implementation/stop-work.md#mechanisms) |
| [`PiRpc.#read`](../../src/runtime/pi-rpc.ts#L128) | Method | chunk | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`PiRpc.#response`](../../src/runtime/pi-rpc.ts#L159) | Method | value | [Feature context](implementation/session-lifecycle.md#mechanisms) |


## src/server/access.ts

Feature context: [Connect a browser](implementation/browser-access.md)

[Open source](../../src/server/access.ts) · 95 lines

Local dependencies: [local/files.ts](../../src/local/files.ts), [local/paths.ts](../../src/local/paths.ts), [server/auth.ts](../../src/server/auth.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`readBrowserOrigin`](../../src/server/access.ts#L8) | Function | dataDir, mode | [Feature context](implementation/browser-access.md#mechanisms) |
| [`RequestAccess`](../../src/server/access.ts#L58) | Interface |  | [Feature context](implementation/browser-access.md#behavior) |
| [`requestAccess`](../../src/server/access.ts#L64) | Function | headers, localOrigin, browserOrigin | [Feature context](implementation/browser-access.md#mechanisms) |


## src/server/auth.ts

Feature context: [Connect a browser](implementation/browser-access.md)

[Open source](../../src/server/auth.ts) · 41 lines

Local dependencies: [local/files.ts](../../src/local/files.ts), [local/paths.ts](../../src/local/paths.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`AccessError`](../../src/server/auth.ts#L6) | Class |  | [Feature context](implementation/browser-access.md#behavior) |
| [`AccessError.status`](../../src/server/auth.ts#L7) | Property |  | [Feature context](implementation/browser-access.md#behavior) |
| [`AccessError.code`](../../src/server/auth.ts#L8) | Property |  | [Feature context](implementation/browser-access.md#behavior) |
| [`AccessError.constructor`](../../src/server/auth.ts#L9) | Constructor | status, code, message | [Feature context](implementation/browser-access.md#mechanisms) |
| [`LocalAuth`](../../src/server/auth.ts#L16) | Class |  | [Feature context](implementation/browser-access.md#behavior) |
| [`LocalAuth.token`](../../src/server/auth.ts#L17) | Property |  | [Feature context](implementation/browser-access.md#behavior) |
| [`LocalAuth.constructor`](../../src/server/auth.ts#L19) | Constructor | token | [Feature context](implementation/browser-access.md#mechanisms) |
| [`LocalAuth.open`](../../src/server/auth.ts#L23) | Method | dataDir | [Feature context](implementation/browser-access.md#mechanisms) |
| [`LocalAuth.isCli`](../../src/server/auth.ts#L33) | Method | authorization | [Feature context](implementation/browser-access.md#mechanisms) |


## src/scheduler/background.ts

[Host feed scheduling](implementation/library.md#host-preparation)

[Open source](../../src/scheduler/background.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`BackgroundRunner`](../../src/scheduler/background.ts#L4) | Class |  | [Feature context](implementation/library.md#host-preparation) |
| [`BackgroundRunner.constructor`](../../src/scheduler/background.ts#L11) | Constructor | intervalMs, run, onError | [Feature context](implementation/library.md#host-preparation) |
| [`BackgroundRunner.start`](../../src/scheduler/background.ts#L23) | Method |  | [Feature context](implementation/library.md#host-preparation) |
| [`BackgroundRunner.stop`](../../src/scheduler/background.ts#L29) | Method |  | [Feature context](implementation/library.md#host-preparation) |
| [`BackgroundRunner.#tick`](../../src/scheduler/background.ts#L37) | Method |  | [Feature context](implementation/library.md#host-preparation) |

## src/server/http.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/server/http.ts) · 867 lines

Local dependencies: [src/clients/web/page.ts](../../src/clients/web/page.ts), [src/clients/web/script.ts](../../src/clients/web/script.ts), [src/integrations/configuration.ts](../../src/integrations/configuration.ts), [src/integrations/current.ts](../../src/integrations/current.ts), [src/integrations/distill.ts](../../src/integrations/distill.ts), [src/integrations/memory.ts](../../src/integrations/memory.ts), [src/local/files.ts](../../src/local/files.ts), [src/local/paths.ts](../../src/local/paths.ts), [src/sessions/service.ts](../../src/sessions/service.ts), [src/shared/library.ts](../../src/shared/library.ts), [src/shared/memory.ts](../../src/shared/memory.ts), [src/shared/protocol.ts](../../src/shared/protocol.ts), [src/shared/sessions.ts](../../src/shared/sessions.ts), [src/shared/thinking.ts](../../src/shared/thinking.ts), [src/shared/turns.ts](../../src/shared/turns.ts), [src/server/access.ts](../../src/server/access.ts), [src/server/auth.ts](../../src/server/auth.ts), [src/server/sse.ts](../../src/server/sse.ts), [src/reading/library/index.ts](../../src/reading/library/index.ts), [src/reading/reading/sources.ts](../../src/reading/reading/sources.ts), [src/reading/sources/prepare.ts](../../src/reading/sources/prepare.ts), [src/scheduler/background.ts](../../src/scheduler/background.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`HostOptions`](../../src/server/http.ts#L37) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`RunningHost`](../../src/server/http.ts#L54) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`fail`](../../src/server/http.ts#L59) | Function | status, code, message | [Feature context](implementation/browser-access.md#mechanisms) |
| [`browserRequest`](../../src/server/http.ts#L62) | Function | request, origin | [Feature context](implementation/browser-access.md#mechanisms) |
| [`readJson`](../../src/server/http.ts#L72) | Function | request, limit | [Feature context](implementation/browser-access.md#mechanisms) |
| [`HTTP_DIAGNOSTIC_CODES`](../../src/server/http.ts#L109) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#mechanisms) |
| [`send`](../../src/server/http.ts#L133) | Function | response, status, body | [Feature context](implementation/browser-access.md#mechanisms) |
| [`parseHistoryCursor`](../../src/server/http.ts#L148) | Function | query | [Feature context](implementation/browser-access.md#mechanisms) |
| [`startHost`](../../src/server/http.ts#L179) | Function | options | [Feature context](implementation/host-service.md#mechanisms) |
| [`startHost.openEventStream`](../../src/server/http.ts#L216) | Nested function | response, sessionId, cursor | [Feature context](implementation/host-service.md#mechanisms) |
| [`startHost.handle`](../../src/server/http.ts#L242) | Nested function | request, response | [Feature context](implementation/host-service.md#execution) |
| [`parseLibraryLatestQuery`](../../src/server/http.ts#L162) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`readingPreparationIntervalMs`](../../src/server/http.ts#L35) | Module value |  | [Feature context](implementation/library.md#host-preparation) |

## src/server/session-discovery.ts

Feature context: [Choose a directory, model and thinking level](implementation/models.md)

[Open source](../../src/server/session-discovery.ts) · 599 lines

Local dependencies: [runtime/pi-process.ts](../../src/runtime/pi-process.ts), [shared/discovery.ts](../../src/shared/discovery.ts), [shared/thinking.ts](../../src/shared/thinking.ts), [shared/sessions.ts](../../src/shared/sessions.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MAX_DIRECTORY_ENTRIES`](../../src/server/session-discovery.ts#L26) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`MAX_DIRECTORY_SCAN`](../../src/server/session-discovery.ts#L27) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`MAX_PATH_LENGTH`](../../src/server/session-discovery.ts#L28) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`MAX_MODEL_COUNT`](../../src/server/session-discovery.ts#L29) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`MAX_MODEL_OUTPUT_BYTES`](../../src/server/session-discovery.ts#L30) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`MODEL_DISCOVERY_TIMEOUT_MS`](../../src/server/session-discovery.ts#L31) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`MAX_CONFIG_FILE_BYTES`](../../src/server/session-discovery.ts#L32) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`MAX_CONFIG_BYTES`](../../src/server/session-discovery.ts#L33) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`PI_CONFIG_FILES`](../../src/server/session-discovery.ts#L34) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`MODEL_LIST_COLUMNS`](../../src/server/session-discovery.ts#L41) | Module value | Inferred from initializer | [Feature context](implementation/models.md#behavior) |
| [`SessionDiscoveryError`](../../src/server/session-discovery.ts#L43) | Class |  | [Feature context](implementation/models.md#behavior) |
| [`SessionDiscoveryError.status`](../../src/server/session-discovery.ts#L44) | Property |  | [Feature context](implementation/models.md#behavior) |
| [`SessionDiscoveryError.code`](../../src/server/session-discovery.ts#L45) | Property |  | [Feature context](implementation/models.md#behavior) |
| [`SessionDiscoveryError.constructor`](../../src/server/session-discovery.ts#L47) | Constructor | status, code, message | [Feature context](implementation/models.md#mechanisms) |
| [`errnoCode`](../../src/server/session-discovery.ts#L54) | Function | error | [Feature context](implementation/models.md#mechanisms) |
| [`hostHomeDirectory`](../../src/server/session-discovery.ts#L60) | Function | env | [Feature context](implementation/models.md#mechanisms) |
| [`resolvePiAgentDirectory`](../../src/server/session-discovery.ts#L72) | Function | env | [Feature context](implementation/models.md#mechanisms) |
| [`directoryError`](../../src/server/session-discovery.ts#L91) | Function | error | [Feature context](implementation/models.md#mechanisms) |
| [`listHostDirectories`](../../src/server/session-discovery.ts#L113) | Function | requestedPath, homeDirectory | [Feature context](implementation/models.md#mechanisms) |
| [`DiscoveryWorkspace`](../../src/server/session-discovery.ts#L180) | Interface |  | [Feature context](implementation/models.md#behavior) |
| [`createDiscoveryWorkspace`](../../src/server/session-discovery.ts#L188) | Function |  | [Feature context](implementation/models.md#mechanisms) |
| [`isolatedEnvironment`](../../src/server/session-discovery.ts#L227) | Function | env, workspace | [Feature context](implementation/models.md#mechanisms) |
| [`discoveryEnvironment`](../../src/server/session-discovery.ts#L244) | Function | env, workspace | [Feature context](implementation/models.md#mechanisms) |
| [`copyPiConfiguration`](../../src/server/session-discovery.ts#L251) | Function | sourceDirectory, targetDirectory | [Feature context](implementation/models.md#mechanisms) |
| [`runModelList`](../../src/server/session-discovery.ts#L294) | Function | configuration, cwd, env | [Feature context](implementation/models.md#mechanisms) |
| [`modelColumnPositions`](../../src/server/session-discovery.ts#L332) | Function | line | [Feature context](implementation/models.md#mechanisms) |
| [`modelColumns`](../../src/server/session-discovery.ts#L344) | Function | line, positions | [Feature context](implementation/models.md#mechanisms) |
| [`parseModelList`](../../src/server/session-discovery.ts#L357) | Function | output | [Feature context](implementation/models.md#mechanisms) |
| [`discoverPiModels`](../../src/server/session-discovery.ts#L435) | Function | configuration, env | [Feature context](implementation/models.md#mechanisms) |
| [`discoverPiModelCapabilities`](../../src/server/session-discovery.ts#L503) | Function | configuration, env, request | [Feature context](implementation/models.md#mechanisms) |


## src/server/sse.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/server/sse.ts) · 295 lines

Local dependencies: [shared/events.ts](../../src/shared/events.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MAX_BUFFER_BYTES`](../../src/server/sse.ts#L4) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`HEARTBEAT`](../../src/server/sse.ts#L5) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`STREAM_ERROR_FLUSH_MS`](../../src/server/sse.ts#L6) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`SseStartError`](../../src/server/sse.ts#L8) | Class |  | [Feature context](implementation/host-service.md#behavior) |
| [`SseStartError.code`](../../src/server/sse.ts#L9) | Property |  | [Feature context](implementation/host-service.md#behavior) |
| [`SseStartError.constructor`](../../src/server/sse.ts#L11) | Constructor | code, message | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SseConnection`](../../src/server/sse.ts#L17) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`SseConnectionOptions`](../../src/server/sse.ts#L23) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`encodeFrame`](../../src/server/sse.ts#L29) | Function | frame | [Feature context](implementation/reconnect.md#mechanisms) |
| [`createSseConnection`](../../src/server/sse.ts#L47) | Function | response, { heartbeatMs = 15_000, isAuthorized, onClose } | [Feature context](implementation/reconnect.md#mechanisms) |
| [`createSseConnection.onDrain`](../../src/server/sse.ts#L170) | Nested function |  | [Feature context](implementation/reconnect.md#execution) |
| [`createSseConnection.onCloseResponse`](../../src/server/sse.ts#L175) | Nested function |  | [Feature context](implementation/reconnect.md#execution) |
| [`createSseConnection.onErrorResponse`](../../src/server/sse.ts#L179) | Nested function |  | [Feature context](implementation/reconnect.md#execution) |
| [`createSseConnection.enqueue`](../../src/server/sse.ts#L197) | Method | — | [Feature context](implementation/reconnect.md#execution) |
| [`createSseConnection.start`](../../src/server/sse.ts#L228) | Method | — | [Feature context](implementation/reconnect.md#execution) |
| [`createSseConnection.close`](../../src/server/sse.ts#L291) | Method | — | [Feature context](implementation/reconnect.md#execution) |


## src/service/service.ts

Feature context: [Run and manage the Host](implementation/host-service.md)

[Open source](../../src/service/service.ts) · 1012 lines

Local dependencies: [local/paths.ts](../../src/local/paths.ts), [shared/protocol.ts](../../src/shared/protocol.ts), [clients/cli/status.ts](../../src/clients/cli/status.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SERVICE_LABEL`](../../src/service/service.ts#L22) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`SYSTEMD_UNIT`](../../src/service/service.ts#L23) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`DATA_DIRECTORY_SEGMENTS`](../../src/service/service.ts#L24) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`STARTUP_TIMEOUT_MS`](../../src/service/service.ts#L25) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`POLL_INTERVAL_MS`](../../src/service/service.ts#L26) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`COMMAND_TIMEOUT_MS`](../../src/service/service.ts#L27) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`MAX_COMMAND_OUTPUT_BYTES`](../../src/service/service.ts#L28) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`MAX_REGISTRATION_BYTES`](../../src/service/service.ts#L29) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`SERVICE_ACTIONS`](../../src/service/service.ts#L31) | Module value | Inferred from initializer | [Feature context](implementation/host-service.md#behavior) |
| [`ServiceAction`](../../src/service/service.ts#L39) | TypeAlias |  | [Feature context](implementation/host-service.md#behavior) |
| [`ServiceCommandResult`](../../src/service/service.ts#L41) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`ServiceReadiness`](../../src/service/service.ts#L47) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`ServiceCommandRunner`](../../src/service/service.ts#L53) | TypeAlias |  | [Feature context](implementation/host-service.md#behavior) |
| [`ServiceCommandOptions`](../../src/service/service.ts#L58) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`ServicePaths`](../../src/service/service.ts#L70) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`ManagerState`](../../src/service/service.ts#L86) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`DirectoryCheck`](../../src/service/service.ts#L91) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`defaultRunner`](../../src/service/service.ts#L96) | Function | command, args | [Feature context](implementation/host-service.md#execution) |
| [`validatePath`](../../src/service/service.ts#L119) | Function | value, label | [Feature context](implementation/host-service.md#execution) |
| [`resolvePaths`](../../src/service/service.ts#L130) | Function | options | [Feature context](implementation/host-service.md#execution) |
| [`ensureDirectories`](../../src/service/service.ts#L197) | Function | homeDirectory, userId, segments, { create, private: requirePrivate } | [Feature context](implementation/host-service.md#mechanisms) |
| [`ensureServiceDirectories`](../../src/service/service.ts#L255) | Function | paths, create | [Feature context](implementation/host-service.md#mechanisms) |
| [`plistEscape`](../../src/service/service.ts#L275) | Function | value | [Feature context](implementation/host-service.md#mechanisms) |
| [`systemdQuote`](../../src/service/service.ts#L279) | Function | value, escapeCommandVariables | [Feature context](implementation/host-service.md#mechanisms) |
| [`launchAgentContent`](../../src/service/service.ts#L285) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`systemdUnitContent`](../../src/service/service.ts#L329) | Function | paths, legacy | [Feature context](implementation/host-service.md#mechanisms) |
| [`registrationContent`](../../src/service/service.ts#L360) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`isLegacyRegistration`](../../src/service/service.ts#L364) | Function | paths, content | [Feature context](implementation/host-service.md#mechanisms) |
| [`fileOpenFlags`](../../src/service/service.ts#L372) | Function |  | [Feature context](implementation/host-service.md#ownership) |
| [`readPrivateRegistration`](../../src/service/service.ts#L376) | Function | path, userId | [Feature context](implementation/host-service.md#ownership) |
| [`RegistrationChange`](../../src/service/service.ts#L416) | TypeAlias |  | [Feature context](implementation/host-service.md#behavior) |
| [`upgradeRegistration`](../../src/service/service.ts#L418) | Function | paths, previous, content | [Feature context](implementation/host-service.md#ownership) |
| [`writePrivateRegistration`](../../src/service/service.ts#L450) | Function | paths, content | [Feature context](implementation/host-service.md#ownership) |
| [`verifyRegistration`](../../src/service/service.ts#L506) | Function | paths, allowLegacy | [Feature context](implementation/host-service.md#ownership) |
| [`run`](../../src/service/service.ts#L527) | Function | paths, command, args | [Feature context](implementation/host-service.md#execution) |
| [`commandError`](../../src/service/service.ts#L535) | Function | command, args, result | [Feature context](implementation/host-service.md#execution) |
| [`runRequired`](../../src/service/service.ts#L542) | Function | paths, command, args | [Feature context](implementation/host-service.md#execution) |
| [`reloadLinuxManager`](../../src/service/service.ts#L552) | Function | paths | [Feature context](implementation/host-service.md#execution) |
| [`unknownSetting`](../../src/service/service.ts#L557) | Function | error | [Feature context](implementation/host-service.md#execution) |
| [`linuxAutostart`](../../src/service/service.ts#L562) | Function | paths | [Feature context](implementation/host-service.md#execution) |
| [`linuxLingering`](../../src/service/service.ts#L596) | Function | paths | [Feature context](implementation/host-service.md#execution) |
| [`linuxBootStatus`](../../src/service/service.ts#L613) | Function | paths | [Feature context](implementation/host-service.md#execution) |
| [`inspectLinux`](../../src/service/service.ts#L618) | Function | paths, repairingLegacy | [Feature context](implementation/host-service.md#ownership) |
| [`LaunchdRegistration`](../../src/service/service.ts#L667) | Interface |  | [Feature context](implementation/host-service.md#behavior) |
| [`parseLaunchdRegistration`](../../src/service/service.ts#L675) | Function | output | [Feature context](implementation/host-service.md#ownership) |
| [`validateLaunchdIdentity`](../../src/service/service.ts#L700) | Function | paths, registration | [Feature context](implementation/host-service.md#ownership) |
| [`inspectMac`](../../src/service/service.ts#L714) | Function | paths | [Feature context](implementation/host-service.md#ownership) |
| [`managerProcessIsRunning`](../../src/service/service.ts#L727) | Function | paths, state | [Feature context](implementation/host-service.md#ownership) |
| [`inspectManager`](../../src/service/service.ts#L732) | Function | paths | [Feature context](implementation/host-service.md#ownership) |
| [`readReadiness`](../../src/service/service.ts#L736) | Function | paths, processId, timeoutMs | [Feature context](implementation/host-service.md#mechanisms) |
| [`validateReadyIdentity`](../../src/service/service.ts#L744) | Function | status, expectedProcessId | [Feature context](implementation/host-service.md#mechanisms) |
| [`waitForReady`](../../src/service/service.ts#L757) | Function | paths, deadline | [Feature context](implementation/host-service.md#mechanisms) |
| [`startService`](../../src/service/service.ts#L784) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`waitForStopped`](../../src/service/service.ts#L832) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`stopService`](../../src/service/service.ts#L851) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`removeRegistration`](../../src/service/service.ts#L866) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`install`](../../src/service/service.ts#L877) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`uninstall`](../../src/service/service.ts#L904) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`runtimeStatus`](../../src/service/service.ts#L939) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`status`](../../src/service/service.ts#L974) | Function | paths | [Feature context](implementation/host-service.md#mechanisms) |
| [`runServiceCommand`](../../src/service/service.ts#L983) | Function | action, options | [Feature context](implementation/host-service.md#execution) |


## src/sessions/events.ts

Feature context: [Reconnect to ongoing work](implementation/reconnect.md)

[Open source](../../src/sessions/events.ts) · 1390 lines

Local dependencies: [runtime/message-identity.ts](../../src/runtime/message-identity.ts), [runtime/pi-rpc.ts](../../src/runtime/pi-rpc.ts), [shared/events.ts](../../src/shared/events.ts), [shared/sessions.ts](../../src/shared/sessions.ts), [shared/turns.ts](../../src/shared/turns.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SessionEventsOptions`](../../src/sessions/events.ts#L22) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`InvalidCursorError`](../../src/sessions/events.ts#L30) | Class |  | [Feature context](implementation/reconnect.md#behavior) |
| [`InvalidCursorError.constructor`](../../src/sessions/events.ts#L31) | Constructor |  | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SubscriberLimitError`](../../src/sessions/events.ts#L37) | Class |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SubscriberLimitError.constructor`](../../src/sessions/events.ts#L38) | Constructor |  | [Feature context](implementation/reconnect.md#mechanisms) |
| [`StreamCapacityError`](../../src/sessions/events.ts#L44) | Class |  | [Feature context](implementation/reconnect.md#behavior) |
| [`StreamCapacityError.constructor`](../../src/sessions/events.ts#L45) | Constructor | message | [Feature context](implementation/reconnect.md#mechanisms) |
| [`EventType`](../../src/sessions/events.ts#L51) | TypeAlias |  | [Feature context](implementation/reconnect.md#behavior) |
| [`PayloadFor`](../../src/sessions/events.ts#L52) | TypeAlias |  | [Feature context](implementation/reconnect.md#behavior) |
| [`ReplayableFrame`](../../src/sessions/events.ts#L53) | TypeAlias |  | [Feature context](implementation/reconnect.md#behavior) |
| [`StoredEvent`](../../src/sessions/events.ts#L55) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`Subscriber`](../../src/sessions/events.ts#L61) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`CachedView`](../../src/sessions/events.ts#L66) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`LiveState`](../../src/sessions/events.ts#L73) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`LiveContentBlock`](../../src/sessions/events.ts#L85) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionStream`](../../src/sessions/events.ts#L94) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`ParsedCursor`](../../src/sessions/events.ts#L107) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`BoundedText`](../../src/sessions/events.ts#L113) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`BoundedAppend`](../../src/sessions/events.ts#L118) | Interface |  | [Feature context](implementation/reconnect.md#behavior) |
| [`UUID`](../../src/sessions/events.ts#L122) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`CURSOR`](../../src/sessions/events.ts#L123) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`encoder`](../../src/sessions/events.ts#L124) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_STREAMS`](../../src/sessions/events.ts#L125) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_REPLAY_EVENTS`](../../src/sessions/events.ts#L126) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_REPLAY_BYTES`](../../src/sessions/events.ts#L127) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_SESSION_SUBSCRIBERS`](../../src/sessions/events.ts#L128) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_SUBSCRIBERS`](../../src/sessions/events.ts#L129) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_MESSAGE_JSON_BYTES`](../../src/sessions/events.ts#L130) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_MESSAGE_CONTENT_BLOCKS`](../../src/sessions/events.ts#L131) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_TOOL_FIELD_JSON_BYTES`](../../src/sessions/events.ts#L132) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_TOOL_NAME_JSON_BYTES`](../../src/sessions/events.ts#L133) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_TOOL_CALL_ID_BYTES`](../../src/sessions/events.ts#L134) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_TOOLS`](../../src/sessions/events.ts#L135) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_METADATA_DIRECTORY_JSON_BYTES`](../../src/sessions/events.ts#L136) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_METADATA_VALUE_JSON_BYTES`](../../src/sessions/events.ts#L137) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_METADATA_ERROR_JSON_BYTES`](../../src/sessions/events.ts#L138) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_TURN_ERROR_JSON_BYTES`](../../src/sessions/events.ts#L139) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_LIMITED_STRING_JSON_BYTES`](../../src/sessions/events.ts#L140) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`MAX_REPLAY_INITIAL_BYTES`](../../src/sessions/events.ts#L141) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`SSE_FRAME_OVERHEAD_BYTES`](../../src/sessions/events.ts#L142) | Module value | Inferred from initializer | [Feature context](implementation/reconnect.md#behavior) |
| [`isRecord`](../../src/sessions/events.ts#L144) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`jsonStringBytes`](../../src/sessions/events.ts#L148) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`boundedJsonString`](../../src/sessions/events.ts#L152) | Function | value, maxBytes | [Feature context](implementation/reconnect.md#mechanisms) |
| [`appendBoundedJsonString`](../../src/sessions/events.ts#L176) | Function | existing, addition, maxBytes | [Feature context](implementation/reconnect.md#mechanisms) |
| [`safeJsonString`](../../src/sessions/events.ts#L209) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`equalJson`](../../src/sessions/events.ts#L217) | Function | left, right | [Feature context](implementation/reconnect.md#mechanisms) |
| [`blockDelta`](../../src/sessions/events.ts#L221) | Function | type, contentIndex, text | [Feature context](implementation/reconnect.md#mechanisms) |
| [`emptyLiveState`](../../src/sessions/events.ts#L229) | Function |  | [Feature context](implementation/reconnect.md#mechanisms) |
| [`parseCursor`](../../src/sessions/events.ts#L246) | Function | cursor, sessionId | [Feature context](implementation/reconnect.md#mechanisms) |
| [`projectSession`](../../src/sessions/events.ts#L260) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`projectTurn`](../../src/sessions/events.ts#L318) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`extractText`](../../src/sessions/events.ts#L344) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`clippedToolInput`](../../src/sessions/events.ts#L355) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`clippedToolText`](../../src/sessions/events.ts#L359) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`eventSize`](../../src/sessions/events.ts#L363) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`asReplayable`](../../src/sessions/events.ts#L367) | Function | frame | [Feature context](implementation/reconnect.md#mechanisms) |
| [`copyFrame`](../../src/sessions/events.ts#L371) | Function | frame | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents`](../../src/sessions/events.ts#L376) | Class |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#maxSessions`](../../src/sessions/events.ts#L374) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#maxReplayEvents`](../../src/sessions/events.ts#L375) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#maxReplayBytes`](../../src/sessions/events.ts#L376) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#maxSubscribersPerSession`](../../src/sessions/events.ts#L377) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#maxSubscribers`](../../src/sessions/events.ts#L378) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#streams`](../../src/sessions/events.ts#L379) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#subscriberCount`](../../src/sessions/events.ts#L380) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#tick`](../../src/sessions/events.ts#L381) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.#closed`](../../src/sessions/events.ts#L382) | Property |  | [Feature context](implementation/reconnect.md#behavior) |
| [`SessionEvents.constructor`](../../src/sessions/events.ts#L387) | Constructor | options | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.ensure`](../../src/sessions/events.ts#L402) | Method | sessionId | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.publishSession`](../../src/sessions/events.ts#L407) | Method | session | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.publishTurn`](../../src/sessions/events.ts#L444) | Method | session, activeTurn, latestTurn | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.beginTurn`](../../src/sessions/events.ts#L508) | Method | sessionId, runId, messageCounts, messageIdentityKnown | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.beginNativeExecution`](../../src/sessions/events.ts#L533) | Method | sessionId, executionId, messageCounts | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.observe`](../../src/sessions/events.ts#L576) | Method | sessionId, runId, event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.endTurn`](../../src/sessions/events.ts#L608) | Method | sessionId, runId | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.endNativeExecution`](../../src/sessions/events.ts#L617) | Method | sessionId, executionId | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.fail`](../../src/sessions/events.ts#L641) | Method | sessionId, code, message | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.connect`](../../src/sessions/events.ts#L657) | Method | session, activeTurn, latestTurn, cursor, listener | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.close`](../../src/sessions/events.ts#L687) | Method |  | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#validView`](../../src/sessions/events.ts#L698) | Method | session, activeTurn, latestTurn | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#getOrCreate`](../../src/sessions/events.ts#L718) | Method | sessionId | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#touch`](../../src/sessions/events.ts#L750) | Method | stream | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#removeSubscriber`](../../src/sessions/events.ts#L754) | Method | stream, subscriber | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#reconcileView`](../../src/sessions/events.ts#L761) | Method | stream, session, activeTurn, latestTurn | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#publishViewLimits`](../../src/sessions/events.ts#L817) | Method | stream, _session, activeTurn, latestTurn, sessionLimited | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#initialFrames`](../../src/sessions/events.ts#L831) | Method | stream, cursor | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#snapshotFrame`](../../src/sessions/events.ts#L855) | Method | stream | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#resyncFrame`](../../src/sessions/events.ts#L886) | Method | stream, reason | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#cursor`](../../src/sessions/events.ts#L900) | Method | stream | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#emit`](../../src/sessions/events.ts#L904) | Method | stream, runId, type, payload | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#limited`](../../src/sessions/events.ts#L949) | Method | stream, scope, limit | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#projectionError`](../../src/sessions/events.ts#L956) | Method | stream | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#messageStart`](../../src/sessions/events.ts#L965) | Method | stream, event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#messageUpdate`](../../src/sessions/events.ts#L978) | Method | stream, event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#messageEnd`](../../src/sessions/events.ts#L1109) | Method | stream, event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#parseContent`](../../src/sessions/events.ts#L1133) | Method | content, finished | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#contentBlock`](../../src/sessions/events.ts#L1167) | Method | stream, contentIndex, type | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#partialContent`](../../src/sessions/events.ts#L1189) | Method | partial, contentIndex, type | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#appendContent`](../../src/sessions/events.ts#L1201) | Method | content, block, text | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#publishMessage`](../../src/sessions/events.ts#L1218) | Method | stream, type, nativeKey, messageId | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#toolStart`](../../src/sessions/events.ts#L1271) | Method | stream, event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#toolUpdate`](../../src/sessions/events.ts#L1291) | Method | stream, event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#toolEnd`](../../src/sessions/events.ts#L1315) | Method | stream, event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#getTool`](../../src/sessions/events.ts#L1339) | Method | stream, rawId, name, input | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#toolEventId`](../../src/sessions/events.ts#L1375) | Method | event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.#toolEventName`](../../src/sessions/events.ts#L1383) | Method | event | [Feature context](implementation/reconnect.md#mechanisms) |
| [`boundedLimit`](../../src/sessions/events.ts#L1388) | Function | value, maximum, minimum | [Feature context](implementation/reconnect.md#mechanisms) |
| [`SessionEvents.clearHistory`](../../src/sessions/events.ts#L435) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |


## src/sessions/files.ts

[Source and explanation](../../src/sessions/files.ts) · [Implementation](implementation/saved-history.md#mechanisms)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`nestedPath`](../../src/sessions/files.ts#L6) | Function | | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionFileError.constructor`](../../src/sessions/files.ts#L14) | Constructor | | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionFiles.constructor`](../../src/sessions/files.ts#L24) | Constructor | | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionFiles.resolve`](../../src/sessions/files.ts#L28) | Method | | [Feature context](implementation/saved-history.md#mechanisms) |


## src/sessions/history-observer.ts

[Read Pi saved history](implementation/saved-history.md)

[Open source](../../src/sessions/history-observer.ts) · 336 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`HistoryObserver`](../../src/sessions/history-observer.ts#L38) | Class |  | [Feature context](implementation/saved-history.md#ownership) |
| [`HistoryObserverOptions`](../../src/sessions/history-observer.ts#L24) | Interface |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryObservationCheckpoint`](../../src/sessions/history-observer.ts#L16) | Type alias |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`CheckedHistory`](../../src/sessions/history-observer.ts#L20) | Type alias |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HISTORY_UNAVAILABLE`](../../src/sessions/history-observer.ts#L14) | Module value |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryObserver.#checkSequences`](../../src/sessions/history-observer.ts#L40) | Property |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryObserver.#savedSequences`](../../src/sessions/history-observer.ts#L41) | Property |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryObserver.constructor`](../../src/sessions/history-observer.ts#L43) | Constructor | options | [Feature context](implementation/saved-history.md#ownership) |
| [`HistoryObserver.check`](../../src/sessions/history-observer.ts#L47) | Method | stored, read, allowPendingCreation | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryObserver.#recordHistoryCheck`](../../src/sessions/history-observer.ts#L165) | Method | stored, sequence, state, file, sourceObservation | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryObserver.#recordMissingHistory`](../../src/sessions/history-observer.ts#L200) | Method | stored, sequence, allowPendingCreation | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`HistoryObserver.#staleMissingHistory`](../../src/sessions/history-observer.ts#L261) | Method | stored, allowPendingCreation | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`HistoryObserver.#retiredHistoryError`](../../src/sessions/history-observer.ts#L281) | Method |  | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`HistoryObserver.#historyCheckState`](../../src/sessions/history-observer.ts#L285) | Method | error | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryObserver.saved`](../../src/sessions/history-observer.ts#L296) | Method | stored, options | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryObserver.remember`](../../src/sessions/history-observer.ts#L314) | Method | stored, runtime | [Feature context](implementation/saved-history.md#mechanisms) |

## src/sessions/history.ts

Feature context: [Read saved history](implementation/saved-history.md)

[Open source](../../src/sessions/history.ts) · 528 lines

Local dependencies: [runtime/message-identity.ts](../../src/runtime/message-identity.ts), [runtime/pi-history.ts](../../src/runtime/pi-history.ts), [runtime/pi-process.ts](../../src/runtime/pi-process.ts), [runtime/pi-rpc.ts](../../src/runtime/pi-rpc.ts), [shared/history.ts](../../src/shared/history.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ENTRY_BYTES`](../../src/sessions/history.ts#L13) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`PAGE_BYTES`](../../src/sessions/history.ts#L14) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_CONTEXT_JSON_BYTES`](../../src/sessions/history.ts#L15) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_CONTEXT_SOURCE_BYTES`](../../src/sessions/history.ts#L16) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_CONTEXT_SOURCES`](../../src/sessions/history.ts#L17) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_IMAGE_BYTES`](../../src/sessions/history.ts#L18) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`MAX_IMAGE_BASE64_CHARS`](../../src/sessions/history.ts#L19) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`IMAGE_TYPES`](../../src/sessions/history.ts#L20) | Module value | Inferred from initializer | [Feature context](implementation/saved-history.md#behavior) |
| [`ContextProjection`](../../src/sessions/history.ts#L22) | Interface |  | [Feature context](implementation/saved-history.md#behavior) |
| [`string`](../../src/sessions/history.ts#L27) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`block`](../../src/sessions/history.ts#L30) | Function | type, text | [Feature context](implementation/saved-history.md#mechanisms) |
| [`sections`](../../src/sessions/history.ts#L34) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`prefixUtf8`](../../src/sessions/history.ts#L38) | Function | value, limit | [Feature context](implementation/saved-history.md#mechanisms) |
| [`contextSection`](../../src/sessions/history.ts#L50) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`activeContextSources`](../../src/sessions/history.ts#L99) | Function | entries | [Feature context](implementation/saved-history.md#mechanisms) |
| [`imageMimeType`](../../src/sessions/history.ts#L122) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`savedImage`](../../src/sessions/history.ts#L126) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`toolInput`](../../src/sessions/history.ts#L139) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`project`](../../src/sessions/history.ts#L155) | Function | entry | [Feature context](implementation/saved-history.md#mechanisms) |
| [`Cursor`](../../src/sessions/history.ts#L322) | Interface |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistorySlice`](../../src/sessions/history.ts#L326) | Interface |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryPages`](../../src/sessions/history.ts#L336) | Class |  | [Feature context](implementation/saved-history.md#behavior) |
| [`HistoryPages.#keys`](../../src/sessions/history.ts#L337) | Property | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`HistoryPages.#cursor`](../../src/sessions/history.ts#L352) | Method | value, sessionId | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryPages.#encode`](../../src/sessions/history.ts#L388) | Method | cursor | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryPages.read`](../../src/sessions/history.ts#L395) | Method | options | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryPages.image`](../../src/sessions/history.ts#L484) | Method | options | [Feature context](implementation/saved-history.md#mechanisms) |
| [`project.metadata`](../../src/sessions/history.ts#L172) | Nested function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`HistoryPages.invalidateSession`](../../src/sessions/history.ts#L339) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`HistoryPages.#key`](../../src/sessions/history.ts#L343) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |


## src/sessions/session-error.ts

[Create and return to a conversation](implementation/session-lifecycle.md)

[Open source](../../src/sessions/session-error.ts) · 10 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SessionError`](../../src/sessions/session-error.ts#L1) | Class |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionError.status`](../../src/sessions/session-error.ts#L2) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionError.code`](../../src/sessions/session-error.ts#L3) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionError.constructor`](../../src/sessions/session-error.ts#L5) | Constructor | status, code, message | [Feature context](implementation/session-lifecycle.md#ownership) |

## src/sessions/runtime-pool.ts

[Pi child lifecycle and idle reclamation](implementation/session-lifecycle.md)

[Open source](../../src/sessions/runtime-pool.ts) · 495 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`RuntimePool`](../../src/sessions/runtime-pool.ts#L59) | Class |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`RuntimePoolOptions`](../../src/sessions/runtime-pool.ts#L23) | Interface |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`MAX_OPEN_SESSIONS`](../../src/sessions/runtime-pool.ts#L48) | Module value | 8 | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`idleTimeout`](../../src/sessions/runtime-pool.ts#L50) | Function | value | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`RuntimePool.constructor`](../../src/sessions/runtime-pool.ts#L70) | Constructor | options | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`RuntimePool.size`](../../src/sessions/runtime-pool.ts#L85) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`RuntimePool.has`](../../src/sessions/runtime-pool.ts#L89) | Method | id | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`RuntimePool.get`](../../src/sessions/runtime-pool.ts#L93) | Method | id | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`RuntimePool.isObserved`](../../src/sessions/runtime-pool.ts#L97) | Method | id, runtime | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`RuntimePool.configuration`](../../src/sessions/runtime-pool.ts#L104) | Method |  | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`RuntimePool.directory`](../../src/sessions/runtime-pool.ts#L115) | Method | path | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.restoreWorkspaces`](../../src/sessions/runtime-pool.ts#L131) | Method |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.pruneExited`](../../src/sessions/runtime-pool.ts#L141) | Method |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.requireCapacity`](../../src/sessions/runtime-pool.ts#L146) | Method |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`RuntimePool.open`](../../src/sessions/runtime-pool.ts#L155) | Method | stored, options | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.closeWorkspace`](../../src/sessions/runtime-pool.ts#L328) | Method | stored | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.#finishWorkspaceClose`](../../src/sessions/runtime-pool.ts#L358) | Method | close | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.#holdWorkspace`](../../src/sessions/runtime-pool.ts#L367) | Method | stored, signal | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.discard`](../../src/sessions/runtime-pool.ts#L378) | Method | id, runtime | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.stop`](../../src/sessions/runtime-pool.ts#L387) | Method | id, runtime | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.#detach`](../../src/sessions/runtime-pool.ts#L393) | Method | id | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`RuntimePool.stopChildren`](../../src/sessions/runtime-pool.ts#L400) | Method |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.clear`](../../src/sessions/runtime-pool.ts#L414) | Method |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`RuntimePool.markActivity`](../../src/sessions/runtime-pool.ts#L420) | Method | id | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`RuntimePool.idleSince`](../../src/sessions/runtime-pool.ts#L425) | Method | id, runtime | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`RuntimePool.stopIdleChecks`](../../src/sessions/runtime-pool.ts#L431) | Method |  | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`RuntimePool.scheduleIdleCheck`](../../src/sessions/runtime-pool.ts#L436) | Method |  | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`RuntimePool.#observeRuntime`](../../src/sessions/runtime-pool.ts#L465) | Method | sessionId, runtime | [Feature context](implementation/session-lifecycle.md#ownership) |

## src/sessions/service.ts

Feature context: [Create and return to a conversation](implementation/session-lifecycle.md)

[Open source](../../src/sessions/service.ts) · 996 lines

Local dependencies: [local/files.ts](../../src/local/files.ts), [runtime/pi-history.ts](../../src/runtime/pi-history.ts), [runtime/pi-process.ts](../../src/runtime/pi-process.ts), [runtime/pi-rpc.ts](../../src/runtime/pi-rpc.ts), [server/session-discovery.ts](../../src/server/session-discovery.ts), [shared/discovery.ts](../../src/shared/discovery.ts), [shared/events.ts](../../src/shared/events.ts), [shared/history.ts](../../src/shared/history.ts), [shared/sessions.ts](../../src/shared/sessions.ts), [shared/thinking.ts](../../src/shared/thinking.ts), [shared/turns.ts](../../src/shared/turns.ts), [storage/catalog.ts](../../src/storage/catalog.ts), [sessions/events.ts](../../src/sessions/events.ts), [sessions/history.ts](../../src/sessions/history.ts), [sessions/history-observer.ts](../../src/sessions/history-observer.ts), [sessions/session-error.ts](../../src/sessions/session-error.ts), [sessions/runtime-pool.ts](../../src/sessions/runtime-pool.ts), [sessions/turns.ts](../../src/sessions/turns.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SessionServiceOptions`](../../src/sessions/service.ts#L61) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`validateStored`](../../src/sessions/service.ts#L79) | Function | stored | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService`](../../src/sessions/service.ts#L96) | Class |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#catalog`](../../src/sessions/service.ts#L97) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#dataDir`](../../src/sessions/service.ts#L99) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#env`](../../src/sessions/service.ts#L100) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#now`](../../src/sessions/service.ts#L101) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#pool`](../../src/sessions/service.ts#L102) | Property |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService.#turns`](../../src/sessions/service.ts#L103) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#events`](../../src/sessions/service.ts#L104) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#historyPages`](../../src/sessions/service.ts#L105) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#historyObserver`](../../src/sessions/service.ts#L107) | Property |  | [Feature context](implementation/saved-history.md#ownership) |
| [`SessionService.#reads`](../../src/sessions/service.ts#L108) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#shutdownController`](../../src/sessions/service.ts#L109) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#modelDiscovery`](../../src/sessions/service.ts#L110) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#modelCapabilityDiscoveries`](../../src/sessions/service.ts#L111) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#sessionModelReads`](../../src/sessions/service.ts#L112) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#queue`](../../src/sessions/service.ts#L113) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#stopping`](../../src/sessions/service.ts#L114) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.#shutdown`](../../src/sessions/service.ts#L115) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionService.constructor`](../../src/sessions/service.ts#L117) | Constructor | catalog, dataDir, options | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService.create`](../../src/sessions/service.ts#L180) | Method | options | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService.runtimeCount`](../../src/sessions/service.ts#L201) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService.configure`](../../src/sessions/service.ts#L205) | Method | configuration | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService.listSessions`](../../src/sessions/service.ts#L228) | Method |  | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.getSession`](../../src/sessions/service.ts#L233) | Method | id | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.listDirectories`](../../src/sessions/service.ts#L309) | Method | path | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.listAvailableModels`](../../src/sessions/service.ts#L332) | Method |  | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.listSessionModels`](../../src/sessions/service.ts#L357) | Method | id | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.getSessionModelCapabilities`](../../src/sessions/service.ts#L412) | Method | id, request | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.getModelCapabilities`](../../src/sessions/service.ts#L432) | Method | request | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.subscribeEvents`](../../src/sessions/service.ts#L471) | Method | id, cursor, listener | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.#publishState`](../../src/sessions/service.ts#L493) | Method | id, withTurn | [Feature context](implementation/models.md#mechanisms) |
| [`SessionService.createSession`](../../src/sessions/service.ts#L509) | Method | request | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionService.setSessionModel`](../../src/sessions/service.ts#L590) | Method | id, request | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionService.openSession`](../../src/sessions/service.ts#L684) | Method | id | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionService.closeSession`](../../src/sessions/service.ts#L688) | Method | id | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionService.getContext`](../../src/sessions/service.ts#L722) | Method | id | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionService.getHistory`](../../src/sessions/service.ts#L735) | Method | id, cursor | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionService.getHistoryImage`](../../src/sessions/service.ts#L794) | Method | id, entryId, imageIndex | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionService.submitTurn`](../../src/sessions/service.ts#L822) | Method | id, request | [Feature context](implementation/send-message.md#ownership) |
| [`SessionService.getTurn`](../../src/sessions/service.ts#L829) | Method | id, runId | [Feature context](implementation/send-message.md#ownership) |
| [`SessionService.getTurnResult`](../../src/sessions/service.ts#L833) | Method | id, runId | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionService.abortTurn`](../../src/sessions/service.ts#L837) | Method | id, runId | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionService.abortNativeExecution`](../../src/sessions/service.ts#L841) | Method | id, executionId | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionService.shutdown`](../../src/sessions/service.ts#L845) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionService.#admit`](../../src/sessions/service.ts#L878) | Method |  | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService.#mutate`](../../src/sessions/service.ts#L883) | Method | operation | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService.#read`](../../src/sessions/service.ts#L897) | Method | operation | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionService.#trackRead`](../../src/sessions/service.ts#L924) | Method | result | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionService.#stored`](../../src/sessions/service.ts#L932) | Method | id | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionService.#view`](../../src/sessions/service.ts#L940) | Method | stored | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionService.renameSession`](../../src/sessions/service.ts#L238) | Method |  | [Feature context](implementation/session-names.md#mechanisms) |
| [`SessionService.listLibraryReferences`](../../src/sessions/service.ts#L279) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`SessionService.addLibraryReference`](../../src/sessions/service.ts#L285) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`SessionService.removeLibraryReference`](../../src/sessions/service.ts#L300) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`SessionService.#invalidateRetiredHistory`](../../src/sessions/service.ts#L991) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |

## src/sessions/turns.ts

[Turn execution, cancellation, and history coverage](implementation/send-message.md)

[Open source](../../src/sessions/turns.ts) · 1132 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`TurnCheckpoint`](../../src/sessions/turns.ts#L16) | Type alias |  | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionTurnsOptions`](../../src/sessions/turns.ts#L21) | Interface |  | [Feature context](implementation/send-message.md#ownership) |
| [`turnPayloadIdentity`](../../src/sessions/turns.ts#L39) | Function | message, images | [Feature context](implementation/send-message.md#mechanisms) |
| [`ActiveTurn`](../../src/sessions/turns.ts#L51) | Interface |  | [Feature context](implementation/stop-work.md#ownership) |
| [`HistoryIdentity`](../../src/sessions/turns.ts#L63) | Interface |  | [Feature context](implementation/saved-history.md#mechanisms) |
| [`NativeExecutionRecord`](../../src/sessions/turns.ts#L68) | Interface |  | [Feature context](implementation/stop-work.md#ownership) |
| [`NativeStateRefreshRequest`](../../src/sessions/turns.ts#L79) | Interface |  | [Feature context](implementation/stop-work.md#ownership) |
| [`NativeStateRefresh`](../../src/sessions/turns.ts#L84) | Interface |  | [Feature context](implementation/stop-work.md#ownership) |
| [`isMessageAfterBaseline`](../../src/sessions/turns.ts#L89) | Function | key, baseline | [Feature context](implementation/saved-history.md#mechanisms) |
| [`messageKeysAfterBaseline`](../../src/sessions/turns.ts#L101) | Function | entries, baseline | [Feature context](implementation/saved-history.md#mechanisms) |
| [`messageKeyDelta`](../../src/sessions/turns.ts#L111) | Function | baseline, finalCounts | [Feature context](implementation/saved-history.md#mechanisms) |
| [`turnView`](../../src/sessions/turns.ts#L125) | Function | turn | [Feature context](implementation/send-message.md#ownership) |
| [`active`](../../src/sessions/turns.ts#L130) | Function | turn | [Feature context](implementation/stop-work.md#mechanisms) |
| [`truncateUtf8`](../../src/sessions/turns.ts#L134) | Function | value, maxBytes | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns`](../../src/sessions/turns.ts#L147) | Class |  | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#options`](../../src/sessions/turns.ts#L148) | Property |  | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#historyIdentity`](../../src/sessions/turns.ts#L149) | Property |  | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#nativeExecutions`](../../src/sessions/turns.ts#L150) | Property |  | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#nativeStateRefreshes`](../../src/sessions/turns.ts#L151) | Property |  | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#turns`](../../src/sessions/turns.ts#L152) | Property |  | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#storageFaults`](../../src/sessions/turns.ts#L153) | Property |  | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#nativeRefreshes`](../../src/sessions/turns.ts#L154) | Property |  | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.constructor`](../../src/sessions/turns.ts#L156) | Constructor | options | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.recoverInterrupted`](../../src/sessions/turns.ts#L160) | Method | catalog, now | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionTurns.hasActiveTurns`](../../src/sessions/turns.ts#L169) | GetAccessor |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.hasActiveTurn`](../../src/sessions/turns.ts#L173) | Method | id | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.hasActiveWork`](../../src/sessions/turns.ts#L177) | Method | id | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionTurns.hasStorageFault`](../../src/sessions/turns.ts#L181) | Method | id | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.checkStorage`](../../src/sessions/turns.ts#L185) | Method | id | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.recordStorageFault`](../../src/sessions/turns.ts#L194) | Method | id | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.summary`](../../src/sessions/turns.ts#L211) | Method | id | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.snapshots`](../../src/sessions/turns.ts#L220) | Method | id, activeTurnId | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.submitTurn`](../../src/sessions/turns.ts#L232) | Method | id, request | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.getTurn`](../../src/sessions/turns.ts#L309) | Method | id, runId | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.getTurnResult`](../../src/sessions/turns.ts#L315) | Method | id, runId | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionTurns.abortTurn`](../../src/sessions/turns.ts#L367) | Method | id, runId | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.abortNativeExecution`](../../src/sessions/turns.ts#L402) | Method | id, executionId | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.#storedTurn`](../../src/sessions/turns.ts#L448) | Method | id, runId | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#writeTurn`](../../src/sessions/turns.ts#L456) | Method | turn | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.#abortRuntime`](../../src/sessions/turns.ts#L495) | Method | slot | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.#executeTurn`](../../src/sessions/turns.ts#L510) | Method | slot, message, images | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.#completeHandledTurn`](../../src/sessions/turns.ts#L709) | Method | sessionId, runId, runtime, before, historyWasExpected | [Feature context](implementation/send-message.md#ownership) |
| [`SessionTurns.cancelUndispatchedForShutdown`](../../src/sessions/turns.ts#L773) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.cancelRemainingForShutdown`](../../src/sessions/turns.ts#L796) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.pendingNativeRefreshes`](../../src/sessions/turns.ts#L817) | Method |  | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.prepareHistory`](../../src/sessions/turns.ts#L821) | Method | id, history | [Feature context](implementation/saved-history.md#ownership) |
| [`SessionTurns.invalidateHistory`](../../src/sessions/turns.ts#L826) | Method | sessionId | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionTurns.observePendingHistory`](../../src/sessions/turns.ts#L833) | Method | id | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionTurns.reconcileHistory`](../../src/sessions/turns.ts#L845) | Method | id, history, branchIds | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionTurns.refreshNativeHistoryBeforeClose`](../../src/sessions/turns.ts#L913) | Method | id, history | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.#identityForEntries`](../../src/sessions/turns.ts#L920) | Method | entries | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionTurns.#identityForHistory`](../../src/sessions/turns.ts#L925) | Method | history | [Feature context](implementation/saved-history.md#mechanisms) |
| [`SessionTurns.detachRuntimeObservation`](../../src/sessions/turns.ts#L931) | Method | sessionId, runtime | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionTurns.nativeExecutionEvent`](../../src/sessions/turns.ts#L940) | Method | sessionId, event, startedLate | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.#refreshNativeHistory`](../../src/sessions/turns.ts#L1022) | Method | sessionId, executionId, snapshot | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.#scheduleNativeStateRefresh`](../../src/sessions/turns.ts#L1053) | Method | sessionId, executionId, runtime | [Feature context](implementation/stop-work.md#mechanisms) |
| [`SessionTurns.#refreshNativeSessionState`](../../src/sessions/turns.ts#L1083) | Method | sessionId, executionId, runtime | [Feature context](implementation/stop-work.md#mechanisms) |


## src/shared/discovery.ts

Feature context: [Send a message](implementation/send-message.md)

[Open source](../../src/shared/discovery.ts) · 106 lines

Local dependencies: [shared/sessions.ts](../../src/shared/sessions.ts), [shared/thinking.ts](../../src/shared/thinking.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`HostDirectoryEntry`](../../src/shared/discovery.ts#L4) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`HostDirectoryListing`](../../src/shared/discovery.ts#L9) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`PiModelOption`](../../src/shared/discovery.ts#L16) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`AvailableModelsResponse`](../../src/shared/discovery.ts#L22) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`PiSessionModelOption`](../../src/shared/discovery.ts#L26) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`SessionModelsResponse`](../../src/shared/discovery.ts#L31) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`isSessionModelsResponse`](../../src/shared/discovery.ts#L36) | Function | value | [Feature context](implementation/models.md#mechanisms) |
| [`isObject`](../../src/shared/discovery.ts#L57) | Function | value | [Feature context](implementation/models.md#mechanisms) |
| [`isAbsolutePath`](../../src/shared/discovery.ts#L61) | Function | value | [Feature context](implementation/models.md#mechanisms) |
| [`isModelOption`](../../src/shared/discovery.ts#L68) | Function | value | [Feature context](implementation/models.md#mechanisms) |
| [`isHostDirectoryListing`](../../src/shared/discovery.ts#L81) | Function | value | [Feature context](implementation/models.md#mechanisms) |
| [`isAvailableModelsResponse`](../../src/shared/discovery.ts#L102) | Function | value | [Feature context](implementation/models.md#mechanisms) |


## src/shared/events.ts

Feature context: [Send a message](implementation/send-message.md)

[Open source](../../src/shared/events.ts) · 527 lines

Local dependencies: [shared/sessions.ts](../../src/shared/sessions.ts), [shared/turns.ts](../../src/shared/turns.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`STREAM_EVENT_MAX_BYTES`](../../src/shared/events.ts#L4) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`STREAM_SNAPSHOT_MAX_BYTES`](../../src/shared/events.ts#L5) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`TurnProjection`](../../src/shared/events.ts#L7) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`LiveMessageTextRange`](../../src/shared/events.ts#L20) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`LiveMessageBlock`](../../src/shared/events.ts#L26) | TypeAlias |  | [Feature context](implementation/send-message.md#behavior) |
| [`LiveMessageBlockDelta`](../../src/shared/events.ts#L42) | TypeAlias |  | [Feature context](implementation/send-message.md#behavior) |
| [`LiveMessage`](../../src/shared/events.ts#L46) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`LiveMessageDelta`](../../src/shared/events.ts#L56) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`LiveTool`](../../src/shared/events.ts#L63) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`LiveProjection`](../../src/shared/events.ts#L75) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`SessionSnapshot`](../../src/shared/events.ts#L81) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`StreamEventBase`](../../src/shared/events.ts#L89) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`ProjectionLimitScope`](../../src/shared/events.ts#L95) | TypeAlias |  | [Feature context](implementation/send-message.md#behavior) |
| [`StreamFrame`](../../src/shared/events.ts#L103) | TypeAlias |  | [Feature context](implementation/send-message.md#behavior) |
| [`UUID`](../../src/shared/events.ts#L137) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`CURSOR`](../../src/shared/events.ts#L138) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`SESSION_KEYS`](../../src/shared/events.ts#L139) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`TURN_PROJECTION_KEYS`](../../src/shared/events.ts#L160) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`SNAPSHOT_KEYS`](../../src/shared/events.ts#L172) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`LIVE_KEYS`](../../src/shared/events.ts#L173) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`MESSAGE_KEYS`](../../src/shared/events.ts#L174) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`MESSAGE_DELTA_KEYS`](../../src/shared/events.ts#L175) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`TOOL_KEYS`](../../src/shared/events.ts#L176) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`MAX_LIVE_MESSAGE_BLOCKS`](../../src/shared/events.ts#L177) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`MAX_LIVE_TEXT_RANGES`](../../src/shared/events.ts#L178) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`isRecord`](../../src/shared/events.ts#L180) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`hasExactKeys`](../../src/shared/events.ts#L184) | Function | value, expected | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isBoundedString`](../../src/shared/events.ts#L189) | Function | value, maxBytes | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isCursorFor`](../../src/shared/events.ts#L193) | Function | value, sessionId | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isSession`](../../src/shared/events.ts#L204) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isTurnProjection`](../../src/shared/events.ts#L216) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isLiveMessage`](../../src/shared/events.ts#L257) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isLiveMessageDelta`](../../src/shared/events.ts#L337) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isLiveTool`](../../src/shared/events.ts#L369) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isLiveProjection`](../../src/shared/events.ts#L395) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`hasBoundedJsonSize`](../../src/shared/events.ts#L409) | Function | value, maxBytes | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isCommonEvent`](../../src/shared/events.ts#L417) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |
| [`isStreamFrame`](../../src/shared/events.ts#L427) | Function | value | [Feature context](implementation/reconnect.md#mechanisms) |


## src/shared/history.ts

Feature context: [Send a message](implementation/send-message.md)

[Open source](../../src/shared/history.ts) · 229 lines

Local dependencies: [shared/sessions.ts](../../src/shared/sessions.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`HistoryBlock`](../../src/shared/history.ts#L3) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`ContextSource`](../../src/shared/history.ts#L12) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`HistoryEntry`](../../src/shared/history.ts#L19) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`HistoryPage`](../../src/shared/history.ts#L43) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`IMAGE_MIME_TYPES`](../../src/shared/history.ts#L64) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`record`](../../src/shared/history.ts#L66) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`text`](../../src/shared/history.ts#L69) | Function | value, limit | [Feature context](implementation/saved-history.md#mechanisms) |
| [`optionalText`](../../src/shared/history.ts#L72) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`optionalUuid`](../../src/shared/history.ts#L75) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`exact`](../../src/shared/history.ts#L78) | Function | value, keys | [Feature context](implementation/saved-history.md#mechanisms) |
| [`block`](../../src/shared/history.ts#L83) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`contextSource`](../../src/shared/history.ts#L104) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`entry`](../../src/shared/history.ts#L114) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |
| [`isHistoryPage`](../../src/shared/history.ts#L167) | Function | value | [Feature context](implementation/saved-history.md#mechanisms) |


## src/shared/images.ts

Feature context: [Send a message](implementation/send-message.md)

[Open source](../../src/shared/images.ts) · 98 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MAX_IMAGE_COUNT`](../../src/shared/images.ts#L3) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`MAX_IMAGE_BYTES`](../../src/shared/images.ts#L4) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`MAX_IMAGE_TOTAL_BYTES`](../../src/shared/images.ts#L5) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`MIME_TYPES`](../../src/shared/images.ts#L7) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`BASE64`](../../src/shared/images.ts#L8) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`ImageContent`](../../src/shared/images.ts#L11) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`object`](../../src/shared/images.ts#L17) | Function | value | [Feature context](implementation/compose-message.md#mechanisms) |
| [`base64ByteLength`](../../src/shared/images.ts#L21) | Function | value | [Feature context](implementation/compose-message.md#mechanisms) |
| [`decoded`](../../src/shared/images.ts#L34) | Function | value | [Feature context](implementation/compose-message.md#mechanisms) |
| [`signature`](../../src/shared/images.ts#L47) | Function | bytes, mimeType | [Feature context](implementation/compose-message.md#mechanisms) |
| [`isImageContent`](../../src/shared/images.ts#L64) | Function | value | [Feature context](implementation/compose-message.md#mechanisms) |
| [`imageByteLength`](../../src/shared/images.ts#L81) | Function | value | [Feature context](implementation/compose-message.md#mechanisms) |
| [`isImageContentArray`](../../src/shared/images.ts#L86) | Function | value | [Feature context](implementation/compose-message.md#mechanisms) |


## src/shared/protocol.ts

Feature context: [Send a message](implementation/send-message.md)

[Open source](../../src/shared/protocol.ts) · 48 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`DEFAULT_PORT`](../../src/shared/protocol.ts#L1) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`HostStatus`](../../src/shared/protocol.ts#L3) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`isHostStatus`](../../src/shared/protocol.ts#L14) | Function | value | [Feature context](implementation/host-service.md#mechanisms) |


## src/shared/sessions.ts

Feature context: [Send a message](implementation/send-message.md)

[Open source](../../src/shared/sessions.ts) · 234 lines

Local dependencies: [shared/thinking.ts](../../src/shared/thinking.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SESSION_ID`](../../src/shared/sessions.ts#L3) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`RuntimeConfiguration`](../../src/shared/sessions.ts#L5) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`SessionCreateRequest`](../../src/shared/sessions.ts#L10) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`SessionModelRequest`](../../src/shared/sessions.ts#L17) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`NativeExecutionInfo`](../../src/shared/sessions.ts#L30) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`SessionInfo`](../../src/shared/sessions.ts#L44) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`isRuntimeConfiguration`](../../src/shared/sessions.ts#L81) | Function | value | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`isSessionInfo`](../../src/shared/sessions.ts#L93) | Function | value | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`isNativeExecutionInfo`](../../src/shared/sessions.ts#L214) | Function | value | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`isSessionModelRequest`](../../src/shared/sessions.ts#L232) | Function | value | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`isHistoryCheck`](../../src/shared/sessions.ts#L199) | Function | | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`isSessionDisplayName`](../../src/shared/sessions.ts#L167) | Function |  | [Feature context](implementation/session-names.md#mechanisms) |
| [`isSessionNameRequest`](../../src/shared/sessions.ts#L178) | Function |  | [Feature context](implementation/session-names.md#mechanisms) |
| [`mergeSessionMetadata`](../../src/shared/sessions.ts#L71) | Function |  | [Feature context](implementation/session-names.md#mechanisms) |

## src/shared/thinking.ts

Feature context: [Send a message](implementation/send-message.md)

[Open source](../../src/shared/thinking.ts) · 66 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`THINKING_LEVELS`](../../src/shared/thinking.ts#L1) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`ThinkingLevel`](../../src/shared/thinking.ts#L3) | TypeAlias |  | [Feature context](implementation/send-message.md#behavior) |
| [`ModelCapabilitiesRequest`](../../src/shared/thinking.ts#L5) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`ModelCapabilitiesResponse`](../../src/shared/thinking.ts#L10) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`isObject`](../../src/shared/thinking.ts#L15) | Function | value | [Feature context](implementation/models.md#mechanisms) |
| [`isThinkingLevel`](../../src/shared/thinking.ts#L19) | Function | value | [Feature context](implementation/models.md#mechanisms) |
| [`isModelCapabilitiesRequest`](../../src/shared/thinking.ts#L23) | Function | value | [Feature context](implementation/models.md#mechanisms) |
| [`isModelCapabilitiesResponse`](../../src/shared/thinking.ts#L38) | Function | value | [Feature context](implementation/models.md#mechanisms) |


## src/shared/turns.ts

Feature context: [Send a message](implementation/send-message.md)

[Open source](../../src/shared/turns.ts) · 149 lines

Local dependencies: [shared/images.ts](../../src/shared/images.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`TurnStatus`](../../src/shared/turns.ts#L3) | TypeAlias |  | [Feature context](implementation/send-message.md#behavior) |
| [`TurnError`](../../src/shared/turns.ts#L12) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`TurnCreateRequest`](../../src/shared/turns.ts#L17) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`TurnInfo`](../../src/shared/turns.ts#L23) | Interface |  | [Feature context](implementation/send-message.md#behavior) |
| [`UUID`](../../src/shared/turns.ts#L35) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`TURN_STATUSES`](../../src/shared/turns.ts#L36) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`TURN_INFO_KEYS`](../../src/shared/turns.ts#L45) | Module value | Inferred from initializer | [Feature context](implementation/send-message.md#behavior) |
| [`hasExactKeys`](../../src/shared/turns.ts#L57) | Function | value, expected | [Feature context](implementation/send-message.md#mechanisms) |
| [`isUuid`](../../src/shared/turns.ts#L62) | Function | value | [Feature context](implementation/send-message.md#mechanisms) |
| [`isTimestamp`](../../src/shared/turns.ts#L66) | Function | value | [Feature context](implementation/send-message.md#mechanisms) |
| [`isTurnError`](../../src/shared/turns.ts#L70) | Function | value | [Feature context](implementation/send-message.md#mechanisms) |
| [`isTurnCreateRequest`](../../src/shared/turns.ts#L85) | Function | value | [Feature context](implementation/send-message.md#mechanisms) |
| [`isTurnInfo`](../../src/shared/turns.ts#L114) | Function | value | [Feature context](implementation/send-message.md#mechanisms) |


## src/storage/catalog.ts

Feature context: [Create and return to a conversation](implementation/session-lifecycle.md)

[Open source](../../src/storage/catalog.ts) · 1238 lines

Local dependencies: [local/files.ts](../../src/local/files.ts), [local/paths.ts](../../src/local/paths.ts), [shared/thinking.ts](../../src/shared/thinking.ts), [shared/sessions.ts](../../src/shared/sessions.ts), [shared/turns.ts](../../src/shared/turns.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`StoredSession`](../../src/storage/catalog.ts#L19) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`StoredTurn`](../../src/storage/catalog.ts#L52) | Interface |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SCHEMA_VERSION`](../../src/storage/catalog.ts#L56) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`V1_SCHEMA_VERSION`](../../src/storage/catalog.ts#L58) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`V2_SCHEMA_VERSION`](../../src/storage/catalog.ts#L59) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`V3_SCHEMA_VERSION`](../../src/storage/catalog.ts#L60) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`DATABASE_NAME`](../../src/storage/catalog.ts#L65) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SESSION_COLUMNS`](../../src/storage/catalog.ts#L71) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`V3_SESSION_COLUMNS`](../../src/storage/catalog.ts#L82) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`CONFIGURATION_SCHEMA`](../../src/storage/catalog.ts#L87) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`V2_SESSIONS_SCHEMA`](../../src/storage/catalog.ts#L89) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`V3_SESSIONS_SCHEMA`](../../src/storage/catalog.ts#L91) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SESSIONS_SCHEMA`](../../src/storage/catalog.ts#L105) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`TURNS_SCHEMA`](../../src/storage/catalog.ts#L109) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`ACTIVE_TURN_INDEX`](../../src/storage/catalog.ts#L111) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`TURN_COLUMNS`](../../src/storage/catalog.ts#L113) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SESSION_STATUSES`](../../src/storage/catalog.ts#L125) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`TURN_STATUSES`](../../src/storage/catalog.ts#L126) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`TERMINAL_TURN_STATUSES`](../../src/storage/catalog.ts#L135) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`ALLOWED_TURN_TRANSITIONS`](../../src/storage/catalog.ts#L141) | Module value | `Readonly<Record<TurnStatus, ReadonlySet<TurnStatus>>>` | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`PAYLOAD_IDENTITY`](../../src/storage/catalog.ts#L150) | Module value | Inferred from initializer | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`isSessionStatus`](../../src/storage/catalog.ts#L152) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`isTurnStatus`](../../src/storage/catalog.ts#L156) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`invalidCatalog`](../../src/storage/catalog.ts#L160) | Function | reason | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`isNonEmptyString`](../../src/storage/catalog.ts#L166) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`isNullableNonEmptyString`](../../src/storage/catalog.ts#L170) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`isSafeIntegerValue`](../../src/storage/catalog.ts#L174) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`isStoredSession`](../../src/storage/catalog.ts#L201) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`hasExactKeys`](../../src/storage/catalog.ts#L277) | Function | value, expected | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`isStoredTurn`](../../src/storage/catalog.ts#L282) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`assertRuntimeConfiguration`](../../src/storage/catalog.ts#L330) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`integerFromDatabase`](../../src/storage/catalog.ts#L354) | Function | row, column | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`stringFromDatabase`](../../src/storage/catalog.ts#L368) | Function | row, column | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`nullableStringFromDatabase`](../../src/storage/catalog.ts#L408) | Function | row, column | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`nullableThinkingLevelFromDatabase`](../../src/storage/catalog.ts#L420) | Function | row | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`sessionFromDatabase`](../../src/storage/catalog.ts#L441) | Function | row | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`entryIdsFromDatabase`](../../src/storage/catalog.ts#L482) | Function | row | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`nullableErrorFromDatabase`](../../src/storage/catalog.ts#L502) | Function | row | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`turnFromDatabase`](../../src/storage/catalog.ts#L517) | Function | row | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`databaseRows`](../../src/storage/catalog.ts#L541) | Function | database, sql | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`hasUserSchema`](../../src/storage/catalog.ts#L545) | Function | database | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`verifySchema`](../../src/storage/catalog.ts#L554) | Function | database, version | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`migrateV2ToV3`](../../src/storage/catalog.ts#L615) | Function | database | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`migrateV3ToV4`](../../src/storage/catalog.ts#L631) | Function | database | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`migrateV8ToV9`](../../src/storage/catalog.ts#L704) | Function | database | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`initializeSchema`](../../src/storage/catalog.ts#L712) | Function | database | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`validateDatabaseFile`](../../src/storage/catalog.ts#L799) | Function | path | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`validateRecord`](../../src/storage/catalog.ts#L823) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`validateTurnRecord`](../../src/storage/catalog.ts#L827) | Function | value | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`SessionCatalog`](../../src/storage/catalog.ts#L831) | Class |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionCatalog.database`](../../src/storage/catalog.ts#L774) | Property |  | [Feature context](implementation/session-lifecycle.md#behavior) |
| [`SessionCatalog.constructor`](../../src/storage/catalog.ts#L834) | Constructor | database | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.open`](../../src/storage/catalog.ts#L838) | Method | dataDir | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.configuration`](../../src/storage/catalog.ts#L877) | Method |  | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.configure`](../../src/storage/catalog.ts#L887) | Method | config | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.list`](../../src/storage/catalog.ts#L951) | Method |  | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.get`](../../src/storage/catalog.ts#L958) | Method | id | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.findRequest`](../../src/storage/catalog.ts#L965) | Method | requestId | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.insert`](../../src/storage/catalog.ts#L972) | Method | record | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.setWorkspace`](../../src/storage/catalog.ts#L1002) | Method | id, openedAt | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionCatalog.recordWorkspaceClose`](../../src/storage/catalog.ts#L1014) | Method | id, sessionFile, leafId | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionCatalog.pendingWorkspaceCloses`](../../src/storage/catalog.ts#L1035) | Method |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionCatalog.finishWorkspaceClose`](../../src/storage/catalog.ts#L1046) | Method | id | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionCatalog.update`](../../src/storage/catalog.ts#L1098) | Method | record | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.interruptCreating`](../../src/storage/catalog.ts#L1193) | Method | now | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`SessionCatalog.insertTurn`](../../src/storage/catalog.ts#L1203) | Method | record | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.updateTurn`](../../src/storage/catalog.ts#L1222) | Method | record | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.getTurn`](../../src/storage/catalog.ts#L1260) | Method | sessionId, runId | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.findTurnRequest`](../../src/storage/catalog.ts#L1267) | Method | sessionId, requestId | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.latestTurn`](../../src/storage/catalog.ts#L1274) | Method | sessionId | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.activeTurn`](../../src/storage/catalog.ts#L1281) | Method | sessionId | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.listTurns`](../../src/storage/catalog.ts#L1290) | Method |  | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.markTurnDispatching`](../../src/storage/catalog.ts#L1297) | Method | record, session | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.interruptTurns`](../../src/storage/catalog.ts#L1320) | Method | now | [Feature context](implementation/send-message.md#mechanisms) |
| [`SessionCatalog.close`](../../src/storage/catalog.ts#L1343) | Method |  | [Feature context](implementation/send-message.md#mechanisms) |
| [`isHistoryCheckState`](../../src/storage/catalog.ts#L178) | Function | | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`nullableHistoryCheckFromDatabase`](../../src/storage/catalog.ts#L429) | Function | | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`migrateV4ToV5`](../../src/storage/catalog.ts#L647) | Function | | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`migrateV5ToV6`](../../src/storage/catalog.ts#L663) | Function |  | [Feature context](implementation/session-names.md#mechanisms) |
| [`SessionCatalog.rename`](../../src/storage/catalog.ts#L1050) | Method |  | [Feature context](implementation/session-names.md#mechanisms) |
| [`isCanonicalLibraryRoot`](../../src/storage/catalog.ts#L376) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`libraryBindingFromDatabase`](../../src/storage/catalog.ts#L386) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`libraryReferenceFromDatabase`](../../src/storage/catalog.ts#L398) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`migrateV6ToV7`](../../src/storage/catalog.ts#L674) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`SessionCatalog.bindLibrary`](../../src/storage/catalog.ts#L896) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`SessionCatalog.listLibraryReferences`](../../src/storage/catalog.ts#L921) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`SessionCatalog.addLibraryReference`](../../src/storage/catalog.ts#L931) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`SessionCatalog.removeLibraryReference`](../../src/storage/catalog.ts#L941) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`SessionCatalog.#validateLibraryRows`](../../src/storage/catalog.ts#L1331) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`isStoredSourceObservation`](../../src/storage/catalog.ts#L185) | Function | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`migrateV7ToV8`](../../src/storage/catalog.ts#L681) | Function | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionCatalog.sourceObservation`](../../src/storage/catalog.ts#L1127) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionCatalog.recordHistoryCheck`](../../src/storage/catalog.ts#L1142) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`StoredSourceObservation`](../../src/storage/catalog.ts#L47) | Interface | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`V7_SESSIONS_SCHEMA`](../../src/storage/catalog.ts#L97) | Module value | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SOURCE_OBSERVATIONS_SCHEMA`](../../src/storage/catalog.ts#L119) | Module value | | [Feature context](implementation/history-retirement.md#mechanisms) |


## src/integrations/configuration.ts

Feature context: [Coordinate history cleanup](implementation/history-retirement.md)

[Open source](../../src/integrations/configuration.ts) · 72 lines

Local dependencies: [src/local/files.ts](../../src/local/files.ts), [src/local/paths.ts](../../src/local/paths.ts), [src/runtime/pi-rpc.ts](../../src/runtime/pi-rpc.ts), [src/shared/library.ts](../../src/shared/library.ts), [src/integrations/current.ts](../../src/integrations/current.ts), [src/integrations/distill.ts](../../src/integrations/distill.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`IntegrationsConfiguration`](../../src/integrations/configuration.ts#L9) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`absolutePath`](../../src/integrations/configuration.ts#L14) | Function | | [Feature context](implementation/history-retirement.md#ownership) |
| [`readIntegrations`](../../src/integrations/configuration.ts#L18) | Function | | [Feature context](implementation/history-retirement.md#ownership) |

## src/integrations/distill.ts

Feature context: [Coordinate history cleanup](implementation/history-retirement.md)

[Open source](../../src/integrations/distill.ts) · 101 lines

Local dependencies: [src/memory/host-storage.ts](../../src/memory/host-storage.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`DistillConfiguration`](../../src/integrations/distill.ts#L3) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillSource`](../../src/integrations/distill.ts#L7) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillChild`](../../src/integrations/distill.ts#L14) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillUseSource`](../../src/integrations/distill.ts#L19) | Type alias | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillUseRecord`](../../src/integrations/distill.ts#L25) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillRecovery`](../../src/integrations/distill.ts#L37) | Type alias | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillDeletionReceipt`](../../src/integrations/distill.ts#L41) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillRead`](../../src/integrations/distill.ts#L50) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillUse`](../../src/integrations/distill.ts#L55) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`DistillStorage`](../../src/integrations/distill.ts#L79) | Interface | | [Feature context](implementation/history-retirement.md#ownership) |
| [`supportsWorkspaceHolds`](../../src/integrations/distill.ts#L89) | Function | storage | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`openDistill`](../../src/integrations/distill.ts#L99) | Function | | [Feature context](implementation/history-retirement.md#ownership) |

## src/sessions/source-access.ts

Feature context: [Coordinate history cleanup](implementation/history-retirement.md)

[Open source](../../src/sessions/source-access.ts) · 282 lines

Local dependencies: [src/integrations/distill.ts](../../src/integrations/distill.ts), [src/storage/catalog.ts](../../src/storage/catalog.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SourceSession`](../../src/sessions/source-access.ts#L18) | Type alias | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`sourceReference`](../../src/sessions/source-access.ts#L20) | Function | source | [Feature context](implementation/session-lifecycle.md#ownership) |
| [`hasExited`](../../src/sessions/source-access.ts#L28) | Function | pid | [Feature context](implementation/session-lifecycle.md#execution) |
| [`OpeningSource`](../../src/sessions/source-access.ts#L62) | Interface | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SourceAccessError`](../../src/sessions/source-access.ts#L67) | Class | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SourceAccessError.constructor`](../../src/sessions/source-access.ts#L68) | Constructor | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess`](../../src/sessions/source-access.ts#L77) | Class | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#storage`](../../src/sessions/source-access.ts#L59) | Property | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#reads`](../../src/sessions/source-access.ts#L60) | Property | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#children`](../../src/sessions/source-access.ts#L61) | Property | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#releases`](../../src/sessions/source-access.ts#L62) | Property | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.constructor`](../../src/sessions/source-access.ts#L84) | Constructor | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.managesWorkspace`](../../src/sessions/source-access.ts#L95) | GetAccessor |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionSourceAccess.heldWorkspaceIds`](../../src/sessions/source-access.ts#L99) | Method |  | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionSourceAccess.holdWorkspace`](../../src/sessions/source-access.ts#L103) | Method | source, signal | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionSourceAccess.releaseWorkspace`](../../src/sessions/source-access.ts#L122) | Method | source, leafId | [Feature context](implementation/session-lifecycle.md#execution) |
| [`SessionSourceAccess.read`](../../src/sessions/source-access.ts#L130) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#releaseRead`](../../src/sessions/source-access.ts#L322) | Method | lease | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.begin`](../../src/sessions/source-access.ts#L203) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.drain`](../../src/sessions/source-access.ts#L241) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#acquireRead`](../../src/sessions/source-access.ts#L267) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#acquireBegin`](../../src/sessions/source-access.ts#L282) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#release`](../../src/sessions/source-access.ts#L297) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`matchingDeletion`](../../src/sessions/source-access.ts#L48) | Function | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.missing`](../../src/sessions/source-access.ts#L168) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SessionSourceAccess.#withReadLease`](../../src/sessions/source-access.ts#L306) | Method | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`SourceReadObservation`](../../src/sessions/source-access.ts#L37) | Interface | | [Feature context](implementation/history-retirement.md#mechanisms) |
| [`MissingSourceObservation`](../../src/sessions/source-access.ts#L43) | Interface | | [Feature context](implementation/history-retirement.md#mechanisms) |


## src/integrations/current.ts

Feature context: [Read external content in Current’s library](implementation/library.md)

[Open source](../../src/integrations/current.ts) · 219 lines

Local dependencies: [src/reading/library/index.ts](../../src/reading/library/index.ts), [src/shared/library.ts](../../src/shared/library.ts), [src/local/paths.ts](../../src/local/paths.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`record`](../../src/integrations/current.ts#L45) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`clip`](../../src/integrations/current.ts#L49) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`unavailable`](../../src/integrations/current.ts#L58) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibraryError.constructor`](../../src/integrations/current.ts#L65) | Constructor | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.constructor`](../../src/integrations/current.ts#L78) | Constructor | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.open`](../../src/integrations/current.ts#L84) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.search`](../../src/integrations/current.ts#L97) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.latest`](../../src/integrations/current.ts#L112) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.read`](../../src/integrations/current.ts#L126) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.close`](../../src/integrations/current.ts#L148) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.#call`](../../src/integrations/current.ts#L156) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.#project`](../../src/integrations/current.ts#L166) | Method | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibraryConfig`](../../src/integrations/current.ts#L19) | Interface | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentContentLibrary`](../../src/integrations/current.ts#L25) | Interface | | [Feature context](implementation/library.md#mechanisms) |
| [`ERROR_MESSAGES`](../../src/integrations/current.ts#L38) | Module value | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibraryError`](../../src/integrations/current.ts#L62) | Class | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibraryError.code`](../../src/integrations/current.ts#L63) | Property | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary`](../../src/integrations/current.ts#L73) | Class | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.binding`](../../src/integrations/current.ts#L74) | Property | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.root`](../../src/integrations/current.ts#L75) | Property | | [Feature context](implementation/library.md#mechanisms) |
| [`CurrentLibrary.#api`](../../src/integrations/current.ts#L76) | Property | | [Feature context](implementation/library.md#mechanisms) |

## src/integrations/memory.ts

Feature context: [Search and read Memory](implementation/memory.md)

[Open source](../../src/integrations/memory.ts) · 110 lines

Local dependencies: [src/memory/host-storage.ts](../../src/memory/host-storage.ts), [src/runtime/pi-rpc.ts](../../src/runtime/pi-rpc.ts), [src/shared/memory.ts](../../src/shared/memory.ts), [src/integrations/distill.ts](../../src/integrations/distill.ts).

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MemoryStorageReader`](../../src/integrations/memory.ts#L18) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReaderError`](../../src/integrations/memory.ts#L25) | Class |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReaderError.code`](../../src/integrations/memory.ts#L26) | Property |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReaderError.constructor`](../../src/integrations/memory.ts#L28) | Constructor | code | [Feature context](implementation/memory.md#mechanisms) |
| [`memoryErrorMessage`](../../src/integrations/memory.ts#L35) | Function | code | [Feature context](implementation/memory.md#mechanisms) |
| [`asMemoryReaderError`](../../src/integrations/memory.ts#L50) | Function | error | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReader`](../../src/integrations/memory.ts#L56) | Class |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReader.#reader`](../../src/integrations/memory.ts#L57) | Property |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReader.constructor`](../../src/integrations/memory.ts#L59) | Constructor | reader | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReader.search`](../../src/integrations/memory.ts#L74) | Method | request | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReader.list`](../../src/integrations/memory.ts#L63) | Method | request | [Feature context](implementation/memory.md#execution) |
| [`MemoryReader.read`](../../src/integrations/memory.ts#L86) | Method | request | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReader.close`](../../src/integrations/memory.ts#L99) | Method |  | [Feature context](implementation/memory.md#mechanisms) |
| [`openMemoryReader`](../../src/integrations/memory.ts#L108) | Function | configuration | [Feature context](implementation/memory.md#mechanisms) |

## src/integrations/rpc-extensions.ts

[Open source](../../src/integrations/rpc-extensions.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`rpcExtensions`](../../src/integrations/rpc-extensions.ts#L22) | Function | stores | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`rpcStorePath`](../../src/integrations/rpc-extensions.ts#L34) | Function | name | [Feature context](implementation/session-lifecycle.md#mechanisms) |
| [`requireLegacyPackagesRemoved`](../../src/integrations/rpc-extensions.ts#L42) | Function | agentDirectory | [Feature context](implementation/session-lifecycle.md#mechanisms) |

## src/integrations/rpc-memory.ts

[Open source](../../src/integrations/rpc-memory.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`hostedMemory`](../../src/integrations/rpc-memory.ts#L5) | Function | pi | [Feature context](implementation/memory.md#domain-processing) |

## src/integrations/rpc-reading.ts

[Open source](../../src/integrations/rpc-reading.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`hostedReading`](../../src/integrations/rpc-reading.ts#L5) | Function | pi | [Feature context](implementation/library.md#domain-processing) |

## src/shared/library.ts

Feature context: [Read external content in Current’s library](implementation/library.md)

[Open source](../../src/shared/library.ts) · 248 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`record`](../../src/shared/library.ts#L78) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`exact`](../../src/shared/library.ts#L82) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`keysWithOptional`](../../src/shared/library.ts#L88) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`text`](../../src/shared/library.ts#L97) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibraryBinding`](../../src/shared/library.ts#L108) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`source`](../../src/shared/library.ts#L112) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`validLimit`](../../src/shared/library.ts#L116) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibraryErrorCode`](../../src/shared/library.ts#L125) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibrarySearchRequest`](../../src/shared/library.ts#L129) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibraryLatestRequest`](../../src/shared/library.ts#L139) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibraryReference`](../../src/shared/library.ts#L148) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibraryReferencesResponse`](../../src/shared/library.ts#L160) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibraryItemView`](../../src/shared/library.ts#L169) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibraryItemsResponse`](../../src/shared/library.ts#L219) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`isLibraryLatestResponse`](../../src/shared/library.ts#L231) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`libraryItemPath`](../../src/shared/library.ts#L245) | Function | | [Feature context](implementation/library.md#mechanisms) |
| [`LIBRARY_SEARCH_LIMIT`](../../src/shared/library.ts#L1) | Module value | | [Feature context](implementation/library.md#mechanisms) |
| [`LIBRARY_EXCERPT_CHARACTERS`](../../src/shared/library.ts#L2) | Module value | | [Feature context](implementation/library.md#mechanisms) |
| [`LIBRARY_READ_CHARACTERS`](../../src/shared/library.ts#L3) | Module value | | [Feature context](implementation/library.md#mechanisms) |
| [`LIBRARY_ERROR_CODES`](../../src/shared/library.ts#L5) | Module value | | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryErrorCode`](../../src/shared/library.ts#L12) | Type alias | | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryCompleteness`](../../src/shared/library.ts#L13) | Type alias | | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryReference`](../../src/shared/library.ts#L15) | Interface | | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryReferencesResponse`](../../src/shared/library.ts#L21) | Interface | | [Feature context](implementation/library.md#mechanisms) |
| [`LibrarySearchRequest`](../../src/shared/library.ts#L25) | Interface | | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryLatestRequest`](../../src/shared/library.ts#L31) | Interface | | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryItemView`](../../src/shared/library.ts#L46) | TypeAlias | | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryItemsResponse`](../../src/shared/library.ts#L65) | Interface | | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryLatestResponse`](../../src/shared/library.ts#L70) | Interface | | [Feature context](implementation/library.md#mechanisms) |
| [`UUID`](../../src/shared/library.ts#L74) | Module value | | [Feature context](implementation/library.md#mechanisms) |
| [`BINDING`](../../src/shared/library.ts#L75) | Module value | | [Feature context](implementation/library.md#mechanisms) |
| [`SOURCE`](../../src/shared/library.ts#L76) | Module value | | [Feature context](implementation/library.md#mechanisms) |


| [`LibraryItemBase`](../../src/shared/library.ts#L36) | Interface |  | [Feature context](implementation/library.md#mechanisms) |
| [`LibraryItemBase`](../../src/shared/library.ts#L36) | Interface |  | [Feature context](implementation/library.md#mechanisms) |

## src/shared/memory.ts

Feature context: [Search and read Memory](implementation/memory.md)

[Open source](../../src/shared/memory.ts) · 240 lines

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MEMORY_SEARCH_LIMIT`](../../src/shared/memory.ts#L1) | Module value |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MEMORY_QUERY_CODEPOINTS`](../../src/shared/memory.ts#L2) | Module value |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MEMORY_PREVIEW_CODEPOINTS`](../../src/shared/memory.ts#L3) | Module value |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MEMORY_READ_CODEPOINTS`](../../src/shared/memory.ts#L4) | Module value |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MEMORY_CURSOR_CHARACTERS`](../../src/shared/memory.ts#L5) | Module value |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MEMORY_ID_CODEPOINTS`](../../src/shared/memory.ts#L6) | Module value |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MEMORY_ERROR_CODES`](../../src/shared/memory.ts#L8) | Module value |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryErrorCode`](../../src/shared/memory.ts#L16) | TypeAlias |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemorySearchRequest`](../../src/shared/memory.ts#L23) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryListRequest`](../../src/shared/memory.ts#L18) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemorySearchItem`](../../src/shared/memory.ts#L27) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryListItem`](../../src/shared/memory.ts#L38) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemorySearchResponse`](../../src/shared/memory.ts#L33) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryListResponse`](../../src/shared/memory.ts#L42) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReadRequest`](../../src/shared/memory.ts#L47) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`MemoryReadResponse`](../../src/shared/memory.ts#L53) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`ClientCapabilityState`](../../src/shared/memory.ts#L60) | TypeAlias |  | [Feature context](implementation/memory.md#mechanisms) |
| [`ClientCapability`](../../src/shared/memory.ts#L62) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`ClientCapabilities`](../../src/shared/memory.ts#L67) | Interface |  | [Feature context](implementation/memory.md#mechanisms) |
| [`record`](../../src/shared/memory.ts#L72) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`exact`](../../src/shared/memory.ts#L76) | Function | value, keys | [Feature context](implementation/memory.md#mechanisms) |
| [`keysWithOptional`](../../src/shared/memory.ts#L82) | Function | value, required, optional | [Feature context](implementation/memory.md#mechanisms) |
| [`wellFormed`](../../src/shared/memory.ts#L90) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`text`](../../src/shared/memory.ts#L104) | Function | value, limit, allowEmpty, rejectNul | [Feature context](implementation/memory.md#mechanisms) |
| [`revision`](../../src/shared/memory.ts#L120) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`cursor`](../../src/shared/memory.ts#L124) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`memoryId`](../../src/shared/memory.ts#L128) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`isMemoryErrorCode`](../../src/shared/memory.ts#L132) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`isMemorySearchRequest`](../../src/shared/memory.ts#L153) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`optionalPageRequest`](../../src/shared/memory.ts#L136) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`isMemoryListRequest`](../../src/shared/memory.ts#L147) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`isMemoryReadRequest`](../../src/shared/memory.ts#L162) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`memoryPreview`](../../src/shared/memory.ts#L172) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`memoryPage`](../../src/shared/memory.ts#L180) | Function | value, isItem | [Feature context](implementation/memory.md#mechanisms) |
| [`isMemorySearchResponse`](../../src/shared/memory.ts#L191) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`isMemoryListResponse`](../../src/shared/memory.ts#L198) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`isMemoryReadResponse`](../../src/shared/memory.ts#L211) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`isCapability`](../../src/shared/memory.ts#L222) | Function | value | [Feature context](implementation/memory.md#mechanisms) |
| [`isClientCapabilities`](../../src/shared/memory.ts#L233) | Function | value | [Feature context](implementation/memory.md#mechanisms) |

Indexed **52 source files** and **738 callable explanations**.

## src/memory/diagnostics/recorder.ts

[src/memory/diagnostics/recorder.ts](../../src/memory/diagnostics/recorder.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`version`](../../src/memory/diagnostics/recorder.ts#L30) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`member`](../../src/memory/diagnostics/recorder.ts#L33) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`field`](../../src/memory/diagnostics/recorder.ts#L36) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`errorClass`](../../src/memory/diagnostics/recorder.ts#L44) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`errorFields`](../../src/memory/diagnostics/recorder.ts#L66) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`LocalDiagnostics.constructor`](../../src/memory/diagnostics/recorder.ts#L102) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`LocalDiagnostics.#open`](../../src/memory/diagnostics/recorder.ts#L106) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`LocalDiagnostics.#expire`](../../src/memory/diagnostics/recorder.ts#L161) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`LocalDiagnostics.record`](../../src/memory/diagnostics/recorder.ts#L178) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`LocalDiagnostics.close`](../../src/memory/diagnostics/recorder.ts#L333) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/diagnostics/types.ts

[src/memory/diagnostics/types.ts](../../src/memory/diagnostics/types.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`diagnose`](../../src/memory/diagnostics/types.ts#L52) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/distill/coordinator.ts

[src/memory/distill/coordinator.ts](../../src/memory/distill/coordinator.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ConsolidationCoordinator.constructor`](../../src/memory/distill/coordinator.ts#L98) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.start`](../../src/memory/distill/coordinator.ts#L102) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.observe`](../../src/memory/distill/coordinator.ts#L120) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.beforeCompact`](../../src/memory/distill/coordinator.ts#L141) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.afterCompact`](../../src/memory/distill/coordinator.ts#L169) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.compactFailed`](../../src/memory/distill/coordinator.ts#L197) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.setForegroundBusy`](../../src/memory/distill/coordinator.ts#L218) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.whenIdle`](../../src/memory/distill/coordinator.ts#L225) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.shutdown`](../../src/memory/distill/coordinator.ts#L235) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#now`](../../src/memory/distill/coordinator.ts#L294) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#retryContext`](../../src/memory/distill/coordinator.ts#L298) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#database`](../../src/memory/distill/coordinator.ts#L307) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#sourceReference`](../../src/memory/distill/coordinator.ts#L312) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#triggerInput`](../../src/memory/distill/coordinator.ts#L323) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#load`](../../src/memory/distill/coordinator.ts#L331) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#compaction`](../../src/memory/distill/coordinator.ts#L367) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#kick`](../../src/memory/distill/coordinator.ts#L425) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#canRun`](../../src/memory/distill/coordinator.ts#L464) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#notifyIdleWaiters`](../../src/memory/distill/coordinator.ts#L475) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#waitUntilIdle`](../../src/memory/distill/coordinator.ts#L479) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#startClaim`](../../src/memory/distill/coordinator.ts#L513) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#finishClaim`](../../src/memory/distill/coordinator.ts#L535) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#retryIfNeeded`](../../src/memory/distill/coordinator.ts#L541) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#hasQueuedWork`](../../src/memory/distill/coordinator.ts#L552) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#hasPendingTriggers`](../../src/memory/distill/coordinator.ts#L565) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#retry`](../../src/memory/distill/coordinator.ts#L587) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#retryWhenIdle`](../../src/memory/distill/coordinator.ts#L604) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#deferKick`](../../src/memory/distill/coordinator.ts#L615) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#runPass`](../../src/memory/distill/coordinator.ts#L633) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#recover`](../../src/memory/distill/coordinator.ts#L728) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#prepareTrigger`](../../src/memory/distill/coordinator.ts#L794) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#prepareIndexed`](../../src/memory/distill/coordinator.ts#L836) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#prepareJobs`](../../src/memory/distill/coordinator.ts#L926) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#processJob`](../../src/memory/distill/coordinator.ts#L994) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#releaseClaim`](../../src/memory/distill/coordinator.ts#L1195) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCoordinator.#notifyProgress`](../../src/memory/distill/coordinator.ts#L1236) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`closeTriggerId`](../../src/memory/distill/coordinator.ts#L1245) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`assertSnapshotMatches`](../../src/memory/distill/coordinator.ts#L1258) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`triggerLineageSessionIds`](../../src/memory/distill/coordinator.ts#L1289) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`sourceBoundary`](../../src/memory/distill/coordinator.ts#L1299) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`anchor`](../../src/memory/distill/coordinator.ts#L1340) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`abortable`](../../src/memory/distill/coordinator.ts#L1353) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validSnapshot`](../../src/memory/distill/coordinator.ts#L1375) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/distill/failure.ts

[src/memory/distill/failure.ts](../../src/memory/distill/failure.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`DistillFailure.constructor`](../../src/memory/distill/failure.ts#L22) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/distill/model-selection.ts

[src/memory/distill/model-selection.ts](../../src/memory/distill/model-selection.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`unavailable`](../../src/memory/distill/model-selection.ts#L12) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validIdentifier`](../../src/memory/distill/model-selection.ts#L16) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`selectConsolidationModel`](../../src/memory/distill/model-selection.ts#L21) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/distill/model.ts

[src/memory/distill/model.ts](../../src/memory/distill/model.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ConsolidationError.constructor`](../../src/memory/distill/model.ts#L106) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`isRecord`](../../src/memory/distill/model.ts#L132) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`exactRecord`](../../src/memory/distill/model.ts#L136) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validUnicode`](../../src/memory/distill/model.ts#L155) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`text`](../../src/memory/distill/model.ts#L159) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isJsonValue`](../../src/memory/distill/model.ts#L181) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isJsonObject`](../../src/memory/distill/model.ts#L200) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isStopReason`](../../src/memory/distill/model.ts#L204) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isUsage`](../../src/memory/distill/model.ts#L211) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateBatch`](../../src/memory/distill/model.ts#L235) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateConsolidationModel`](../../src/memory/distill/model.ts#L316) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`serializeRequest`](../../src/memory/distill/model.ts#L340) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`prepareConsolidationRequest`](../../src/memory/distill/model.ts#L348) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`fitsConsolidationRequest`](../../src/memory/distill/model.ts#L403) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseToolCall`](../../src/memory/distill/model.ts#L432) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`replaySignature`](../../src/memory/distill/model.ts#L462) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateAssistantMessage`](../../src/memory/distill/model.ts#L470) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`hasToolCalls`](../../src/memory/distill/model.ts#L532) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`toolCalls`](../../src/memory/distill/model.ts#L536) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`responseText`](../../src/memory/distill/model.ts#L540) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`toolResultMessage`](../../src/memory/distill/model.ts#L547) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`resultBody`](../../src/memory/distill/model.ts#L559) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`retrievalFailureReason`](../../src/memory/distill/model.ts#L566) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`resultWithDetails`](../../src/memory/distill/model.ts#L579) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isSiblingBranch`](../../src/memory/distill/model.ts#L591) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`positiveRevision`](../../src/memory/distill/model.ts#L606) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSourceKeys`](../../src/memory/distill/model.ts#L610) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseOperations`](../../src/memory/distill/model.ts#L630) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`toChanges`](../../src/memory/distill/model.ts#L738) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`raceAbort`](../../src/memory/distill/model.ts#L760) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`boundedDelayMs`](../../src/memory/distill/model.ts#L782) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`delayFromHeader`](../../src/memory/distill/model.ts#L788) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`providerHeader`](../../src/memory/distill/model.ts#L805) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`retryAfterFromHeaders`](../../src/memory/distill/model.ts#L816) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`structuredRetryAfterMs`](../../src/memory/distill/model.ts#L824) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`callerAbortReason`](../../src/memory/distill/model.ts#L844) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`consolidateWithModel`](../../src/memory/distill/model.ts#L852) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/distill/preparation.ts

[src/memory/distill/preparation.ts](../../src/memory/distill/preparation.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`planSources`](../../src/memory/distill/preparation.ts#L33) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`sourcePartsForEntry`](../../src/memory/distill/preparation.ts#L134) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`splitText`](../../src/memory/distill/preparation.ts#L172) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`selectContext`](../../src/memory/distill/preparation.ts#L207) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`serializedBytes`](../../src/memory/distill/preparation.ts#L223) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/distill/retry-context.ts

[src/memory/distill/retry-context.ts](../../src/memory/distill/retry-context.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`distillRetryContext`](../../src/memory/distill/retry-context.ts#L18) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`sourceVersion`](../../src/memory/distill/retry-context.ts#L30) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`invalidSessionPath`](../../src/memory/distill/retry-context.ts#L91) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`modelKey`](../../src/memory/distill/retry-context.ts#L99) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`modelText`](../../src/memory/distill/retry-context.ts#L118) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`modelLimit`](../../src/memory/distill/retry-context.ts#L128) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`fingerprint`](../../src/memory/distill/retry-context.ts#L132) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/distill/retry.ts

[src/memory/distill/retry.ts](../../src/memory/distill/retry.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`isRecord`](../../src/memory/distill/retry.ts#L39) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`record`](../../src/memory/distill/retry.ts#L43) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`exactFields`](../../src/memory/distill/retry.ts#L50) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`identity`](../../src/memory/distill/retry.ts#L65) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseDistillRetryContext`](../../src/memory/distill/retry.ts#L78) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseDistillFailureInput`](../../src/memory/distill/retry.ts#L91) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseDistillTaskKind`](../../src/memory/distill/retry.ts#L131) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseDistillFailureRecord`](../../src/memory/distill/retry.ts#L136) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`sameDistillFailureContext`](../../src/memory/distill/retry.ts#L163) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`canRetryDistillFailure`](../../src/memory/distill/retry.ts#L185) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`sameFailureFamily`](../../src/memory/distill/retry.ts#L198) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`makeDistillFailureRecord`](../../src/memory/distill/retry.ts#L208) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/distill/runtime.ts

[src/memory/distill/runtime.ts](../../src/memory/distill/runtime.ts)

## src/memory/distill/tasks.ts

[src/memory/distill/tasks.ts](../../src/memory/distill/tasks.ts)

## src/memory/distill/types.ts

[src/memory/distill/types.ts](../../src/memory/distill/types.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ConsolidationConflictError.constructor`](../../src/memory/distill/types.ts#L61) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/host-storage.ts

[src/memory/host-storage.ts](../../src/memory/host-storage.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`HostStorage.constructor`](../../src/memory/host-storage.ts#L107) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.acquireSourceRead`](../../src/memory/host-storage.ts#L111) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.beginHostUse`](../../src/memory/host-storage.ts#L140) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.listPendingHostUses`](../../src/memory/host-storage.ts#L157) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.recoverHostUse`](../../src/memory/host-storage.ts#L162) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.getCompletedDeletion`](../../src/memory/host-storage.ts#L167) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.holdWorkspaceSession`](../../src/memory/host-storage.ts#L172) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.releaseWorkspaceHold`](../../src/memory/host-storage.ts#L177) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.listWorkspaceHolds`](../../src/memory/host-storage.ts#L185) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.close`](../../src/memory/host-storage.ts#L190) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostStorage.#ensureOpen`](../../src/memory/host-storage.ts#L198) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`openHostStorageV1`](../../src/memory/host-storage.ts#L204) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/index.ts

[src/memory/index.ts](../../src/memory/index.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`piDistill`](../../src/memory/index.ts#L13) | Function | pi | [Feature context](implementation/memory.md#domain-processing) |
| [`registerDistill`](../../src/memory/index.ts#L17) | Function | pi, database | [Feature context](implementation/memory.md#domain-processing) |
| [`extensionVersion`](../../src/memory/index.ts#L47) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/memory/host-reader.ts

[src/memory/memory/host-reader.ts](../../src/memory/memory/host-reader.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`HostMemoryError.constructor`](../../src/memory/memory/host-reader.ts#L57) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`fail`](../../src/memory/memory/host-reader.ts#L63) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`object`](../../src/memory/memory/host-reader.ts#L66) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`text`](../../src/memory/memory/host-reader.ts#L76) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`revision`](../../src/memory/memory/host-reader.ts#L87) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`optionalCursor`](../../src/memory/memory/host-reader.ts#L91) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostMemoryReader.constructor`](../../src/memory/memory/host-reader.ts#L102) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostMemoryReader.#execute`](../../src/memory/memory/host-reader.ts#L119) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostMemoryReader.#encode`](../../src/memory/memory/host-reader.ts#L128) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostMemoryReader.#decode`](../../src/memory/memory/host-reader.ts#L132) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostMemoryReader.list`](../../src/memory/memory/host-reader.ts#L149) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostMemoryReader.search`](../../src/memory/memory/host-reader.ts#L178) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostMemoryReader.read`](../../src/memory/memory/host-reader.ts#L231) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`HostMemoryReader.close`](../../src/memory/memory/host-reader.ts#L274) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`openMemoryReaderV1`](../../src/memory/memory/host-reader.ts#L280) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/memory/retrieval.ts

[src/memory/memory/retrieval.ts](../../src/memory/memory/retrieval.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`record`](../../src/memory/memory/retrieval.ts#L53) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`text`](../../src/memory/memory/retrieval.ts#L64) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`integer`](../../src/memory/memory/retrieval.ts#L70) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`fold`](../../src/memory/memory/retrieval.ts#L76) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`searchRequest`](../../src/memory/memory/retrieval.ts#L79) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`readRequest`](../../src/memory/memory/retrieval.ts#L104) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`envelope`](../../src/memory/memory/retrieval.ts#L113) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`size`](../../src/memory/memory/retrieval.ts#L121) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`boundary`](../../src/memory/memory/retrieval.ts#L124) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`matchPosition`](../../src/memory/memory/retrieval.ts#L128) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`preview`](../../src/memory/memory/retrieval.ts#L142) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.constructor`](../../src/memory/memory/retrieval.ts#L165) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.reset`](../../src/memory/memory/retrieval.ts#L170) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.close`](../../src/memory/memory/retrieval.ts#L178) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.search`](../../src/memory/memory/retrieval.ts#L184) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.read`](../../src/memory/memory/retrieval.ts#L197) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#enqueue`](../../src/memory/memory/retrieval.ts#L210) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#database`](../../src/memory/memory/retrieval.ts#L291) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#response`](../../src/memory/memory/retrieval.ts#L296) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#exhausted`](../../src/memory/memory/retrieval.ts#L313) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#fits`](../../src/memory/memory/retrieval.ts#L322) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#tooLarge`](../../src/memory/memory/retrieval.ts#L327) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#encode`](../../src/memory/memory/retrieval.ts#L332) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#decode`](../../src/memory/memory/retrieval.ts#L338) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#query`](../../src/memory/memory/retrieval.ts#L359) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#search`](../../src/memory/memory/retrieval.ts#L363) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryTools.#read`](../../src/memory/memory/retrieval.ts#L452) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/memory/types.ts

[src/memory/memory/types.ts](../../src/memory/memory/types.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MemoryConflictError.constructor`](../../src/memory/memory/types.ts#L47) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`MemoryNotFoundError.constructor`](../../src/memory/memory/types.ts#L57) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/pi/lifecycle.ts

[src/memory/pi/lifecycle.ts](../../src/memory/pi/lifecycle.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`registerLifecycle`](../../src/memory/pi/lifecycle.ts#L9) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/pi/tools.ts

[src/memory/pi/tools.ts](../../src/memory/pi/tools.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`registerMemoryTools`](../../src/memory/pi/tools.ts#L47) | Function | pi, memoryTools | [Feature context](implementation/memory.md#domain-processing) |
| [`registerMemoryTools.execute`](../../src/memory/pi/tools.ts#L57) | Method | _toolCallId, parameters, signal | [Feature context](implementation/memory.md#domain-processing) |
| [`registerMemoryTools.execute (2)`](../../src/memory/pi/tools.ts#L76) | Method | _toolCallId, parameters, signal | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/retention/coordinator.ts

[src/memory/retention/coordinator.ts](../../src/memory/retention/coordinator.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`CleanupCoordinator.constructor`](../../src/memory/retention/coordinator.ts#L57) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`CleanupCoordinator.wake`](../../src/memory/retention/coordinator.ts#L62) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`CleanupCoordinator.whenIdle`](../../src/memory/retention/coordinator.ts#L73) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`CleanupCoordinator.close`](../../src/memory/retention/coordinator.ts#L77) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`CleanupCoordinator.#run`](../../src/memory/retention/coordinator.ts#L97) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`CleanupCoordinator.#pass`](../../src/memory/retention/coordinator.ts#L152) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`CleanupCoordinator.#discoverHeaders`](../../src/memory/retention/coordinator.ts#L252) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`CleanupCoordinator.#processTask`](../../src/memory/retention/coordinator.ts#L297) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`CleanupCoordinator.#sourceScope`](../../src/memory/retention/coordinator.ts#L470) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`isContention`](../../src/memory/retention/coordinator.ts#L511) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`missing`](../../src/memory/retention/coordinator.ts#L526) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`fileVersionAt`](../../src/memory/retention/coordinator.ts#L535) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`syncParent`](../../src/memory/retention/coordinator.ts#L541) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/retention/types.ts

[src/memory/retention/types.ts](../../src/memory/retention/types.ts)

## src/memory/retention/usage.ts

[src/memory/retention/usage.ts](../../src/memory/retention/usage.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`createUsageProcessState`](../../src/memory/retention/usage.ts#L43) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isProcessState`](../../src/memory/retention/usage.ts#L54) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`sharedProcessState`](../../src/memory/retention/usage.ts#L73) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionUsageCoordinator.constructor`](../../src/memory/retention/usage.ts#L96) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionUsageCoordinator.withStore`](../../src/memory/retention/usage.ts#L101) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionUsageCoordinator.save`](../../src/memory/retention/usage.ts#L106) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionUsageCoordinator.register`](../../src/memory/retention/usage.ts#L111) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionUsageCoordinator.start`](../../src/memory/retention/usage.ts#L148) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionUsageCoordinator.observe`](../../src/memory/retention/usage.ts#L199) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionUsageCoordinator.shutdown`](../../src/memory/retention/usage.ts#L225) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/access.ts

[src/memory/sources/access.ts](../../src/memory/sources/access.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`withSourceAccess`](../../src/memory/sources/access.ts#L5) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/budget.ts

[src/memory/sources/budget.ts](../../src/memory/sources/budget.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`consumeAggregateBudget`](../../src/memory/sources/budget.ts#L8) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`consumeEntryBudget`](../../src/memory/sources/budget.ts#L23) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`consumeRawByteBudget`](../../src/memory/sources/budget.ts#L34) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`boundedJsonBytes`](../../src/memory/sources/budget.ts#L45) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`jsonStringBytes`](../../src/memory/sources/budget.ts#L132) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/content.ts

[src/memory/sources/content.ts](../../src/memory/sources/content.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`sourceContentForEntry`](../../src/memory/sources/content.ts#L4) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`contentTextSegments`](../../src/memory/sources/content.ts#L26) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/format.ts

[src/memory/sources/format.ts](../../src/memory/sources/format.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`invalidSource`](../../src/memory/sources/format.ts#L8) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateContextEdits`](../../src/memory/sources/format.ts#L12) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isEditableEntry`](../../src/memory/sources/format.ts#L36) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isContent`](../../src/memory/sources/format.ts#L47) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isContextEditableContent`](../../src/memory/sources/format.ts#L59) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateSessionHeader`](../../src/memory/sources/format.ts#L72) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateEntryShape`](../../src/memory/sources/format.ts#L94) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateSessionEntries`](../../src/memory/sources/format.ts#L176) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateBranch`](../../src/memory/sources/format.ts#L210) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`branchForLeaf`](../../src/memory/sources/format.ts#L247) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validNonEmptyString`](../../src/memory/sources/format.ts#L267) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isKnownMessageRole`](../../src/memory/sources/format.ts#L271) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validStoredMessage`](../../src/memory/sources/format.ts#L284) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validTimestamp`](../../src/memory/sources/format.ts#L340) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isSystemContent`](../../src/memory/sources/format.ts#L344) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isSystemSections`](../../src/memory/sources/format.ts#L349) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isUserContent`](../../src/memory/sources/format.ts#L356) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isAssistantContent`](../../src/memory/sources/format.ts#L360) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isImageTextContentArray`](../../src/memory/sources/format.ts#L370) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isTextContentBlock`](../../src/memory/sources/format.ts#L377) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isThinkingContentBlock`](../../src/memory/sources/format.ts#L381) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isImageContentBlock`](../../src/memory/sources/format.ts#L385) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isToolCallBlock`](../../src/memory/sources/format.ts#L394) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isRecordArray`](../../src/memory/sources/format.ts#L404) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isRecord`](../../src/memory/sources/format.ts#L408) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/header.ts

[src/memory/sources/header.ts](../../src/memory/sources/header.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`readSessionHeader`](../../src/memory/sources/header.ts#L26) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`versionOf`](../../src/memory/sources/header.ts#L110) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isRecord`](../../src/memory/sources/header.ts#L120) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validNonEmptyString`](../../src/memory/sources/header.ts#L124) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validTimestamp`](../../src/memory/sources/header.ts#L133) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/identity.ts

[src/memory/sources/identity.ts](../../src/memory/sources/identity.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`sourceKey`](../../src/memory/sources/identity.ts#L6) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`originFor`](../../src/memory/sources/identity.ts#L26) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`lineageFingerprints`](../../src/memory/sources/identity.ts#L32) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`sourceEntryIdentity`](../../src/memory/sources/identity.ts#L55) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`hash`](../../src/memory/sources/identity.ts#L96) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`stableJson`](../../src/memory/sources/identity.ts#L100) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/projection.ts

[src/memory/sources/projection.ts](../../src/memory/sources/projection.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`getProjection`](../../src/memory/sources/projection.ts#L5) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`projectionContentByEntry`](../../src/memory/sources/projection.ts#L9) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`applyContextEdits`](../../src/memory/sources/projection.ts#L20) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/reader.ts

[src/memory/sources/reader.ts](../../src/memory/sources/reader.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`readBoundedUtf8`](../../src/memory/sources/reader.ts#L25) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`readBoundedUtf8Sync`](../../src/memory/sources/reader.ts#L54) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSessionText`](../../src/memory/sources/reader.ts#L80) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`syncAncestry`](../../src/memory/sources/reader.ts#L130) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`loadSessionGraph`](../../src/memory/sources/reader.ts#L172) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`loadSessionGraphSync`](../../src/memory/sources/reader.ts#L227) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`entryMaps`](../../src/memory/sources/reader.ts#L282) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/snapshot.ts

[src/memory/sources/snapshot.ts](../../src/memory/sources/snapshot.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`snapshotSession`](../../src/memory/sources/snapshot.ts#L23) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`loadSnapshot`](../../src/memory/sources/snapshot.ts#L86) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`findCompactionRecord`](../../src/memory/sources/snapshot.ts#L99) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`snapshotFromGraph`](../../src/memory/sources/snapshot.ts#L130) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isValidSourceSnapshot`](../../src/memory/sources/snapshot.ts#L189) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`pendingSnapshot`](../../src/memory/sources/snapshot.ts#L217) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/sources/types.ts

[src/memory/sources/types.ts](../../src/memory/sources/types.ts)

## src/memory/storage/columns.ts

[src/memory/storage/columns.ts](../../src/memory/storage/columns.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`textColumn`](../../src/memory/storage/columns.ts#L3) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/commits.ts

[src/memory/storage/commits.ts](../../src/memory/storage/commits.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ConsolidationCommits.constructor`](../../src/memory/storage/commits.ts#L67) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCommits.memoryOrigin`](../../src/memory/storage/commits.ts#L72) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCommits.processedSources`](../../src/memory/storage/commits.ts#L202) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCommits.readConsolidationStatus`](../../src/memory/storage/commits.ts#L220) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCommits.commitConsolidation`](../../src/memory/storage/commits.ts#L271) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`ConsolidationCommits.persistMemoryEvidence`](../../src/memory/storage/commits.ts#L471) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/connection.ts

[src/memory/storage/connection.ts](../../src/memory/storage/connection.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`StorageConnection.constructor`](../../src/memory/storage/connection.ts#L8) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`StorageConnection.close`](../../src/memory/storage/connection.ts#L23) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`StorageConnection.decodeRow`](../../src/memory/storage/connection.ts#L27) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`StorageConnection.transaction`](../../src/memory/storage/connection.ts#L34) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`StorageConnection.ensureOpen`](../../src/memory/storage/connection.ts#L56) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/coverage.ts

[src/memory/storage/coverage.ts](../../src/memory/storage/coverage.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`invalid`](../../src/memory/storage/coverage.ts#L101) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`integer`](../../src/memory/storage/coverage.ts#L104) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`decode`](../../src/memory/storage/coverage.ts#L107) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`state`](../../src/memory/storage/coverage.ts#L115) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceCoverage.constructor`](../../src/memory/storage/coverage.ts#L153) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceCoverage.current`](../../src/memory/storage/coverage.ts#L160) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceCoverage.advance`](../../src/memory/storage/coverage.ts#L166) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`derivedSourceBoundaries`](../../src/memory/storage/coverage.ts#L299) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`collectDerivedSources`](../../src/memory/storage/coverage.ts#L308) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/distill.ts

[src/memory/storage/distill.ts](../../src/memory/storage/distill.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`DistillQueue.constructor`](../../src/memory/storage/distill.ts#L60) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.enqueueDistillTrigger`](../../src/memory/storage/distill.ts#L65) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.enqueueDistillTriggerInTransaction`](../../src/memory/storage/distill.ts#L70) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.confirmCompactionTrigger`](../../src/memory/storage/distill.ts#L104) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.cancelCompactionTrigger`](../../src/memory/storage/distill.ts#L139) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.listDistillTriggers`](../../src/memory/storage/distill.ts#L157) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.readDistillTrigger`](../../src/memory/storage/distill.ts#L183) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.readDistillFailure`](../../src/memory/storage/distill.ts#L193) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.canAttemptDistill`](../../src/memory/storage/distill.ts#L201) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.schedule`](../../src/memory/storage/distill.ts#L234) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.listScheduledDistill`](../../src/memory/storage/distill.ts#L239) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.readyDistillWork`](../../src/memory/storage/distill.ts#L247) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.distillWakeDelay`](../../src/memory/storage/distill.ts#L253) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.claimScheduledDistill`](../../src/memory/storage/distill.ts#L259) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.schedulePosition`](../../src/memory/storage/distill.ts#L312) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.deferScheduled`](../../src/memory/storage/distill.ts#L318) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.settleScheduledDistill`](../../src/memory/storage/distill.ts#L336) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.claimDistillTrigger`](../../src/memory/storage/distill.ts#L354) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.claimTriggerInTransaction`](../../src/memory/storage/distill.ts#L360) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.readSourcePreparation`](../../src/memory/storage/distill.ts#L427) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.pendingTriggerJob`](../../src/memory/storage/distill.ts#L440) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.pendingJobForSource`](../../src/memory/storage/distill.ts#L456) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.prepareDistillPage`](../../src/memory/storage/distill.ts#L467) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.prepareDistillTrigger`](../../src/memory/storage/distill.ts#L575) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.claimDistillJob`](../../src/memory/storage/distill.ts#L671) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.renewDistillClaim`](../../src/memory/storage/distill.ts#L692) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.releaseDistillClaim`](../../src/memory/storage/distill.ts#L726) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.enqueueConsolidation`](../../src/memory/storage/distill.ts#L823) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.listConsolidationJobs`](../../src/memory/storage/distill.ts#L829) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.listPendingConsolidationJobs`](../../src/memory/storage/distill.ts#L839) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.claimConsolidation`](../../src/memory/storage/distill.ts#L868) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.releaseConsolidation`](../../src/memory/storage/distill.ts#L879) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.parseTriggerRow`](../../src/memory/storage/distill.ts#L904) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.lookupDistillFailure`](../../src/memory/storage/distill.ts#L911) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.parseDistillFailureRow`](../../src/memory/storage/distill.ts#L924) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.taskSweepThroughCursor`](../../src/memory/storage/distill.ts#L951) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.distillTaskCanAttempt`](../../src/memory/storage/distill.ts#L965) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.persistDistillFailure`](../../src/memory/storage/distill.ts#L977) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.clearDistillFailure`](../../src/memory/storage/distill.ts#L1001) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.distillTriggerItem`](../../src/memory/storage/distill.ts#L1007) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.triggerJobIds`](../../src/memory/storage/distill.ts#L1018) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.jobTriggerIds`](../../src/memory/storage/distill.ts#L1057) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.readDistillLease`](../../src/memory/storage/distill.ts#L1080) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.acquireDistillSlot`](../../src/memory/storage/distill.ts#L1137) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.assertCurrentDistillLease`](../../src/memory/storage/distill.ts#L1193) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.clearDistillLease`](../../src/memory/storage/distill.ts#L1213) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.claimConsolidationJob`](../../src/memory/storage/distill.ts#L1241) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.enqueueConsolidationInTransaction`](../../src/memory/storage/distill.ts#L1287) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.assertExistingJobPayload`](../../src/memory/storage/distill.ts#L1315) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.completeReadyTriggers`](../../src/memory/storage/distill.ts#L1327) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillQueue.finishConsolidationJob`](../../src/memory/storage/distill.ts#L1361) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/evidence-validation.ts

[src/memory/storage/evidence-validation.ts](../../src/memory/storage/evidence-validation.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`parseConsolidationJob`](../../src/memory/storage/evidence-validation.ts#L21) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseConsolidationCommit`](../../src/memory/storage/evidence-validation.ts#L74) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsePersistedJobRow`](../../src/memory/storage/evidence-validation.ts#L159) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseMemoryOriginRow`](../../src/memory/storage/evidence-validation.ts#L203) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseMemoryOriginRowV6`](../../src/memory/storage/evidence-validation.ts#L215) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseProgressRow`](../../src/memory/storage/evidence-validation.ts#L227) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseProgressRowV6`](../../src/memory/storage/evidence-validation.ts#L237) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseEvidenceRow`](../../src/memory/storage/evidence-validation.ts#L253) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/host-use-validation.ts

[src/memory/storage/host-use-validation.ts](../../src/memory/storage/host-use-validation.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`parseHostSourceRef`](../../src/memory/storage/host-use-validation.ts#L16) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseHostUseSourceRef`](../../src/memory/storage/host-use-validation.ts#L48) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseHostChildIdentity`](../../src/memory/storage/host-use-validation.ts#L69) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseHostUseRecovery`](../../src/memory/storage/host-use-validation.ts#L79) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseStoredHostUse`](../../src/memory/storage/host-use-validation.ts#L95) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseStoredHostWorkspaceHold`](../../src/memory/storage/host-use-validation.ts#L154) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseReleaseWorkspaceHoldOptions`](../../src/memory/storage/host-use-validation.ts#L177) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/limits.ts

[src/memory/storage/limits.ts](../../src/memory/storage/limits.ts)

## src/memory/storage/maintenance.ts

[src/memory/storage/maintenance.ts](../../src/memory/storage/maintenance.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`MetadataMaintenance.constructor`](../../src/memory/storage/maintenance.ts#L36) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.backfillSources`](../../src/memory/storage/maintenance.ts#L44) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.collectMetadata`](../../src/memory/storage/maintenance.ts#L51) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.collectOperationalMetadata`](../../src/memory/storage/maintenance.ts#L119) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.metadataGcRows`](../../src/memory/storage/maintenance.ts#L186) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.collectMetadataRow`](../../src/memory/storage/maintenance.ts#L207) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.metadataPayload`](../../src/memory/storage/maintenance.ts#L349) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.metadataSourceEligible`](../../src/memory/storage/maintenance.ts#L354) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.hasLiveSourceReferences`](../../src/memory/storage/maintenance.ts#L379) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.hasOperationalSourceMetadata`](../../src/memory/storage/maintenance.ts#L400) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`MetadataMaintenance.backfillInTransaction`](../../src/memory/storage/maintenance.ts#L430) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/memories.ts

[src/memory/storage/memories.ts](../../src/memory/storage/memories.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`Memories.constructor`](../../src/memory/storage/memories.ts#L26) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.selectStatement`](../../src/memory/storage/memories.ts#L30) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.insertStatement`](../../src/memory/storage/memories.ts#L37) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.updateStatement`](../../src/memory/storage/memories.ts#L45) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.deleteStatement`](../../src/memory/storage/memories.ts#L52) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.upsertOriginStatement`](../../src/memory/storage/memories.ts#L57) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.deleteOriginStatement`](../../src/memory/storage/memories.ts#L65) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.save`](../../src/memory/storage/memories.ts#L71) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.update`](../../src/memory/storage/memories.ts#L84) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.forget`](../../src/memory/storage/memories.ts#L118) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.get`](../../src/memory/storage/memories.ts#L135) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.listRecent`](../../src/memory/storage/memories.ts#L142) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`Memories.searchBatch`](../../src/memory/storage/memories.ts#L156) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/memory-validation.ts

[src/memory/storage/memory-validation.ts](../../src/memory/storage/memory-validation.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`parseInput`](../../src/memory/storage/memory-validation.ts#L17) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseMemory`](../../src/memory/storage/memory-validation.ts#L25) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseUpdate`](../../src/memory/storage/memory-validation.ts#L39) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseForget`](../../src/memory/storage/memory-validation.ts#L53) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateSearchTerm`](../../src/memory/storage/memory-validation.ts#L60) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSearchRequest`](../../src/memory/storage/memory-validation.ts#L72) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/path.ts

[src/memory/storage/path.ts](../../src/memory/storage/path.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`inside`](../../src/memory/storage/path.ts#L8) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`canonicalPath`](../../src/memory/storage/path.ts#L18) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`hasMarker`](../../src/memory/storage/path.ts#L52) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`hasProtectedAncestor`](../../src/memory/storage/path.ts#L63) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`resolveDatabasePath`](../../src/memory/storage/path.ts#L74) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`openMemoryStore`](../../src/memory/storage/path.ts#L91) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`resolveMemoryDatabasePath`](../../src/memory/storage/path.ts#L101) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`resolveDiagnosticsDatabasePath`](../../src/memory/storage/path.ts#L105) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/records.ts

[src/memory/storage/records.ts](../../src/memory/storage/records.ts)

## src/memory/storage/retention.ts

[src/memory/storage/retention.ts](../../src/memory/storage/retention.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`RetentionTasks.constructor`](../../src/memory/storage/retention.ts#L73) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.enqueueCleanTask`](../../src/memory/storage/retention.ts#L78) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.maintenanceBoundary`](../../src/memory/storage/retention.ts#L84) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.listCleanTasks`](../../src/memory/storage/retention.ts#L96) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.claimCleanTask`](../../src/memory/storage/retention.ts#L139) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.releaseCleanTask`](../../src/memory/storage/retention.ts#L164) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.recordCleanAssessment`](../../src/memory/storage/retention.ts#L179) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.reconcileLegacyCleanTasks`](../../src/memory/storage/retention.ts#L217) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.hasUncapturedObservation`](../../src/memory/storage/retention.ts#L282) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.hasSessionSourceWork`](../../src/memory/storage/retention.ts#L294) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.acquireSourceAccess`](../../src/memory/storage/retention.ts#L309) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.hasLiveSourceAccess`](../../src/memory/storage/retention.ts#L343) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.releaseSourceAccess`](../../src/memory/storage/retention.ts#L357) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.beginHostUse`](../../src/memory/storage/retention.ts#L367) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.attachHostUseChild`](../../src/memory/storage/retention.ts#L426) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.releaseHostUseAfterClose`](../../src/memory/storage/retention.ts#L444) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.holdHostWorkspaceSession`](../../src/memory/storage/retention.ts#L458) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.releaseHostWorkspaceHold`](../../src/memory/storage/retention.ts#L544) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.listHostWorkspaceHolds`](../../src/memory/storage/retention.ts#L602) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.hasHostWorkspaceHold`](../../src/memory/storage/retention.ts#L615) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.listPendingHostUses`](../../src/memory/storage/retention.ts#L635) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.hostSourceGeneration`](../../src/memory/storage/retention.ts#L646) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.recoverHostUse`](../../src/memory/storage/retention.ts#L662) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.parseSourceAccessRow`](../../src/memory/storage/retention.ts#L685) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.hasDeleteAccess`](../../src/memory/storage/retention.ts#L702) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.sourceAccess`](../../src/memory/storage/retention.ts#L717) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.scopeFilter`](../../src/memory/storage/retention.ts#L745) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.sourceRetentionState`](../../src/memory/storage/retention.ts#L779) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.retentionVersion`](../../src/memory/storage/retention.ts#L816) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.reconcileExitedSessionOwners`](../../src/memory/storage/retention.ts#L837) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.getDeletion`](../../src/memory/storage/retention.ts#L857) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.getCompletedDeletionFor`](../../src/memory/storage/retention.ts#L880) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.parseDeletionRow`](../../src/memory/storage/retention.ts#L908) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.deletionTask`](../../src/memory/storage/retention.ts#L939) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.prepareDeletion`](../../src/memory/storage/retention.ts#L962) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.finishDeletion`](../../src/memory/storage/retention.ts#L998) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.enqueueCleanTaskInTransaction`](../../src/memory/storage/retention.ts#L1032) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`RetentionTasks.cleanTaskItem`](../../src/memory/storage/retention.ts#L1074) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/schedule.ts

[src/memory/storage/schedule.ts](../../src/memory/storage/schedule.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`integer`](../../src/memory/storage/schedule.ts#L32) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`decode`](../../src/memory/storage/schedule.ts#L35) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`text`](../../src/memory/storage/schedule.ts#L39) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.constructor`](../../src/memory/storage/schedule.ts#L49) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.position`](../../src/memory/storage/schedule.ts#L52) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.front`](../../src/memory/storage/schedule.ts#L60) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.enqueue`](../../src/memory/storage/schedule.ts#L81) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.turn`](../../src/memory/storage/schedule.ts#L85) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.defer`](../../src/memory/storage/schedule.ts#L101) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.page`](../../src/memory/storage/schedule.ts#L109) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.hasReady`](../../src/memory/storage/schedule.ts#L163) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.delay`](../../src/memory/storage/schedule.ts#L173) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`DistillSchedule.backfill`](../../src/memory/storage/schedule.ts#L182) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/schema-definitions.ts

[src/memory/storage/schema-definitions.ts](../../src/memory/storage/schema-definitions.ts)

## src/memory/storage/schema.ts

[src/memory/storage/schema.ts](../../src/memory/storage/schema.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SchemaManager.constructor`](../../src/memory/storage/schema.ts#L105) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.initializeSchema`](../../src/memory/storage/schema.ts#L110) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.migrateV14ToV15`](../../src/memory/storage/schema.ts#L248) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.migrateV15ToV16`](../../src/memory/storage/schema.ts#L263) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.migrateV13ToV14`](../../src/memory/storage/schema.ts#L290) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.migrateV6ToV7`](../../src/memory/storage/schema.ts#L314) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.migrateV7ToV8`](../../src/memory/storage/schema.ts#L444) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.migrateV3ToV4`](../../src/memory/storage/schema.ts#L454) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.createAuxiliaryTables`](../../src/memory/storage/schema.ts#L472) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.createTaskTables`](../../src/memory/storage/schema.ts#L480) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.validateLatestSchema`](../../src/memory/storage/schema.ts#L493) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.validateSchema`](../../src/memory/storage/schema.ts#L497) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.validateTable`](../../src/memory/storage/schema.ts#L766) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.validateMemoryRows`](../../src/memory/storage/schema.ts#L805) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SchemaManager.validateAllRows`](../../src/memory/storage/schema.ts#L812) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/session-validation.ts

[src/memory/storage/session-validation.ts](../../src/memory/storage/session-validation.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`processHasExited`](../../src/memory/storage/session-validation.ts#L5) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSessionObservation`](../../src/memory/storage/session-validation.ts#L14) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSessionUsage`](../../src/memory/storage/session-validation.ts#L32) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseStoredSessionObservation`](../../src/memory/storage/session-validation.ts#L55) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseStoredSessionUsage`](../../src/memory/storage/session-validation.ts#L82) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`sameSessionUsageIdentity`](../../src/memory/storage/session-validation.ts#L99) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/sessions.ts

[src/memory/storage/sessions.ts](../../src/memory/storage/sessions.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SessionRecords.constructor`](../../src/memory/storage/sessions.ts#L34) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.observeSession`](../../src/memory/storage/sessions.ts#L39) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.saveSessionUsage`](../../src/memory/storage/sessions.ts#L65) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.acknowledgeObservation`](../../src/memory/storage/sessions.ts#L144) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.acknowledgeObservationInTransaction`](../../src/memory/storage/sessions.ts#L149) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.observedSessions`](../../src/memory/storage/sessions.ts#L164) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.listObservedSessions`](../../src/memory/storage/sessions.ts#L176) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.listUnobservedSessionUsages`](../../src/memory/storage/sessions.ts#L206) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.listSessionUsages`](../../src/memory/storage/sessions.ts#L231) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.listKnownSessionFiles`](../../src/memory/storage/sessions.ts#L240) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.registerSource`](../../src/memory/storage/sessions.ts#L269) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.assertSourceEnqueueAllowed`](../../src/memory/storage/sessions.ts#L273) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SessionRecords.reserveSessionSource`](../../src/memory/storage/sessions.ts#L286) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/source-index.ts

[src/memory/storage/source-index.ts](../../src/memory/storage/source-index.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`invalid`](../../src/memory/storage/source-index.ts#L54) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`conflict`](../../src/memory/storage/source-index.ts#L57) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`object`](../../src/memory/storage/source-index.ts#L63) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`integer`](../../src/memory/storage/source-index.ts#L66) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`string`](../../src/memory/storage/source-index.ts#L69) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsed`](../../src/memory/storage/source-index.ts#L72) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseIndexState`](../../src/memory/storage/source-index.ts#L80) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`entryMetadata`](../../src/memory/storage/source-index.ts#L133) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`digest`](../../src/memory/storage/source-index.ts#L169) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceIndex.constructor`](../../src/memory/storage/source-index.ts#L176) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceIndex.current`](../../src/memory/storage/source-index.ts#L179) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceIndex.begin`](../../src/memory/storage/source-index.ts#L188) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceIndex.entry`](../../src/memory/storage/source-index.ts#L208) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceIndex.entries`](../../src/memory/storage/source-index.ts#L217) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceIndex.commitPage`](../../src/memory/storage/source-index.ts#L227) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`indexedFileVersion`](../../src/memory/storage/source-index.ts#L273) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`scanSourcePage`](../../src/memory/storage/source-index.ts#L282) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`readIndexedEntry`](../../src/memory/storage/source-index.ts#L398) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/source-registry.ts

[src/memory/storage/source-registry.ts](../../src/memory/storage/source-registry.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`textColumn`](../../src/memory/storage/source-registry.ts#L149) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`initializeSourceRegistry`](../../src/memory/storage/source-registry.ts#L170) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.constructor`](../../src/memory/storage/source-registry.ts#L197) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.register`](../../src/memory/storage/source-registry.ts#L217) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.recordHeader`](../../src/memory/storage/source-registry.ts#L249) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.markUnknown`](../../src/memory/storage/source-registry.ts#L314) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.setReserved`](../../src/memory/storage/source-registry.ts#L323) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.get`](../../src/memory/storage/source-registry.ts#L345) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.highWater`](../../src/memory/storage/source-registry.ts#L367) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.listPage`](../../src/memory/storage/source-registry.ts#L374) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.reverseDependencies`](../../src/memory/storage/source-registry.ts#L389) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.hasDependents`](../../src/memory/storage/source-registry.ts#L442) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.isTopologyComplete`](../../src/memory/storage/source-registry.ts#L484) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.topologyVersion`](../../src/memory/storage/source-registry.ts#L504) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.setBackfillComplete`](../../src/memory/storage/source-registry.ts#L516) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.readCursor`](../../src/memory/storage/source-registry.ts#L534) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.writeCursor`](../../src/memory/storage/source-registry.ts#L544) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.markDeleted`](../../src/memory/storage/source-registry.ts#L556) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.#find`](../../src/memory/storage/source-registry.ts#L569) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.#getByRowId`](../../src/memory/storage/source-registry.ts#L588) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.#getByGeneration`](../../src/memory/storage/source-registry.ts#L597) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.#readSource`](../../src/memory/storage/source-registry.ts#L605) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.#decodeRow`](../../src/memory/storage/source-registry.ts#L609) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.#markUnknownRow`](../../src/memory/storage/source-registry.ts#L616) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.#bumpTopologyVersion`](../../src/memory/storage/source-registry.ts#L627) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceRegistry.#atomic`](../../src/memory/storage/source-registry.ts#L638) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseRegistration`](../../src/memory/storage/source-registry.ts#L656) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseHeaderRecord`](../../src/memory/storage/source-registry.ts#L666) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseParentSession`](../../src/memory/storage/source-registry.ts#L678) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseUnknownRecord`](../../src/memory/storage/source-registry.ts#L684) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsePageOptions`](../../src/memory/storage/source-registry.ts#L693) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSource`](../../src/memory/storage/source-registry.ts#L719) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseState`](../../src/memory/storage/source-registry.ts#L763) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseCursorName`](../../src/memory/storage/source-registry.ts#L776) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isCursorName`](../../src/memory/storage/source-registry.ts#L783) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSessionFile`](../../src/memory/storage/source-registry.ts#L787) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseAbsolutePath`](../../src/memory/storage/source-registry.ts#L793) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateSessionId`](../../src/memory/storage/source-registry.ts#L800) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseFileVersion`](../../src/memory/storage/source-registry.ts#L806) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`physicalIdentity`](../../src/memory/storage/source-registry.ts#L816) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsePhysicalIdentity`](../../src/memory/storage/source-registry.ts#L822) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseNullableText`](../../src/memory/storage/source-registry.ts#L828) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseText`](../../src/memory/storage/source-registry.ts#L834) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsePathText`](../../src/memory/storage/source-registry.ts#L841) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`assertExactKeys`](../../src/memory/storage/source-registry.ts#L847) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`isRecord`](../../src/memory/storage/source-registry.ts#L854) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseBoolean`](../../src/memory/storage/source-registry.ts#L858) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsePositiveInteger`](../../src/memory/storage/source-registry.ts#L864) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseNonnegativeInteger`](../../src/memory/storage/source-registry.ts#L870) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateNonnegativeInteger`](../../src/memory/storage/source-registry.ts#L876) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSafeInteger`](../../src/memory/storage/source-registry.ts#L880) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/source-view.ts

[src/memory/storage/source-view.ts](../../src/memory/storage/source-view.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SourceWorkPending.constructor`](../../src/memory/storage/source-view.ts#L51) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`fail`](../../src/memory/storage/source-view.ts#L78) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`hash`](../../src/memory/storage/source-view.ts#L81) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`record`](../../src/memory/storage/source-view.ts#L84) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`number`](../../src/memory/storage/source-view.ts#L87) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`text`](../../src/memory/storage/source-view.ts#L90) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`json`](../../src/memory/storage/source-view.ts#L93) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`stringJson`](../../src/memory/storage/source-view.ts#L101) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`assertState`](../../src/memory/storage/source-view.ts#L106) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`viewEntry`](../../src/memory/storage/source-view.ts#L129) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`iso`](../../src/memory/storage/source-view.ts#L146) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.constructor`](../../src/memory/storage/source-view.ts#L155) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.state`](../../src/memory/storage/source-view.ts#L159) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.entry`](../../src/memory/storage/source-view.ts#L165) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.byId`](../../src/memory/storage/source-view.ts#L172) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.unchanged`](../../src/memory/storage/source-view.ts#L179) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.advance`](../../src/memory/storage/source-view.ts#L184) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.inContext`](../../src/memory/storage/source-view.ts#L404) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.edit`](../../src/memory/storage/source-view.ts#L411) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`SourceViews.materialize`](../../src/memory/storage/source-view.ts#L428) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.constructor`](../../src/memory/storage/source-view.ts#L474) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.state`](../../src/memory/storage/source-view.ts#L478) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.source`](../../src/memory/storage/source-view.ts#L483) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.lineageSessionIds`](../../src/memory/storage/source-view.ts#L488) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.unchanged`](../../src/memory/storage/source-view.ts#L501) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.position`](../../src/memory/storage/source-view.ts#L504) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.page`](../../src/memory/storage/source-view.ts#L512) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.readKeys`](../../src/memory/storage/source-view.ts#L556) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.boundary`](../../src/memory/storage/source-view.ts#L567) | Method | | [Feature context](implementation/memory.md#domain-processing) |
| [`PagedSourceView.isSibling`](../../src/memory/storage/source-view.ts#L597) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/store.ts

[src/memory/storage/store.ts](../../src/memory/storage/store.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SQLiteMemoryStore.sources`](../../src/memory/storage/store.ts#L31) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.sourceIndex`](../../src/memory/storage/store.ts#L36) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.sourceViews`](../../src/memory/storage/store.ts#L41) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.sourceCoverage`](../../src/memory/storage/store.ts#L45) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor`](../../src/memory/storage/store.ts#L124) | Constructor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.retention`](../../src/memory/storage/store.ts#L131) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.distill`](../../src/memory/storage/store.ts#L134) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.memories`](../../src/memory/storage/store.ts#L137) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sessions`](../../src/memory/storage/store.ts#L140) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sources`](../../src/memory/storage/store.ts#L143) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sessions (2)`](../../src/memory/storage/store.ts#L148) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.retention (2)`](../../src/memory/storage/store.ts#L151) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sources (2)`](../../src/memory/storage/store.ts#L156) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.distill (2)`](../../src/memory/storage/store.ts#L159) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.retention (3)`](../../src/memory/storage/store.ts#L162) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.distill (3)`](../../src/memory/storage/store.ts#L167) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sources (3)`](../../src/memory/storage/store.ts#L170) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sessions (3)`](../../src/memory/storage/store.ts#L173) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sourceViews`](../../src/memory/storage/store.ts#L178) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sourceIndex`](../../src/memory/storage/store.ts#L181) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.retention (4)`](../../src/memory/storage/store.ts#L184) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sources (4)`](../../src/memory/storage/store.ts#L187) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.distill (4)`](../../src/memory/storage/store.ts#L190) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.retention (5)`](../../src/memory/storage/store.ts#L195) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.maintenance`](../../src/memory/storage/store.ts#L198) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.commits`](../../src/memory/storage/store.ts#L201) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.sources (5)`](../../src/memory/storage/store.ts#L204) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.constructor.distill (5)`](../../src/memory/storage/store.ts#L207) | GetAccessor | | [Feature context](implementation/memory.md#domain-processing) |
| [`SQLiteMemoryStore.close`](../../src/memory/storage/store.ts#L292) | Method | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/task-validation.ts

[src/memory/storage/task-validation.ts](../../src/memory/storage/task-validation.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`parseDistillTriggerInput`](../../src/memory/storage/task-validation.ts#L27) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsePersistedDistillTrigger`](../../src/memory/storage/task-validation.ts#L47) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseCleanTaskInput`](../../src/memory/storage/task-validation.ts#L104) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`cleanTaskId`](../../src/memory/storage/task-validation.ts#L124) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsePersistedCleanTask`](../../src/memory/storage/task-validation.ts#L128) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseTaskPageOptions`](../../src/memory/storage/task-validation.ts#L188) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseTaskSweepPageOptions`](../../src/memory/storage/task-validation.ts#L236) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseDistillClaimInput`](../../src/memory/storage/task-validation.ts#L270) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseDistillTriggerClaimInput`](../../src/memory/storage/task-validation.ts#L299) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseRetryRequest`](../../src/memory/storage/task-validation.ts#L334) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseReleaseDistillClaimInput`](../../src/memory/storage/task-validation.ts#L342) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parsePrepareDistillTriggerInput`](../../src/memory/storage/task-validation.ts#L364) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/memory/storage/validation.ts

[src/memory/storage/validation.ts](../../src/memory/storage/validation.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`isRecord`](../../src/memory/storage/validation.ts#L3) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`fields`](../../src/memory/storage/validation.ts#L7) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateText`](../../src/memory/storage/validation.ts#L18) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateTimestamp`](../../src/memory/storage/validation.ts#L28) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateRevision`](../../src/memory/storage/validation.ts#L38) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateAbsolutePath`](../../src/memory/storage/validation.ts#L44) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseNullableText`](../../src/memory/storage/validation.ts#L51) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseSourceKeys`](../../src/memory/storage/validation.ts#L57) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateNow`](../../src/memory/storage/validation.ts#L77) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseRetryCategory`](../../src/memory/storage/validation.ts#L83) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`parseRetryFields`](../../src/memory/storage/validation.ts#L91) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateTaskCursor`](../../src/memory/storage/validation.ts#L108) | Function | | [Feature context](implementation/memory.md#domain-processing) |
| [`validateLeaseDuration`](../../src/memory/storage/validation.ts#L116) | Function | | [Feature context](implementation/memory.md#domain-processing) |

## src/reading/index.ts

[src/reading/index.ts](../../src/reading/index.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`registerReading`](../../src/reading/index.ts#L7) | Function | pi, root, options | [Feature context](implementation/library.md#domain-processing) |

## src/reading/library/index.ts

[src/reading/library/index.ts](../../src/reading/library/index.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`openContentLibrary`](../../src/reading/library/index.ts#L10) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/library/store.ts

[src/reading/library/store.ts](../../src/reading/library/store.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SQLiteContentLibrary.constructor`](../../src/reading/library/store.ts#L45) | Constructor | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.save`](../../src/reading/library/store.ts#L48) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.prepare`](../../src/reading/library/store.ts#L52) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.prepared`](../../src/reading/library/store.ts#L56) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.latest`](../../src/reading/library/store.ts#L60) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.search`](../../src/reading/library/store.ts#L63) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.read`](../../src/reading/library/store.ts#L67) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.remove`](../../src/reading/library/store.ts#L71) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.readChosenReading`](../../src/reading/library/store.ts#L75) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.readDigest`](../../src/reading/library/store.ts#L82) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.saveDigest`](../../src/reading/library/store.ts#L86) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.readReadingSignals`](../../src/reading/library/store.ts#L90) | Method | request, signal | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.recordReadingDecision`](../../src/reading/library/store.ts#L97) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.recordReadingResponse`](../../src/reading/library/store.ts#L101) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.close`](../../src/reading/library/store.ts#L108) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`SQLiteContentLibrary.run`](../../src/reading/library/store.ts#L112) | Method | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/library/types.ts

[src/reading/library/types.ts](../../src/reading/library/types.ts)

## src/reading/pi/tool-results.ts

[src/reading/pi/tool-results.ts](../../src/reading/pi/tool-results.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`cleanDisplayText`](../../src/reading/pi/tool-results.ts#L35) | Function | text | [Feature context](implementation/library.md#domain-processing) |
| [`receipt`](../../src/reading/pi/tool-results.ts#L45) | Function | source, count, message, extra | [Feature context](implementation/library.md#domain-processing) |

## src/reading/pi/interpreter.ts

[src/reading/pi/interpreter.ts](../../src/reading/pi/interpreter.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`response`](../../src/reading/pi/interpreter.ts#L19) | Function | status, message, result | [Feature context](implementation/library.md#domain-processing) |
| [`allowedModel`](../../src/reading/pi/interpreter.ts#L28) | Function | model | [Feature context](implementation/library.md#domain-processing) |
| [`modelIdentity`](../../src/reading/pi/interpreter.ts#L39) | Function | model | [Feature context](implementation/library.md#domain-processing) |
| [`chatIdentity`](../../src/reading/pi/interpreter.ts#L43) | Function | model | [Feature context](implementation/library.md#domain-processing) |
| [`alreadyShared`](../../src/reading/pi/interpreter.ts#L47) | Function | ctx, key | [Feature context](implementation/library.md#domain-processing) |
| [`approvedChat`](../../src/reading/pi/interpreter.ts#L56) | Function | { sessionManager } | [Feature context](implementation/library.md#domain-processing) |
| [`wouldReplayDigest`](../../src/reading/pi/interpreter.ts#L68) | Function | ctx | [Feature context](implementation/library.md#domain-processing) |
| [`notifyBlocked`](../../src/reading/pi/interpreter.ts#L73) | Function | ctx | [Feature context](implementation/library.md#domain-processing) |
| [`registerInterpreter`](../../src/reading/pi/interpreter.ts#L81) | Function | pi, library, sessionSignal | [Feature context](implementation/library.md#domain-processing) |
| [`registerInterpreter.execute`](../../src/reading/pi/interpreter.ts#L135) | Method | _id, selection, caller, _onUpdate, ctx | [Feature context](implementation/library.md#domain-processing) |

## src/reading/pi/reading-mode.ts

[src/reading/pi/reading-mode.ts](../../src/reading/pi/reading-mode.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`readingState`](../../src/reading/pi/reading-mode.ts#L13) | Function | { sessionManager } | [Feature context](implementation/library.md#domain-processing) |
| [`activateTools`](../../src/reading/pi/reading-mode.ts#L33) | Function | pi, names | [Feature context](implementation/library.md#domain-processing) |
| [`markReadingEvidence`](../../src/reading/pi/reading-mode.ts#L41) | Function | pi, ctx | [Feature context](implementation/library.md#domain-processing) |
| [`registerReadingMode`](../../src/reading/pi/reading-mode.ts#L47) | Function | pi | [Feature context](implementation/library.md#domain-processing) |
| [`registerReadingMode.handler`](../../src/reading/pi/reading-mode.ts#L62) | Method | args, ctx | [Feature context](implementation/library.md#domain-processing) |

## src/reading/pi/tools.ts

[src/reading/pi/tools.ts](../../src/reading/pi/tools.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`savedReferences`](../../src/reading/pi/tools.ts#L27) | Function | items | [Feature context](implementation/library.md#domain-processing) |
| [`registerReadingTools`](../../src/reading/pi/tools.ts#L31) | Function | pi, root, options | [Feature context](implementation/library.md#domain-processing) |
| [`registerReadingTools.execute`](../../src/reading/pi/tools.ts#L100) | Method | _toolCallId, params, signal | [Feature context](implementation/library.md#domain-processing) |
| [`registerReadingTools.execute (2)`](../../src/reading/pi/tools.ts#L167) | Method | _toolCallId, params, signal, _onUpdate, ctx | [Feature context](implementation/library.md#domain-processing) |
| [`registerReadingTools.execute (3)`](../../src/reading/pi/tools.ts#L243) | Method | _toolCallId, params, signal | [Feature context](implementation/library.md#domain-processing) |
| [`registerReadingTools.execute (4)`](../../src/reading/pi/tools.ts#L282) | Method | _toolCallId, params, signal | [Feature context](implementation/library.md#domain-processing) |
| [`registerReadingTools.execute (5)`](../../src/reading/pi/tools.ts#L312) | Method | _toolCallId, params, signal | [Feature context](implementation/library.md#domain-processing) |
| [`safeError`](../../src/reading/pi/tools.ts#L328) | Function | error | [Feature context](implementation/library.md#domain-processing) |
| [`ReadingOptions`](../../src/reading/pi/tools.ts#L25) | Type alias |  | [Feature context](implementation/library.md#domain-processing) |

## src/reading/pi/web-tools.ts

[src/reading/pi/web-tools.ts](../../src/reading/pi/web-tools.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`registerWebTools`](../../src/reading/pi/web-tools.ts#L21) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`registerWebTools.execute`](../../src/reading/pi/web-tools.ts#L74) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`registerWebTools.execute (2)`](../../src/reading/pi/web-tools.ts#L169) | Method | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/reading/discover.ts

[src/reading/reading/discover.ts](../../src/reading/reading/discover.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`normalizedText`](../../src/reading/reading/discover.ts#L38) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`searchTerms`](../../src/reading/reading/discover.ts#L42) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`discoveryLimit`](../../src/reading/reading/discover.ts#L51) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`publishedTime`](../../src/reading/reading/discover.ts#L59) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`articleKey`](../../src/reading/reading/discover.ts#L66) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`rankCandidates`](../../src/reading/reading/discover.ts#L72) | Function | items, terms, signals, now | [Feature context](implementation/library.md#domain-processing) |
| [`compareRank`](../../src/reading/reading/discover.ts#L127) | Function | a, b, sourceUsage, explore | [Feature context](implementation/library.md#domain-processing) |
| [`selectPreparedReading`](../../src/reading/reading/discover.ts#L149) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`rankPreparedReading`](../../src/reading/reading/discover.ts#L187) | Function | library, preparation, input, signal | [Feature context](implementation/library.md#domain-processing) |
| [`discoverReading`](../../src/reading/reading/discover.ts#L214) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/reading/runtime.ts

[src/reading/reading/runtime.ts](../../src/reading/reading/runtime.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`PreparationRuntime.constructor`](../../src/reading/reading/runtime.ts#L15) | Constructor | | [Feature context](implementation/library.md#domain-processing) |
| [`PreparationRuntime.start`](../../src/reading/reading/runtime.ts#L27) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`PreparationRuntime.stop`](../../src/reading/reading/runtime.ts#L32) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`PreparationRuntime.sourcesChanged`](../../src/reading/reading/runtime.ts#L38) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`PreparationRuntime.ensure`](../../src/reading/reading/runtime.ts#L45) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`PreparationRuntime.prepare`](../../src/reading/reading/runtime.ts#L72) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`PreparationRuntime.background`](../../src/reading/reading/runtime.ts#L80) | Method | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/reading/sources.ts

[src/reading/reading/sources.ts](../../src/reading/reading/sources.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`isRecord`](../../src/reading/reading/sources.ts#L22) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`sourceList`](../../src/reading/reading/sources.ts#L26) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`freshDefaults`](../../src/reading/reading/sources.ts#L68) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`readSources`](../../src/reading/reading/sources.ts#L73) | Function | root, signal | [Feature context](implementation/library.md#domain-processing) |
| [`writeSources`](../../src/reading/reading/sources.ts#L93) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`updateSources`](../../src/reading/reading/sources.ts#L118) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`addSource`](../../src/reading/reading/sources.ts#L145) | Function | root, input, signal, initialize | [Feature context](implementation/library.md#domain-processing) |

## src/reading/sources/feed-discovery.ts

[src/reading/sources/feed-discovery.ts](../../src/reading/sources/feed-discovery.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`mediaType`](../../src/reading/sources/feed-discovery.ts#L13) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`decodePage`](../../src/reading/sources/feed-discovery.ts#L17) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`usableUrl`](../../src/reading/sources/feed-discovery.ts#L29) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`pageBase`](../../src/reading/sources/feed-discovery.ts#L38) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`discoverHtmlCandidates`](../../src/reading/sources/feed-discovery.ts#L48) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`discoverFeed`](../../src/reading/sources/feed-discovery.ts#L83) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/sources/feed.ts

[src/reading/sources/feed.ts](../../src/reading/sources/feed.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`error`](../../src/reading/sources/feed.ts#L46) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`elements`](../../src/reading/sources/feed.ts#L50) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`firstElement`](../../src/reading/sources/feed.ts#L57) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`fieldText`](../../src/reading/sources/feed.ts#L61) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`xmlBase`](../../src/reading/sources/feed.ts#L66) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`baseFor`](../../src/reading/sources/feed.ts#L72) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`usableUrl`](../../src/reading/sources/feed.ts#L90) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`rssArticleUrl`](../../src/reading/sources/feed.ts#L111) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`atomArticleUrl`](../../src/reading/sources/feed.ts#L121) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`plainHtml`](../../src/reading/sources/feed.ts#L142) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`xmlMarkup`](../../src/reading/sources/feed.ts#L187) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`atomText`](../../src/reading/sources/feed.ts#L195) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`rssText`](../../src/reading/sources/feed.ts#L215) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`boundedId`](../../src/reading/sources/feed.ts#L221) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`validDate`](../../src/reading/sources/feed.ts#L227) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`rssPublishedAt`](../../src/reading/sources/feed.ts#L233) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`atomPublishedAt`](../../src/reading/sources/feed.ts#L239) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`rssAuthor`](../../src/reading/sources/feed.ts#L246) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`atomAuthor`](../../src/reading/sources/feed.ts#L250) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`withinTextLimit`](../../src/reading/sources/feed.ts#L266) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`sourceEntry`](../../src/reading/sources/feed.ts#L283) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`parseEntry`](../../src/reading/sources/feed.ts#L315) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`feedEntries`](../../src/reading/sources/feed.ts#L388) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`parseDownloadedFeed`](../../src/reading/sources/feed.ts#L408) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`fetchFeed`](../../src/reading/sources/feed.ts#L496) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/sources/import.ts

[src/reading/sources/import.ts](../../src/reading/sources/import.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`normalizeFeedUrl`](../../src/reading/sources/import.ts#L13) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`sourceIdFor`](../../src/reading/sources/import.ts#L38) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`withFeedIdentity`](../../src/reading/sources/import.ts#L43) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`prepareFeedEntries`](../../src/reading/sources/import.ts#L61) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`fetchFeedWithDeadline`](../../src/reading/sources/import.ts#L94) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/sources/paths.ts

[src/reading/sources/paths.ts](../../src/reading/sources/paths.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`dataRoot`](../../src/reading/sources/paths.ts#L4) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`safeRoot`](../../src/reading/sources/paths.ts#L9) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/sources/prepare.ts

[src/reading/sources/prepare.ts](../../src/reading/sources/prepare.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`sourceError`](../../src/reading/sources/prepare.ts#L45) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`isCancellation`](../../src/reading/sources/prepare.ts#L49) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`cancel`](../../src/reading/sources/prepare.ts#L56) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`entryIssueStrings`](../../src/reading/sources/prepare.ts#L60) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`retryDelay`](../../src/reading/sources/prepare.ts#L64) | Function | stage | [Feature context](implementation/library.md#domain-processing) |
| [`feedBackoff`](../../src/reading/sources/prepare.ts#L68) | Function | prepared | [Feature context](implementation/library.md#domain-processing) |
| [`issuesAfterFailure`](../../src/reading/sources/prepare.ts#L78) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`previousSnapshotIssue`](../../src/reading/sources/prepare.ts#L89) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`partialSnapshotIssues`](../../src/reading/sources/prepare.ts#L93) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`saveRequest`](../../src/reading/sources/prepare.ts#L101) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`prepareOne`](../../src/reading/sources/prepare.ts#L164) | Function | library, source, attemptedAt, signal, ttlMs | [Feature context](implementation/library.md#domain-processing) |
| [`prepareSources`](../../src/reading/sources/prepare.ts#L337) | Function | library, sources, signal, now | [Feature context](implementation/library.md#domain-processing) |
| [`sourcePreparationTtlMs`](../../src/reading/sources/prepare.ts#L19) | Module value |  | [Feature context](implementation/library.md#host-preparation) |
| [`FeedResult`](../../src/reading/sources/prepare.ts#L41) | Type alias |  | [Feature context](implementation/library.md#domain-processing) |
| [`DuePreparationOptions`](../../src/reading/sources/prepare.ts#L43) | Type alias |  | [Feature context](implementation/library.md#host-preparation) |
| [`savedFeed`](../../src/reading/sources/prepare.ts#L122) | Function | source, prepared | [Feature context](implementation/library.md#domain-processing) |
| [`saveFetchedSource`](../../src/reading/sources/prepare.ts#L136) | Function | library, sourceId, url, fetched, attemptedAt, signal | [Feature context](implementation/library.md#domain-processing) |
| [`collectPreparations`](../../src/reading/sources/prepare.ts#L300) | Function | sources, visit, signal | [Feature context](implementation/library.md#host-preparation) |
| [`prepareDueSources`](../../src/reading/sources/prepare.ts#L354) | Function | library, sources, options, signal | [Feature context](implementation/library.md#host-preparation) |
| [`readPreparedSources`](../../src/reading/sources/prepare.ts#L372) | Function | library, sources, signal | [Feature context](implementation/library.md#domain-processing) |

## src/reading/sources/types.ts

[src/reading/sources/types.ts](../../src/reading/sources/types.ts)

## src/reading/web/arxiv.ts

[src/reading/web/arxiv.ts](../../src/reading/web/arxiv.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`arxivPaper`](../../src/reading/web/arxiv.ts#L5) | Function | input | [Feature context](implementation/library.md#domain-processing) |
| [`sameArxivPaper`](../../src/reading/web/arxiv.ts#L15) | Function | id, resolvedId | [Feature context](implementation/library.md#domain-processing) |

## src/reading/web/exa.ts

[src/reading/web/exa.ts](../../src/reading/web/exa.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`classifyError`](../../src/reading/web/exa.ts#L15) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`httpError`](../../src/reading/web/exa.ts#L33) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`searchWeb`](../../src/reading/web/exa.ts#L56) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`searchWeb.pull`](../../src/reading/web/exa.ts#L138) | Method | | [Feature context](implementation/library.md#domain-processing) |
| [`searchWeb.cancel`](../../src/reading/web/exa.ts#L171) | Method | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/web/extract.ts

[src/reading/web/extract.ts](../../src/reading/web/extract.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`parseResult`](../../src/reading/web/extract.ts#L15) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`extractDocument`](../../src/reading/web/extract.ts#L50) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/web/http-page.ts

[src/reading/web/http-page.ts](../../src/reading/web/http-page.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`responseValidator`](../../src/reading/web/http-page.ts#L25) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`publicAddress`](../../src/reading/web/http-page.ts#L30) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`assertPublicUrl`](../../src/reading/web/http-page.ts#L38) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`resolvePublic`](../../src/reading/web/http-page.ts#L61) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`requestPage`](../../src/reading/web/http-page.ts#L90) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`fetchPublicPage`](../../src/reading/web/http-page.ts#L271) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/web/mcp-transport.ts

[src/reading/web/mcp-transport.ts](../../src/reading/web/mcp-transport.ts)

## src/reading/web/read-types.ts

[src/reading/web/read-types.ts](../../src/reading/web/read-types.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`ReadError.constructor`](../../src/reading/web/read-types.ts#L29) | Constructor | | [Feature context](implementation/library.md#domain-processing) |
| [`validateReadInput`](../../src/reading/web/read-types.ts#L62) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`abortFailure`](../../src/reading/web/read-types.ts#L118) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`abortable`](../../src/reading/web/read-types.ts#L125) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/web/read.ts

[src/reading/web/read.ts](../../src/reading/web/read.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`extractPage`](../../src/reading/web/read.ts#L15) | Function | page, signal | [Feature context](implementation/library.md#domain-processing) |
| [`retrieveArticle`](../../src/reading/web/read.ts#L30) | Function | url, signal | [Feature context](implementation/library.md#domain-processing) |
| [`readPage`](../../src/reading/web/read.ts#L69) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/web/search.ts

[src/reading/web/search.ts](../../src/reading/web/search.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`SearchError.constructor`](../../src/reading/web/search.ts#L21) | Constructor | | [Feature context](implementation/library.md#domain-processing) |
| [`validateSearchInput`](../../src/reading/web/search.ts#L41) | Function | | [Feature context](implementation/library.md#domain-processing) |
| [`searchResult`](../../src/reading/web/search.ts#L63) | Function | | [Feature context](implementation/library.md#domain-processing) |

## src/reading/web/sections.ts

[src/reading/web/sections.ts](../../src/reading/web/sections.ts)

| Symbol | Kind | Parameters or type | Explanation |
| --- | --- | --- | --- |
| [`sliceSection`](../../src/reading/web/sections.ts#L10) | Function | document, index, maxCharacters | [Feature context](implementation/library.md#domain-processing) |
| [`isSectionTree`](../../src/reading/web/sections.ts#L34) | Function | value, text | [Feature context](implementation/library.md#domain-processing) |
