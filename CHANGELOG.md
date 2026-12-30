## 0.4.15-fork.1 (2026-12-31)

桌宠设置新增「动画素材」操作。手动检查时，若发现缺失的动画，宿主会从 npm 官方源下载对应上游版本的完整包，仅将缺失的 WebM 文件写入用户动画目录。已有文件保留，素材齐全时无需联网。Git 安装包仍包含动画。后台任务结束后，桌宠重新检查会话状态，确认空闲再发出完成通知。

Use the animation card in Pet settings to check for missing assets. If any are missing, the host downloads the matching upstream package from registry.npmjs.org and adds only missing WebM files to the user animation directory. Existing files stay in place. A complete set needs no network request. The Git package still includes animations. When a background job settles, Pet checks for remaining activity before sending its completion notification.

## 0.4.14-fork.13 (2026-12-29)

- 在两份插件清单及根锁文件中增加 DSH 0.4.1-alpha.1 和 Cordis 4.3.1-alpha.1 的精确依赖范围，保留原版本声明。桌宠运行代码不变。
- Added exact DSH 0.4.1-alpha.1 and Cordis 4.3.1-alpha.1 peers to both manifests and the root lockfile. Existing ranges and runtime code are unchanged.

## 0.4.14-fork.12 (2026-12-29)

- 新增任务栏显示开关，方便 Windows 10 录屏。显示任务栏时，恢复窗口和唤醒电脑仍保留原置顶选择。
- 修复关闭置顶时首次显示的白块，明确托盘设置的重启提示。桌宠首次通信前会检查本机回调，回调不可达时直连原宿主。
- Pets can now appear in the taskbar for Windows 10 capture. Restoring a window or waking Windows preserves the selected stacking order.
- Fixed the white rectangle on first show with “Always on top” off and clarified the tray restart hint. The helper checks the local callback before the first request and contacts the same host directly if the callback is unreachable.

## 0.4.14-fork.11 (2026-12-29)

- 新增全局窗口置顶开关，默认开启。关闭后，Windows 在显示、恢复、唤醒和解锁时也会保留普通窗口层级。
- 全局开关按通知、交互和桌面窗口分组，精简八种语言的提示，保留每只宠物的请求记录上限说明。
- Pets stay on top by default. Turning this off also applies when Windows shows or restores pets, wakes up or unlocks.
- Settings group the switches by purpose and shorten hints in eight languages. The per-pet request limit remains available.

## 0.4.14-fork.10 (2026-12-27)

- 合入桌宠移动、位置选择和 G 快捷键，并收紧 Windows 独立模式配置文件权限；保留本地聊天入口与桌宠外观。

## 0.4.14-fork.9 (2026-12-27)

- 对话、碎碎念与梦话按当前候选模型能力选择最低思考档，保留对话取消和超时处理。

## 0.4.14-fork.8 (2026-12-27)

- 合入上游播放修复：播放中被同宠物新点播替换时，旧点播进入取消状态并唤醒等待者。
- 根包与运行包声明相同的数据备份目录，保留自定义目录和现有配置；运行时备份发现取决于宿主支持。
- 对话实现可选择接管碎碎念生成，未提供时沿用内置生成，保留气泡、语音和配图的现有发布流程。

## 0.4.14-fork.7 (2026-12-26)

- 兼容目标：DSH 0.4.0-rc.1。保留已有版本范围，验证待完成。
- Compatibility target: DSH 0.4.0-rc.1. Existing version ranges remain; validation is pending.

## 0.4.14-fork.6 (2026-12-26)

- 安装清单增加对 DSH 0.4.0-alpha.2、Cordis 4.2.2-alpha.4 的支持，原有版本范围保持不变。
- The manifest adds support for DSH 0.4.0-alpha.2, Cordis 4.2.2-alpha.4 and retains the previous version ranges.

## 0.4.14-fork.5 (2026-12-23)

- 插件安装清单新增 Cordis 4.2.2-alpha.3，保留原版本范围。
- The plugin manifest now accepts Cordis 4.2.2-alpha.3. Previous version ranges remain in the manifest.

## 0.4.14-fork.4 (2026-12-23)

- 插件安装清单新增 DSH 0.4.0-alpha.1、Cordis 4.2.2-alpha.1，保留原版本范围。
- The plugin manifest now accepts DSH 0.4.0-alpha.1, Cordis 4.2.2-alpha.1. Previous version ranges remain in the manifest.

# Unreleased

DSH 0.3.0-rc.2 Web 通过宿主认证读取桌宠状态、显示气泡和上传头像。

DSH 0.3.0-rc.2 Web authenticates Pet state reads, bubbles and avatar uploads through the host.

