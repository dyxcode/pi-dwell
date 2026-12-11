<a id="library"></a>

# 浏览 Current 内容库

[English](../../../../handbook/implementation/library.md) | 简体中文

[实现文档索引](README.md)

<a id="behavior"></a>

## 行为

在侧栏浏览或搜索 **Library**。同时配置两项集成时，**Library** 位于 **Memory** 旁。选择条目后，主阅读栏会打开其精确版本；桌面保留侧栏，手机关闭抽屉。发现候选条目显示发现日期、可用的摘要，以及 **Article text has not been saved.** 提示。点击 **Source ↗** 可打开原始页面。未选中会话也可以阅读；选中会话后，可用 **Attach** 和 **Attached** 添加或移除引用。

附加到会话的引用包含内容库绑定、条目身份和准确版本。Current 可以确认 candidate reference，也可以确认已保存版本。添加引用会为所选会话保存这些身份，Pi 上下文保持不变；它不会获取 candidate text，也不会将内容加入 prompt。Current 仍管理 discovery metadata 和已保存 article body。Current 不可用时，Library 面板内显示简短状态，Host 仍可显示并移除已保存的引用；浏览内容、打开准确版本和添加新引用则必须连接到可用的内容库。

<a id="ownership"></a>

## 数据归属

Current 拥有 discovery candidate、采集到的正文、元数据和版本历史。Dwell 通过 Current 本地的版本化内容库接口打开内容库，并提供只读且有长度上限的视图。Dwell Catalog 为会话保存稳定引用，以及绑定到规范化本地根目录的对应关系；Current 继续保留文章正文。Candidate 的 source URL 和 discovery metadata 不表示 article body 已被采集。

绑定是已配置内容库的本地身份。Catalog 会将一个绑定固定关联到最初的规范化根目录，尝试用同一绑定打开另一个存储库时会被拒绝。每个存储库使用独立绑定。没有配置 Current 时 Dwell 会照常运行；配置的 Current 模块无法打开时，会话 Host 仍可使用，但内容库读取不可用。

<a id="execution"></a>

## 执行顺序

1. 进入 Library 视图后，客户端读取 Current 最新内容；如果已选中会话，也同时读取该会话已保存的引用。Search 会用匹配 items 替换当前结果列表；latest 和 search 都可能返回已保存版本或 discovery candidate。
2. 选择已保存版本后，阅读栏显示标题、可用的作者、来源站点、采集日期和正文，并标记已知不完整的来源或已缩短的正文。候选条目显示发现日期，不显示采集日期。
3. 添加引用前，Host 要求已打开的 Current 内容库确认准确的绑定、条目和版本。已确认的 candidate 也可以关联，但不会将 article text 加入 Pi context。重复添加同一引用不会产生重复记录。移除操作只删除这一条精确身份对应的引用。
4. 修改引用或切换会话后，Library 会重新读取所选会话已保存的引用。选择会话标签会返回对话。

<a id="mechanisms"></a>

## 内部机制

最新内容和搜索各最多返回 20 条。已保存内容的 excerpt 最多 2,000 个 Unicode code point；打开指定的已保存版本时最多返回 20,000 个 code point。Candidate 携带来源和发现 metadata，但不含 article text。描述采集时间和来源完整度的字段对 candidate 不存在；display-shortening 标记则单独描述 metadata 是否被缩短。

准确引用包含全部三个身份。打开旧版本时不会自动替换为最新版本。如果 Current 后来删除了该版本，已有引用仍会显示并可移除；打开内容时会说明该版本不可用。列出和移除引用只访问 Dwell Catalog，因此 Current 离线时仍可执行。离线时不能新增引用，因为 Current 必须先确认准确的 item 和 version。

浏览和阅读各自发起请求。新查询替换旧搜索；返回对话或选择另一篇文章时，之前的读取失效。离开 Library 会让两类请求都失效。引用响应还必须对应当前会话。写入操作串行执行，完成后重新读取保存列表。

<a id="technology"></a>

## 技术选择

Host adapter 直接调用内置 Reading 模块，同时把内容语义和存储留在该模块。Host 提供有界的视图，区分只有发现信息的候选条目和已保存正文的条目。绑定将引用固定到指定的本地内容库。Current 保存文章正文，Dwell 保存关联到会话的引用。

这种边界让没有 Current 的 Dwell 仍可运行，并使内容库中断时的引用管理继续可用。读取已保存内容仍依赖配置的 Current store；candidate reference 只能标识发现到的材料，并不表示正文可用。用户选择哪些引用关联到会话；已保存和 candidate references 都与 Pi input 相互独立。

<a id="domain-processing"></a>

## 来源准备与 Pi adapter

仓库内的 Reading 模块包含 Current 实现。来源准备负责刷新 feed、发现条目，再通过 Library 服务保存结果。页面提取和 SQLite 操作分别由独立 worker 执行。文章版本、推荐反馈和 digest 缓存与来源数据一起保存，不进入 Dwell 的 session catalog。

Feed 刷新只向验证器所记录的精确 URL 发送 `ETag` 和 `Last-Modified` 条件请求。抓取失败后，该来源至少等待一分钟；连续失败时等待时间翻倍，上限为一小时。退避期间跳过 HTTP 请求，报告错误及下次重试时间，并在有历史快照时保留上次成功的内容与采集时间。收到成功的 `200` 或 `304` 后清除退避。重试记录保存在 v5 已有的来源准备诊断中，Host 与各 Pi 会话共用同一退避状态。

