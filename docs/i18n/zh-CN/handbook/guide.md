<a id="user-guide"></a>

# 用户指南

[English](../../../handbook/guide.md) | 简体中文

Pi Dwell 为 Dwell host 所拥有的 Pi session 提供浏览器对话界面。请使用[手册索引](README.md)选择下一章。设置请从[快速开始](quick-start.md)入手；完整工作流程见[教程](tutorials.md)；支持的功能与限制见[参考](reference.md)。

内容包括浏览器工作流程、session 切换、连接中断，以及将 transcript 交还给 Pi。

<a id="start-a-conversation"></a>

## 开始对话

1. 按照[快速开始](quick-start.md)在主机上启动 Dwell。
2. 在主机打开 Dwell；手机则通过获准的私有 HTTPS 地址访问。
3. 选择 **New session**，然后选择 host 上的一个目录。
4. Dwell 会为该目录打开 Pi session。新 session 使用 Pi 已配置的默认 model 和 thinking 设置。
5. 如需选择其他 model，请使用消息框上方的 model 控件。按 provider 或 model ID 搜索，选择一个 model，再选择它提供的 thinking level。

Model 和 thinking 选择属于各自的 session。Dwell 显示该 session 已加载的 Pi runtime 中可用的选项，其中也包括已加载 extensions 提供的 model。如果某个 model 只有一个 thinking level，Dwell 会直接选中它。session 处于 idle 时可以更改这些设置；新设置会用于下一条消息，并在 session 重新打开后保留。

<a id="send-a-message"></a>

## 发送消息

在 composer 中输入消息并选择 **Send**。使用精确指针设备的键盘时，Enter 会发送消息，Shift+Enter 会插入换行。在触控布局上请使用发送按钮，让 Enter 留给屏幕键盘。

消息文本最多为 8 KiB UTF-8。消息必须包含非空白文本或至少一张图片。浏览器 composer 不接受 Pi slash commands；命令工作流程请使用交互式 Pi client。

Dwell turn 或 native Pi extension execution 正在运行时，composer 操作会变成 **Stop**。它会停止 host 当前显示的活动 run。session 忙碌时不能更改 model，也不能新增图片。

<a id="attach-images"></a>

## 附加图片

选择 **+ Image**，或将图片粘贴到 composer 中。浏览器接受 PNG、JPEG、WebP 和 GIF。每条消息最多可包含四张图片，解码后的总数据上限为 5 MiB，并且所选 model 必须支持图片。Dwell 会在将图片作为 draft 暂存之前检查类型和内容；也允许只发送图片的消息。

图片在发送前都只是 draft。你可以预览或移除每个附件。如果切换到不支持图片的 model，已有 draft 仍可移除；要发送它，请改选支持图片的 model。

页面打开期间，浏览器会按 session 在内存中保存文本和图片 draft。在 session 之间切换会保留这些 draft。完整刷新页面会丢失尚未发送的文本和图片 draft。连接页面重置时会清除图片 draft；文本只保留在仍打开的页面内存中。host 确认接受消息后，发送的 draft 会被清除。

<a id="switch-and-reopen-sessions"></a>

## 切换和重新打开 session

顶栏状态标签显示已打开的会话及其状态，包括需要处理的会话。未配置集成时，**Conversations** 侧栏也会列出已关闭的会话，方便重新打开。

同时配置 Distill 和 Current 时，侧栏提供 **Memory** 与 **Library** 两个标签；只配置一个集成时，直接显示对应视图。桌面上，侧栏与对话、输入区并排显示，默认展开；浏览器记住折叠设置。屏幕宽度不超过 760 px 时，侧栏默认关闭，可通过顶栏的一个按钮打开。

- 用顶栏状态标签切换已打开的会话。
- 在 **Conversations** 中选择已关闭的会话，可将其重新打开。
- 已关闭的 session 会保留其 saved history。刷新浏览器不会自动重新打开它。
- 要关闭所选 runtime，请再次选择它的状态标签以显示关闭控件，然后确认。如果仍有工作，Dwell 会询问是否停止并关闭。

关闭 runtime 后，会话及其 Pi 原生历史仍会保留。可在 **Conversations** 中重新打开会话，继续对话。浏览器只会在当前页面的生命周期内保留未发送的 draft。

<a id="move-a-transcript-between-dwell-and-pi"></a>

### 在 Dwell 和 Pi 之间移动 transcript

已测试的交接流程是顺序执行的。先关闭 Dwell runtime，再用 Pi 打开同一个 native session identity。随后在 Dwell 中重新打开 session，即可看到 Pi 保存的 transcript。Dwell 不会替你启动 Pi，也不会替你选择那个 Pi session。关于底层 ownership 行为，请参阅[Pi runtime 章节](runtime.md)。

<a id="read-conversation-history"></a>

## 阅读 conversation history

Dwell 会同时显示 Pi 的 saved history 和当前 live response。response 结束后，saved entry 会接替与之匹配的 live 内容，避免相同文本或 tool call 显示两次。选择 **Load earlier messages** 可获取更早的分页内容。

Assistant 文本使用 Markdown。Tool call 及其结果可以展开；失败的 tool 默认展开。Thinking 内容默认折叠，可以展开。查看 saved image 时，Dwell 会从当前 transcript 加载它。

**Context** 折叠区显示 Pi 保存为 system context 的 project instruction sources 有界预览。内容可能会标明已缩短或省略。这不是发送给 model 的完整 prompt。

<a id="distill-memory"></a>

## 搜索与阅读 Distill Memory