# 0.4.14-fork.3

- 根包和桌宠运行包均允许安装到 DSH 0.3.0-rc.4。
- Both the Git package and the Pet runtime now accept DSH 0.3.0-rc.4.

# 0.4.14-fork.2

- 根包和桌宠运行包均声明支持 DSH 0.3.0-rc.3，保留原有宿主版本。
- Admit DSH 0.3.0-rc.3 in the Git package and the pet runtime alongside previous hosts.

# 0.4.14-fork.1

- 合入 0.4.14 的宿主依赖范围、桌面打包元数据和运行包检查规则，保留本机已验的 DSH 和 Cordis 预发行版本声明。

# 0.4.13-fork.3

合入桌宠笔记、笔记与待办互链及独立模式数据目录选项。继续使用现有 DSH 数据位置，保留待办标识、请求存储预算和维护版助手入口。

Adds Notes, links between Notes and Todo, and a standalone data directory option. Keeps the existing DSH data location, Todo identities, request storage budget, and maintained assistant entry.

# 0.4.13-fork.2

合入桌宠右键菜单的余额服务商查询列表。可临时指定服务商；默认服务商、余额开关及维护版助手入口保持原行为。

Adds the balance-provider submenu to the pet context menu for one-off queries. The default provider, balance toggle and maintained assistant entry retain their existing behavior.

# 0.4.13-fork.1

合入 Windows 桌宠 helper 优雅退出与托盘回收。退出请求仅向本机 helper 发送，保留 DSH alpha.4 支持及原有 Electron 沙箱许可。

Integrates the Windows pet helper's graceful shutdown and tray cleanup. Quit requests stay on the local helper. DSH alpha.4 support and the explicit Electron sandbox opt-in remain in effect.

# 0.4.12-fork.2

声明支持当前 Windows 源码 Web 的 DSH 0.2.3-alpha.4 和 Cordis 4.2.0-alpha.3。保留旧宿主版本声明、桌宠资源和原有数据格式。

Declare DSH 0.2.3-alpha.4 and Cordis 4.2.0-alpha.3 for the current Windows source Web. Keep earlier host declarations, pet assets, and stored data formats.

# 0.4.12-fork.1

合入余额服务商选择、5 MiB 对话图片及天气风级解析。开启独立模式时，已鉴权的状态读取使用与宿主一致的校验。桌面唤起默认由当前宿主处理，也可以显式填写其注册的协议名。

Integrates balance-provider selection, 5 MiB chat images, and wind-category parsing. Authenticated standalone state reads use the shared host checks. Desktop reveal defaults to the current host and accepts an explicitly configured protocol.

# 0.4.10-fork.1

Integrates six upstream commits. Automatic chatter and sleep talk pause for Web-only pets when every DSH page is hidden, and each page reports its own state. Pet settings keep the same kind selected after deleting an instance. Windows helper configuration, skins, browser navigation and stored conversations remain readable. Linux standalone packaging is carried in source.

# 0.4.9-fork.8

合入上游飞行倾斜、长文本气泡修复和按卡片恢复默认。保留同源导航鉴权、最近使用的浏览器、Windows 置顶恢复及维护版请求存储预算。桌面宿主唤起由宿主自身处理，避免全局协议拉起其它应用；现有 Electron 不由本次源码合并替换。

Integrates upstream flight tilt, long-text bubble wrapping and per-card defaults. Preserves same-origin navigation checks, remembered-browser navigation, Windows topmost recovery and maintained request storage budgets. Desktop hosts handle their own reveal action instead of invoking a global application protocol; this source merge does not replace an existing Electron installation.

# 0.4.9-fork.7

跟进上游宠物撞击动画、抛掷碰撞、Windows 缩放接缝和通知回焦。记忆提供方可接管回复生成，仍通过本轮的请求记录入口保存实际模型输入，并使用同一个取消信号。保留旧 Edge 音色、维护版前台浏览器和 Core 0.2.3-alpha.3 的依赖声明。

Integrates upstream impact animations, throw collisions, Windows mixed-DPI seam handling and notification focus. Memory providers can generate replies using the active chat’s request recorder and cancellation signal. Keeps legacy Edge voice selection, the maintained foreground-browser behavior and Core 0.2.3-alpha.3 peers.

# 0.4.9-fork.6

验证 Core 0.2.3-alpha.3 的 Cordis 和 Web React 19 依赖，保留旧版声明与原运行产物。

Verify the Cordis and Web React 19 peers of Core 0.2.3-alpha.3. Retain the existing supported releases and runtime artifacts.

# 0.4.9-fork.5

合入上游气泡金额、托盘菜单与提示、自动化静音、对话输入超限保留和辅助请求用途。保留维护版的浏览器、语音、助手入口和对话持久请求，新请求在模型分发前同时记下用途。