Library 在写入或迁移时启用 SQLite WAL。常规查询以只读方式打开数据库，在同一事务内读取已提交的快照，不排在 adapter 的写队列之后。写入使用短 `BEGIN IMMEDIATE` 事务，SQLite 忙等待上限为一秒。正常关闭后，`content.sqlite-wal` 和 `content.sqlite-shm` 可能消失；SQLite 需要时会在可写的 Library 目录里重建它们。运行时应保留这些文件，不要为了回滚手动删除。数据库仍使用 Current v5 schema，旧版 v5 构建可以继续读写。

Level 1 排序只读 Library 原有的曝光与反馈台账。最近一次明确评分为「踩」的条目会被排除；在相关性相同的情况下，过去两天展示过的条目排在未展示条目之后。候选不足时，可以优先补回最久未展示的条目。标题和摘要的主题匹配始终优先于来源偏好。对相关性相当的候选，排序用 90 天内的反馈平滑来源好感度（一次选择的权重是一次「赞」的四分之一），发布日期的新鲜度每七天减半，同一来源在列表中出现越多，后续条目越靠后。每第五个位置优先探索符合条件、反馈较少的来源；单推使用普通排序。计算不调用模型，也不需要新数据库 schema。

Dwell 为托管 Reading adapter 和 Web Library 使用同一个经过验证的存储根目录。托管的 `current_reading_find` 只读取已保存快照并进行 Level 1 排序，不抓取 feed，也不改写来源准备记录。它仍会记录推荐决策，可以返回有长度上限的标题和已保存引用，但不返回正文。托管会话启动不准备来源；独立运行的 Reading 保留原行为。显式调用托管的 `current_source_add` 时，会验证选定 feed，把同一次响应保存为首个快照，再发布新订阅。它不会再次下载该 feed，也不会刷新其他来源。浏览器通过 Library API 直接读取已保存内容，不将正文交给 Pi。等 Dwell 能明确取得用户同意后，才会注册文章解读工具。

在新的托管聊天中，Pi 可以按需发现 Reading 和公共 Web 工具。首个模型请求只保留通用发现入口，不附带这些工具的声明或使用规则。加载后的工具在同一 Pi 分支上保持可用，重开会话也不会丢失；已有分支仍保留历史中的工具声明。离线阅读模式只允许 Library 搜索。推荐标题进入聊天后仍能记录反馈，但不会放开通用工具发现。公共网页读取默认最多返回 8,000 个 Unicode code point，按需可请求到 50,000。这里的限额不影响 Web Library 阅读器。

打开 arXiv 摘要链接时，公共网页读取优先尝试同一论文、同一版本的 HTML。若全文 HTML 不可用但摘要可读，结果会明确说明仅取得摘要，并保留请求 URL 与最终 URL。RSS 和 Atom 仍保留原始文章链接，feed 准备阶段不下载论文 HTML。

本地 HTML worker 提取明确标记的摘要（最多 2,000 个 Unicode code point）以及最多 32 个标题的目录。章节范围基于完整提取正文的 Unicode code point，结束位置不含该字符；父章节包含子章节。目录可以指向首段摘录之外的章节。追问时可以按从零开始的目录索引，只返回所选章节内的文字，并沿用正文字符上限。追问会重新获取网页，因此网页变更后目录也可能变化。提取不调用模型、不写目录缓存，也不改 Library schema。

<a id="host-preparation"></a>

## Host 定时刷新 feed

配置 Current 后，Host 针对同一份本地存储创建独立的可写 Library adapter，Web Library 的投影保持只读。Host 启动时检查一次，此后每 15 分钟检查，即使没有会话也会运行。每次检查重新读取来源列表，最多同时刷新三个 feed。只处理已启用的来源：从未尝试过，或 `source_preparations.attempted_at` 距今超过 60 分钟，而且不在失败退避期。仅仅退避结束并不能跳过 60 分钟的判断。跳过的来源不会发 HTTP 请求，已有快照继续可用。定时器不落盘；重启时依据原有尝试时间判断哪些已到期。

上一次任务还在运行时，本次 tick 会跳过。一次失败不会中断 Host，也不会阻止下一次检查。Host 关闭时会取消并等待正在执行的任务，再关闭其可写 adapter。刷新不打开 Pi 会话、不创建 turn，也不调用模型。HTTP 和浏览器测试可以禁用任务，或注入离线间隔和刷新函数。这只是 Reading 来源维护，不是面向用户的 Thread/Run/Schedule 系统，也不调度 Memory。

<a id="verification"></a>

## 关键场景与结果

未配置 Current 时，Host 应继续支持普通会话，内容库浏览则应说明当前没有可用内容库。已配置的内容库无法打开时，Host 仍应可用。Latest 和 search 结果都不得超过 20 条，并保留 saved item 与 candidate 的区别。阅读引用应返回指定的 item/version，而非任意最新版本；candidate 应保持 metadata-only，不得编造 article text 或采集时间。

Current 删除某个版本后，会话引用仍应显示且可移除，但正文不可读。Current 离线时列出和移除仍应成功，新增引用要求 Current 确认准确的 item/version。关联已保存内容或 candidate 都不得改变 Pi 上下文、轮次请求内容或对话历史。尝试让同一绑定指向另一个根目录应被拒绝。