打开 **Memory** 即可查看最近更新的记录，每条都有预览和日期。点击 **More** 可查看更早的记录，清空搜索框则返回最近更新列表。点击结果可在主阅读栏打开该版本，长记录可用阅读栏内的 **More** 续读。桌面保留侧栏，手机关闭抽屉。用 **← Back**、**Esc** 或当前会话标签返回原对话时，滚动位置、草稿和附件都保留；点击另一个会话标签则切换对话。搜索某一页即使没有结果，也可能还有后续内容；只要页面提供继续选项，就可以继续。Reader 暂不可用时，Memory 面板内会显示一行简短状态。

阅读不会将记忆加入 Pi prompt 或已保存的对话。同一侧栏中的 [Library](#current-library) 用于浏览收集到的外部资料及附加精确版本引用。

<a id="stay-connected"></a>

## 保持连接

侧边栏底部的状态按钮显示 **Connected** 或 **Reconnecting…**。如果连接正常，但 Host 确认有集成不可用，则显示 **Integrations**。打开按钮可查看 Host 模式、实时更新状态，以及 Memory 和 Library 是否可用；需要重新检查集成时，可在这里使用 **Retry**。

浏览器会重新连接实时事件流、定期刷新会话列表，并在恢复连通后静默重查缺失或检查失败的集成状态。正在执行的 Pi 工作由 Host 管理，因此断开浏览器连接不会取消响应。页面重新激活时，Dwell 会重新连接并刷新历史。

关闭浏览器标签页只会断开当前页面，Host 上的工作会继续。要阻止设备远程访问，请修改私有网络的访问策略。

<a id="what-the-browser-does-not-provide"></a>

## 浏览器不提供的功能

- Pi terminal 或 slash-command 界面。
- Pi 交互式 extension 确认/对话框界面。浏览器可以显示 extension 消息并观察 native extension execution，但需要交互式 Pi client 处理的对话框必须在该 client 中完成。
- 在创建表单中使用自定义 model 创建 session。请先创建基于目录的 session，再使用 model 控件。
- 完整刷新页面或关闭浏览器后恢复未发送 draft 的方式。连接页面重置时，图片 draft 也会清除。

当前功能和数值限制请参阅[功能参考](reference.md)。实现行为和测试覆盖请参阅 [Web client 内部说明](web-client.md)、[共享 contracts](contracts.md)和[手册索引](README.md)。


<a id="distill-configuration"></a>

## 配置 Distill Memory 与 source coordination

Dwell 内置 Distill 存储适配器，不需要单独构建。首次配置时，在 Dwell 的数据目录创建仅所有者可读写（`0600`）的 `integrations.json`：

```json
{
  "version": 2,
  "distill": {
    "database": "/absolute/path/to/your/distill.sqlite"
  }
}
```

把 `database` 指向管理这些 Pi 会话的 Distill 数据库，再重启 Dwell。Web Memory、托管聊天中的 `memory_search` 和 `memory_read`，以及来源清理协调都使用这个数据库。省略 `distill` 就不会启用这些功能。

如果无法打开配置的数据库以协调来源访问，Host 会停止启动，而不是跳过保护。如果只有 Memory reader 无法打开，Host 仍可用。打开[侧栏状态按钮](#stay-connected)，可以重查集成状态。详见 [Memory](implementation/memory.md) 和 [来源访问流程](implementation/history-retirement.md#behavior)。

<a id="current-library"></a>

## 使用 Current library

Dwell 内置 Current 内容库适配器。在 `integrations.json` 中，`root` 是 Current 数据目录的绝对路径。`binding` 是该目录的稳定标识，最长 64 个字符，可用英文字母、数字、点、下划线或连字符。

```json
{
  "version": 2,
  "current": {
    "root": "/absolute/path/to/current-data",
    "binding": "personal-current"
  }
}
```

对同一个实际目录，请继续使用相同的 `binding`。如果已有的 `binding` 指向另一个目录，Dwell 会拒绝配置，避免旧链接跳到不同的内容库。省略 `current` 时，会话服务仍可用，Library 接口会返回 `library_unavailable`。

在侧栏浏览或搜索 **Library**，选中条目后在主阅读栏读取其精确版本。候选条目显示 **Article text has not been saved.** 和发现日期。用 **Source ↗** 打开原始页面。选中会话后，用 **Attach** 保存条目的精确版本引用（也支持已确认的候选条目）；用 **Attached** 移除引用。该操作不会改变 Pi prompt，也不会获取 candidate text。已配置的 Current 暂不可用时，仍可查看和移除已保存的引用。

托管聊天使用同一个 Library 执行本地搜索、来源发现和推荐反馈。阅读已保存的文章请用 Web Library。聊天不提供文章解读，也不能切换已有来源的启用状态。

`current` 和 `distill` 可以放在同一个 version 2 配置文件里。**已有的 version 1 配置不用手改：** Dwell 会沿用数据路径和 `binding`，忽略原来的 `module` 路径，也不会改写文件。详见 [Library](implementation/library.md) 与[历史清理](implementation/history-retirement.md)。

从旧独立项目升级时，从 Pi profile 的 `settings.json`（通常是 `~/.pi/agent/settings.json`）里的 `packages` 移除 `pi-current` 和 `pi-distill` 的 checkout 路径。Dwell 会自行加载已配置的 adapters；如果旧条目仍存在，Dwell 会拒绝启动托管会话。继续用原有的 Pi profile，保留其他包、登录态和资源。

<a id="retired-history"></a>

## Distill 已删除的 history

匹配的 completed deletion receipt 会让 session 显示 **Saved history was deleted by Pi Distill**。Dwell 保留 session name、turn metadata 和 library references，并清除该 history 的缓存内容。恢复原 Pi file 并成功读取后，history 会重新显示；普通文件缺失显示 **Saved history is missing**。