Integrates upstream money bubbles, tray controls, automation silence and chat draft retention. Chat and whisper calls declare their purpose. Chat records retain the purpose of the actual request alongside the original text, excluding transport credentials and cancellation state.

# 0.4.9-fork.4

同步上游已审查的历史，补入独立设置页的对话翻译适配。上游指标看板保留源码，自动发布仅在原仓库运行。

Reconcile the reviewed upstream history and restore the standalone settings chat translator. The metrics site deployment runs in the original repository.

`0.4.9-fork.4` 合入上游两项 PowerContext 更新：并行检索主题与原子记忆，按层拼接并共用3072字节证据预算；一层失败时保留另一层。新素材只写 scope、轮次来源和问答，避免内部宠物 ID 被抽取成称呼；既有服务端记忆不回溯修改。保留本地持久请求、取消、独立 scope、注册释放及前台浏览器功能。正式仍为 `0.4.5-fork.12`，实际 GUI 与新固定 Git 组合待维护拥有者验收。

`0.4.9-fork.4` integrates two upstream PowerContext changes: parallel topic and atomic recall under one 3072-byte evidence budget, with independent partial failure. New captured content omits internal pet IDs while retaining per-scope turn identity; existing server memories are unchanged. Maintained durable requests, cancellation, registration ownership and foreground-browser behavior remain. Formal Pet remains `0.4.5-fork.12`; actual GUI and immutable-Git combination acceptance are pending.

# 0.4.9-fork.3

`0.4.9-fork.3` 按提交合入上游六项记忆实现、PowerContext、拖拽弹簧和设置布局更新，保留现有助手、语音、显示租约与请求预算。召回和生成在文件锁外执行，实际模型请求经短锁先保存；并发同毫秒完成的轮次具有独立时间标识，消息、请求与记忆接收保持同一轮次。可选查询改写共用持久请求入口和取消信号，超时后停止开启查询模型请求。正式仍为 `0.4.5-fork.12`，实际 GUI 与新固定 Git 组合待验收。

`0.4.9-fork.3` integrates six upstream memory, PowerContext, drag-spring and settings changes. Durable request recording retains its byte budget and per-turn ownership across concurrent completions. Optional query rewriting shares the request owner and cancellation signal. The formal Pet version remains `0.4.5-fork.12`; current GUI and immutable-Git combination acceptance are pending.

Windows Helper 的“打开网站”优先使用最近前台浏览器的可执行路径。单个隐藏采样进程每800毫秒检查前台窗口，只在窗口变化时读取进程路径；退出时释放采样，旧进程的迟到事件不会覆盖新实例。打开失败会使用系统浏览器，鉴权网址保留在打开动作中，日志只记录固定错误说明。

The Windows Helper opens the site through the last foreground browser executable when available. One hidden sampler checks the foreground window every800ms and reads process paths only after window changes. Owned shutdown and stale-event checks preserve replacement instances. Browser failures use the system browser and omit authenticated URLs from logs.

# 0.4.9-fork.2

- 0.4.9-fork.2 在 DeepSeek ASR multipart 边界复制音频视图，保持选中字节，修复正常 Git prepare 的 BlobPart 类型声明构建失败。正式版本仍为0.4.5-fork.12，新界面等待验收。
- 0.4.9-fork.2 copies the selected audio view at the DeepSeek ASR multipart boundary, preserving its bytes and fixing the BlobPart declaration build during normal Git preparation. GUI acceptance remains pending.

# 0.4.9-fork.1

- 纳入多槽TTS/ASR目录、内置Edge/DSH/DeepSeek实现、天气城市选择和独立模式服务商分栏。上游独立metrics站点部署由其原拥有者维护。
- 配置读取将四个旧Edge音色ID补全为`edge/<voice>`，保留主配置、种类覆盖和自定义限定ID。保存由正常配置入口负责。
- 内置provider随Cordis effect释放，旧注销重复调用保持新注册；保留caller取消、迟到失败观察和监听清理。
- Integrate the reviewed plugin/shared runtime changes while retaining maintained lifecycle, configuration and speech-bubble fixes. Actual GUI acceptance remains pending.

# 0.4.8-fork.2

- 接收上游五项新增逻辑，保留语速正负号检查、宿主公开入口事件、响应体超时/网络/JSON 错误分类，以及被拒绝回合的工作状态清理。
- 浏览器和 Helper 说话气泡支持点击收起。每次新台词具有独立显示身份，同文新事件也撤销旧收起动作；Helper 在新台词、明确清理和卸载时取消自己的动画计时器。工作气泡仍跳会话，余额气泡仍翻页。
- 当前受测环境为 Core549 / 0.2.2-rc.1、Windows x64、Node24.15.0、pnpm11.28.5。正式版本仍为0.4.5-fork.12；新浏览器交互、动画与原生 Helper 外观等待恢复 GUI 验收。
- Integrate five incremental upstream changes through1388ffc. Preserve per-utterance dismissal ownership in Web and Helper runtimes. This source candidate remains pending actual GUI and combination acceptance.

# 0.4.8-fork.1

- 按逻辑接收上游七项环境接口、天气气泡、指定宠物余额、UAPI 查询、后台梦话和前台提醒更新，保留助手显示、请求记录预算、素材 URL、跨挂载锁和认证处理。
- 城市与天气优先通过 HTTPS UAPI 按出口 IP 查询，成功结果缓存十分钟并共用进行中的请求；失败继续使用原 IP 定位与 Open-Meteo。手动查询可强制刷新。没有发送真实位置或模型请求来验证该候选。
- 梦话遵循宠物的碎碎念与显示开关；周期限制在 Node 定时器上限内。新增前台提醒开关默认关闭，原有通知与语音总开关继续生效。
- 拒绝 UAPI 空白温度和湿度，空白体感按已知气温处理；保留此前 Open-Meteo 空白数值修复。源码检查和固定宿主测试分别记录，天气气泡、菜单与设置的实际 GUI 验收仍暂停。
- Integrate the seven reviewed upstream commits through e755e7b while preserving maintained ownership and persistence behavior. Validate against the current Core549 source Web environment. The new UI remains a source candidate pending actual GUI acceptance.

# 0.4.5-fork.12

- 按逻辑接收上游城市与天气、时间行环境事实及省份/一小时天气缓存三项更新。对话、碎碎念和梦话会查询出口 IP 的粗略城市，再查询 Open-Meteo 地名及天气，并把可用事实加入模型 system 时间行。
- IP 查询首选 ip-api.com 明文 HTTP，失败后使用 ipwho.is HTTPS；天气与地名通过 HTTPS 查询 Open-Meteo。IP 缓存六小时、坐标缓存七天、天气缓存一小时；查询失败省略不可用事实。IP 定位是网络粗估，天气按同名城市首条地名结果取得。
- 保留助手、人格与记忆、素材 URL 动画及跨挂载 CAS 租约修复。拒绝空白数值被转换为零并写入天气上下文；合成网络与时钟验证不代表真实定位结果或性能提升。
- Integrate three upstream environment-context changes while preserving maintained assistant, memory, URL animation and cross-mount lease behavior. Reject blank weather numbers instead of reporting zero. This source candidate requires separate installation and runtime acceptance.

# 0.4.5-fork.11

- 修复吃白饭活动跨页面挂载的锁竞争：卸载同步撤销本实例的锁接管标记，迟到的取锁、续锁与放锁回执不会覆盖或释放新实例的租约。
- 保留现有素材 URL 动画、宠物助手与记忆行为；模拟共享 sessionStorage 和独立实例验证迟到回执。源码版本与正式安装状态分别记录。
- Prevent late activity lock operations from overwriting or releasing a replacement mount’s lease.

# 0.4.5-fork.7

- 已认证的 `GET /assistant-entry` 返回当前运行模块的 `packageVersion`，即使未安装助手也可验收。入口响应和进程内显示服务共用版本常量，不读取磁盘文件冒充运行状态。
- 补充真实路由、无助手和无额外操作回归；导航、认证、显示租约及 Helper 行为保持原有语义。

# 0.4.5-fork.6

- 按逻辑纳入上游 `9f5f464`：Web 与 Helper 共用语音开始/结束到气泡挂起/释放的转换，播完后再收起，忽略上一句迟到的结束事件。
- 按逻辑纳入上游 `29a5af5`：切屏后角落模式仍按新主屏和配置边距定位；用户拖过的自定义位置继续保留桌面坐标。
- 用实际 Helper 事件与窗口脚本补充回归；保留语音卸载、请求预算、原子记忆写入、助手显示租约及 Windows 沙箱策略。源码、组合安装与实际界面验收分别记录。

# 0.4.5-fork.5

- 按逻辑同步上游语音单槽互斥、通知后台播报、四类语音开关与吃白饭 shell.overlay 入口，保留 fork 的请求预算、记忆与助手显示租约。
- 由 Cordis effect 拥有页面可见性监听与语音播放；卸载删除监听、取消合成并暂停播放，重挂后拒绝旧请求的迟到结果。Helper 使用窗口退出生命周期释放同一共享逻辑。
- 保留吃白饭卸载后配置回执与演出租约保护；新增菜单模块沿用相同取消检查。
- 现有语音字段无需迁移；新版叶子由 Host 按聊天、投喂、待办、通知各自开关决定是否播报。源码回归、当前 RC1 固定 Git 安装与实际界面验收分别记录。

# 0.4.5-fork.4

- 为官方 DSH peers 显式加入 `0.2.2-rc.1`，保留已有版本范围；根包和子包同步，避免与语音助手组合安装时只剩未发布的稳定版本交集。
- 显示租约报告实际包版本。依赖声明验证与官方隔离安装、实际组合运行分别记录；不更改全局 pnpm 或跳过 peer 检查。

# 0.4.5-fork.3

- 增加可选 `petAssistantPresenter` 显示租约；语音助手和桌宠共用原生会话，桌宠只显示气泡/动画，不另起模型或 TTS。
- 网页与 Windows 桌宠“开始聊天”进入同一助手 GUI；未加载助手时保留原独立聊天。气泡与动画分别配置，卸载仅清理自己最后写入的气泡。
- 状态与助手导航接口要求 DSH Host 认证；桌面私有桥继续使用同一个路由处理器。登录参数只留在原站点。
- 本地类型、构建、路由及租约回归通过；正式安装和视觉/声学验收尚未完成。

# 0.4.5-fork.2

- 对话模型的每次实际请求在分发前写入现有记忆文件，包含召回后的系统提示词、历史、本轮输入与最终指令；保留原始用户消息，不保存凭据、请求头或取消信号。
- 首选模型失败与回落分别留存；请求保存失败时停止生成，不尝试其他模型。记忆改为临时文件写入后替换，写入失败保留旧历史。
- 旧消息格式无需迁移。删除一轮同步删除该轮关联请求，清空包括仅有失败请求的记录；其余轮的请求保留当时的完整上下文。
- 每宠物请求记录默认限制16 MiB，设置页和正常配置接口可调整；超限只阻止该宠物本轮调用，不静默删除已有记录，也不影响其他宠物和宿主。
- 源码回归、Git 发行准备与实际宿主安装分别验收，不新增兼容矩阵。

# 0.4.5-fork.1

- 按提交和逻辑合入原上游至 `60bb2eb`：第三方对话记忆、侧栏八语、内置活动动画名称点播、角色参考图、Helper 飞行状态合并与完整语音播放后气泡收尾。
- 保留固定 Git 的最小 Host/Web 准备、当前 Alpha3 声明、显示与沙箱策略、取消及迟到锁回执保护；根包补发角色参考图。
- 手动 HEVC workflow 的 runner 维护一并同步，不在本轮运行其他平台或独立产品打包。正式安装和显示验收继续由唯一维护窗口完成。

# 0.4.3-fork.5

- 为固定 Git 安装提供 Host/Web 和现有 Helper 共享 JavaScript 的最小 prepare/prepack；允许已审查来源构建后自动生成声明的插件入口，避免触发整套独立产品发布链。
- 完整独立应用构建与发布检查保留为显式命令，不在插件安装期间运行。
- 运行源码和首屏统计口径未改变；正式安装及跨机同步分别验收。

# 0.4.3-fork.4

- 停止或卸载吃白饭活动后，迟到的取锁回执只释放原租约，不再移动宠物或启动续期；连续重开只保留最后一场，上一场收尾不能释放新场的锁。
- 卸载撤销排队的重开，收场取消动画等待；普通停止后仍可重新开演。补充延迟回执、连续切换、卸载和重新进入回归。
- Late activity lock receipts release their own lease after stop or unload. Replacements wait for prior cleanup, only the latest request starts, and disposal cancels queued starts and animation waits.

# 0.4.3-fork.3

- 合入原上游至 `31ed1b3`：新增吃白饭玩法、修正透明滤镜的文档流占位、按条件使用 XWayland，并改为使用插件自有 Electron 运行目录。保留宿主认证、独立用户数据、Windows 层级恢复及现有模型和对话逻辑。
- 放锁时停止续期定时器；卸载后的迟到配置回执不再重新注册菜单或启动演出。两项问题均有失败负控及修复后回归。
- 本轮验证目标为 Windows x64、Node 24.15.0 和固定 Core `3ff2154e` / `0.2.2-alpha.3`，在隔离源码副本构建与测试；正式安装、浏览器与桌宠实际显示由维护窗口另行验收。

# 0.4.3-fork.2

- 固定 Git 源码包构建时使用的 Cordis 开发依赖与 npm 锁文件，避免安装器自动选取不兼容的 4.1.0；运行时依然由宿主提供 peer 依赖。
- 在隔离副本使用 Node 24.22.1 完成构建、类型检查、lint、格式、运行时和 OpenAPI 检查；正式 DSH 安装及桌面验收仍待验证。

# 0.4.3-fork.1

- 合入上游至 1684a81 的七项修复：透明灰框、网页转身续链、禁用工作状态联动、窗口内位置偏移、Helper 空白输出识别、桌面循环续播和第三方菜单重名分层。
- 保留 Windows 层级恢复、宿主认证、独立 Electron 数据目录和显式沙箱降级开关；播放状态的 once 与单次播放参数保持同义。
- 验证目标为当前 Windows 源码 Web 与在用 Pet helper；其它平台等待具体反馈，不扩展兼容矩阵。

## 0.4.1-fork.4

- 合入上游 `31aa345` 的六项更新：输入法回车、历史动作与配图名称、用户侧历史时间前缀、拖拽位移和动作频率设置及全局继承；保留 fork 的认证、沙箱、数据路径、字体、图标与 Windows 层级恢复。
- 补充模型请求历史回归，确认动作与配图名称只投影一次、旧用户附件不重发、持久记忆不被改写；修正配置文档的动作频率继承说明。
- Integrates six upstream changes through `31aa345`, preserving fork admission, sandbox defaults, data paths, typography, artwork and Windows stacking recovery. Adds captured-request history regressions and documents global animation weights with per-kind overrides.

## 0.4.1-fork.3

- Windows 桌宠在显示、还原、唤醒和显示器恢复时重新置顶，不激活或聚焦窗口；不启用周期强制置顶。
- Restore Windows desktop-pet stacking on show, restore, wake and display recovery without changing foreground focus. Periodic forced repinning remains disabled.

## 0.4.1-fork.2

- 插件图标移除白色背景，保留人物与文字，使用 256×256 透明 PNG。
- 更正安装包 README 的过期“私有维护版”说明，补充公开 fork 与上游链接，保留原有代码许可及素材使用要求。
- Remove the plugin icon background and identify the public maintenance fork in the packaged README. Code licensing and upstream asset restrictions remain unchanged.

## 0.4.1-fork.1

- 合入上游 `3229ab2` 前的 31 个提交：独立模式设置与对话页、宠物头像、工作会话跳转、显示快捷键、语音音量与气泡同步、碎碎念排队及应用资源修复。
- 保留宿主认证、会话图片与语音权限、字体与可读气泡、默认关闭点击音效与互撞、显式 Electron 数据隔离和待办随机标识；头像写入与会话跳转在分发前同样检查宿主认证。
- 上游设置页刷新 cookie 与本地请求准入状态并存。完整 `--no-sandbox` 重试仅在显式设置 `DSH_PET_ALLOW_NO_SANDBOX=1` 后启用；默认保留沙箱，`DSH_PET_GPU_SANDBOX=1` 继续禁止降级。
- Integrates 31 upstream commits through `3229ab2`, retaining fork typography, storage, identity and Host admission. Avatar writes and Session focus require admission before dispatch. Full sandbox fallback requires explicit `DSH_PET_ALLOW_NO_SANDBOX=1`; GPU-only settings do not grant that permission.

## 0.3.8-fork.15

- 待办标识改用随机 UUID，避免重建存储实例或系统时间回拨后生成重复标识、导致文件无法重新读取；保留已有标识和文件格式。
- 回归覆盖固定时间下跨实例创建、时钟回拨后重建、并发创建以及独立重载。

## 0.3.8-fork.14

- 合入上游 12 个提交：物理碰撞与四向接触、可选体感、鼠标释放、设置重排、录音转写和快捷键；保留 fork 点击音效与互撞默认关闭。
- 语音识别在实现忽略取消信号时仍按预算返回，预取消不启动转写，并清理计时器和监听；迟到拒绝被正常观察。
- 保留显式 Electron 数据目录优先级、默认 GPU 沙箱与宿主认证；默认目录不可写时沿上游规则选择 fallback。

## 0.3.8-fork.13

- 合入上游碰撞触觉反馈和物理设置开关；旧配置缺键继续有效，不支持振动的浏览器保持静默。
- 保留宿主认证、GPU 沙箱、数据目录和持久化保护。

## 0.3.8-fork.12

- 合入上游睡眠动作、聊天动作、语音投递、八语设置、子路径和按屏宽缩放；保留本地字体、GPU 沙箱、数据目录与持久化保护。
- 宿主认证使用服务端路由段，睡眠和唤醒沿用同一请求认证入口。

## 0.3.8-fork.11

- 合入上游待办、通知正文、拖图、设置下拉与本期用量；保留既有宿主认证、GPU 沙箱和 Electron 数据隔离。
- 待办读写要求宿主认证；读取失败、文件损坏或版本不支持时拒绝写入，保留用户文件。
- 独立模式复用同一 HTTP 安全入口的授权请求，修复已授权对话被重复拒绝的问题；待办、附件和语音读取仍需有效凭据。

## 0.3.8-fork.10

- Require Host browser/API authentication and Host/Origin admission before chat, orphan-memory management, voice catalog or synthesis requests; keep the private desktop bridge.
- 对话、残留记忆管理、语音音色列表及合成先通过宿主浏览器/API 认证与 Host/Origin 检查，保留私有桌面桥接入口。

## 0.3.8-fork.9

- Package the split installation and feature guides referenced by the installed README.
- 安装包包含 README 新链接的安装与功能文档。

- Integrate upstream chat and optional speech, drag/motion, asset range and log-flush changes; retain authenticated Session images, default GPU sandbox, isolated Electron profiles, system typography and readable bubbles.
- 合入上游聊天与可选语音、拖拽走位、资源分段及日志收尾；保留会话图片认证、默认 GPU 沙箱、独立 Electron 数据目录、系统字体和气泡可读性。

## 0.3.8-fork.8

- Require Host browser/API authentication and Host/Origin admission for Session-image reads.
- Retain fork.7's explicit Electron profile isolation and current DSH rc.3 compatibility.

## 0.3.8-fork.7

- Add an explicit absolute Electron user-data directory override for isolated helper, application and DPI-probe runs; retain existing defaults when unset and reject unusable overrides.
- 新增显式绝对路径的 Electron 数据目录覆盖，隔离 Helper、应用及 DPI 探测数据；未设置时保留默认目录，非法或不可用路径明确失败。

## 0.3.8-fork.6

- Integrate upstream modular Host, Client and Electron helper changes, image attachments, menu events and chat history controls.
- Preserve the Windows GPU sandbox default, system typography, readable wallet bubbles, package wrapper and portable build overrides.
- Update the settings browser fixtures for entity-based validation errors, both Save controls, file-pet asset roots and relative model-picker scrolling.

# 0.3.8-fork.5

- Merge upstream comment and lint maintenance while retaining local fonts, bubble readability and the patched Valibot build dependency.
- Declare eslint-plugin-jsdoc at the root build manifest so fixed Git installations run the same prepack checks as local builds.

# Fork changes

## 0.3.8-fork.4 (2026-10-25)

- Integrate upstream comment and JSDoc lint changes through dfc0396; preserve every existing executable source token, including the GPU sandbox opt-out and host typography. The desktop shared bundle includes its generator header.
- 合入上游注释及 JSDoc 检查更新至 dfc0396；逐项保留既有可执行源码，包括 GPU 沙箱显式退出和宿主字体。桌面共享产物附带生成器文件头。

- Pin build-time Valibot to 1.4.2 in both installation manifests; keep the existing bundler and GPU sandbox defaults. The selected DSH runtime owns its peer dependency versions.
- 两份安装清单均固定构建依赖 Valibot 1.4.2；保留现有构建器及 GPU 沙箱默认值。DSH 宿主依赖由实际运行时提供。

## 0.3.8-fork.3 (2026-10-25)

- Integrate 16 official commits through 4eb75e6: custom balance pages, provider timeouts, configuration serialization, invalid-history recovery, valid Electron caches, display topology and wake fixes, optional click sound and asset attribution. Preserve host fonts, readable bubbles and existing memories. Package the new sound asset in the root installation adapter.
- Keep the GPU sandbox enabled by default. The Windows virtual-display workaround requires an explicit DSH_PET_GPU_SANDBOX=0; no environment change is made by this release.
- 合入16项官方更新：多页余额、查询超时、配置串行化、坏历史和Electron缓存保护、显示器/唤醒修复、可选音效与素材署名；保留字体、气泡和记忆。根安装包包含新音效。GPU沙箱默认启用，虚拟显示器兼容选项仅由显式 DSH_PET_GPU_SANDBOX=0 启用，本次发布不改环境变量。

## 0.3.8-fork.2 (2026-10-24)

- Integrate upstream 0.3.8 modifier-click navigation, string-safe JSONC comments, optional single-process app packaging, Electron download progress, tool-detail work status and the configurable system tray. Retain host fonts, readable bubbles, prior wallet behavior and user configuration and memories. The normal DSH plugin path still launches through its profile; the standalone app is optional.
- 合入上游 0.3.8 修饰键导航、JSONC 字符串安全、可选单进程应用打包、Electron 下载提示、工具详情及托盘开关；保留宿主字体、可读气泡、钱包行为、用户配置和记忆。常规 DSH 插件仍通过 profile 启动，独立应用为可选入口。

## 0.3.8-fork.1 (2026-10-23)

- Integrate upstream 0.3.8 modifier-click navigation, string-safe JSONC comments, optional single-process app packaging, Electron download progress, tool-detail work status and the configurable system tray. Retain host fonts, readable bubbles, prior wallet behavior and user configuration and memories. The normal DSH plugin path still launches through its profile; the standalone app is optional.
- 合入上游 0.3.8 修饰键导航、JSONC 字符串安全、可选单进程应用打包、Electron 下载提示、工具详情及托盘开关；保留宿主字体、可读气泡、钱包行为、用户配置和记忆。常规 DSH 插件仍通过 profile 启动，独立应用为可选入口。

## 0.3.7-fork.8 (2026-10-22)

- Integrate upstream points balances, disposable third-party balance provider registration, synthetic Cordis examples and host/client service documentation. Retain money-wallet behavior, host fonts, readable bubbles and existing pet configuration and memories. The old balance module is split into shape-specific handlers; published imports continue to resolve through the shared balance entry.
- 合入积分余额、可注销的第三方余额服务注册、合成 Cordis 示例及宿主/客户端服务说明；保留多币种钱包行为、宿主字体、可读气泡、已有配置和记忆。余额实现按形态拆分，公共入口保持一致。

## 0.3.7-fork.6 (2026-10-21)

- Merge upstream multi-currency balance handling and the HTTP/Cordis integration references on top of 0.3.7-fork.5. Account and official API wallets retain each currency, aggregate matching account wallets and include bonus-only currencies. Bubble amounts and animation thresholds use each wallet's own currency and baseline.
- Breaking response change: money balances now expose `data.wallets[]` instead of the former flat `currency`, `total`, `granted`, `toppedUp` and `fullBalance` fields. Consumers must read each wallet; no currency conversion is performed. OpenAPI and owned provider/display tests follow the new response.
- Preserve the maintenance fork's host font, readable bubbles, 12px whisper minimum, localized plugin metadata and opt-in standalone endpoint settings. Existing pet configuration and memories stay in place.
- 合入多币种余额及 HTTP/Cordis 接口说明；保留各币种充值与赠送余额，并按币种自己的基准计算动画档位，不作汇率换算。金额响应改为 `data.wallets[]`，原平铺金额字段的调用方需同步调整；OpenAPI 与相关测试一并更新。宿主字体、可读气泡、12px 下限及原有宠物配置、记忆保持不变。

## 0.3.7-fork.5 (2026-10-20)

- Merge upstream notification targeting, stale-lock rejection, playback progress, wallet selection and opt-in standalone chat configuration. Preserve fork typography, readable bubbles and existing pet memories.

## 0.3.7-fork.4 (2026-10-20)

- Integrate upstream font settings, geometry, tray, lock, playback-receipt and desktop-liveness fixes. Keep the host font as default, high-contrast bubbles and the 12px whisper minimum in browser and desktop modes.
- Align repository and child package versions. Include the complete animation and meme assets in Git-installed packages; existing pet configuration and memories remain in place.
- 合入上游字体配置、几何定位、托盘、锁定、播放回执和桌面存活修复；保留宿主字体、深色文字及 12px 碎碎念下限。

## 0.3.7-fork.2

- Incorporates the configured repository main commit `5c7bb05edcfc67cc433ecae354708d683654f792`, including the desktop topmost watchdog, shared tooltips and local time context.
- Adds a repository root manifest for fixed-commit Git installation while keeping upstream source under `dsh-pet/`. The child package owns the build, checks and assets.
- Preserves the existing DSH typography and readable bubbles from `0.3.7-fork.1`. No pet configuration or memory migration is required.

## 0.3.7-fork.1

- 气泡、对话框与积分卡片使用 DSH 默认字体，浏览器继承 `--dsw-font-family`。
- 气泡文字加深至 `#111`，白色背景不透明度提高至 98%，尾巴与背景一致。
- 碎碎念字号至少为 12px，浏览器与桌面模式一致。
- 从上游 `v0.3.6` 提取可安装的包目录，保留 MIT 许可与原作者署名。

## 0.3.7-fork.1 (English)

- Bubbles, chat dialogs and score cards follow DSH typography; the browser inherits `--dsw-font-family`.
- Bubble text uses `#111` over 98% opaque white, including the matching tail.
- Self-talk text stays at least 12px in browser and desktop modes.
- The installable package directory is extracted from upstream `v0.3.6`, preserving the MIT license and attribution.

## 0.3.7-fork.3 · 插件列表语言 / Plugin list language

插件列表中的名称和描述随 DSH 的中文、英文语言设置切换。

Plugin list names and descriptions follow the DSH Chinese or English language setting.
