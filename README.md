## 0.4.15-fork.1 (2026-12-31)

桌宠设置新增「动画素材」操作。手动检查时，若发现缺失的动画，宿主会从 npm 官方源下载对应上游版本的完整包，仅将缺失的 WebM 文件写入用户动画目录。已有文件保留，素材齐全时无需联网。Git 安装包仍包含动画。后台任务结束后，桌宠重新检查会话状态，确认空闲再发出完成通知。

Use the animation card in Pet settings to check for missing assets. If any are missing, the host downloads the matching upstream package from registry.npmjs.org and adds only missing WebM files to the user animation directory. Existing files stay in place. A complete set needs no network request. The Git package still includes animations. When a background job settles, Pet checks for remaining activity before sending its completion notification.

`0.4.9-fork.4` 合入上游两项 PowerContext 更新：并行检索主题与原子记忆，按层拼接并共用3072字节证据预算；一层失败时保留另一层。新素材只写 scope、轮次来源和问答，避免内部宠物 ID 被抽取成称呼；既有服务端记忆不回溯修改。保留本地持久请求、取消、独立 scope、注册释放及前台浏览器功能。正式仍为 `0.4.5-fork.12`，实际 GUI 与新固定 Git 组合待维护拥有者验收。

`0.4.9-fork.4` integrates two upstream PowerContext changes: parallel topic and atomic recall under one 3072-byte evidence budget, with independent partial failure. New captured content omits internal pet IDs while retaining per-scope turn identity; existing server memories are unchanged. Maintained durable requests, cancellation, registration ownership and foreground-browser behavior remain. Formal Pet remains `0.4.5-fork.12`; actual GUI and immutable-Git combination acceptance are pending.

`0.4.9-fork.3` 按提交合入上游六项记忆实现、PowerContext、拖拽弹簧和设置布局更新，保留现有助手、语音、显示租约与请求预算。召回和生成在文件锁外执行，实际模型请求经短锁先保存；并发同毫秒完成的轮次具有独立时间标识，消息、请求与记忆接收保持同一轮次。可选查询改写共用持久请求入口和取消信号，超时后停止开启查询模型请求。正式仍为 `0.4.5-fork.12`，实际 GUI 与新固定 Git 组合待验收。

`0.4.9-fork.3` integrates six upstream memory, PowerContext, drag-spring and settings changes. Durable request recording retains its byte budget and per-turn ownership across concurrent completions. Optional query rewriting shares the request owner and cancellation signal. The formal Pet version remains `0.4.5-fork.12`; current GUI and immutable-Git combination acceptance are pending.

Windows Helper 的“打开网站”优先使用最近前台浏览器的可执行路径。单个隐藏采样进程每800毫秒检查前台窗口，只在窗口变化时读取进程路径；退出时释放采样，旧进程的迟到事件不会覆盖新实例。打开失败会使用系统浏览器，鉴权网址保留在打开动作中，日志只记录固定错误说明。

The Windows Helper opens the site through the last foreground browser executable when available. One hidden sampler checks the foreground window every800ms and reads process paths only after window changes. Owned shutdown and stale-event checks preserve replacement instances. Browser failures use the system browser and omit authenticated URLs from logs.

0.4.9-fork.2 在 DeepSeek ASR multipart 边界复制音频视图，保持选中字节，修复正常 Git prepare 的 BlobPart 类型声明构建失败。正式版本仍为0.4.5-fork.12，新界面等待验收。

0.4.9-fork.2 copies the selected audio view at the DeepSeek ASR multipart boundary, preserving its bytes and fixing the BlobPart declaration build during normal Git preparation. GUI acceptance remains pending.

`0.4.9-fork.1` 同步多服务商语音合成与识别、DeepSeek语音适配、天气城市覆盖及独立模式服务商配置。已有Edge音色读取为带provider前缀的同一选择；内置语音注册由插件effect持有并释放，重复旧注销保留新注册。保留助手/Rabi、请求记录、显示租约和同文气泡撤销修复。受测宿主为Core549/rc.1，正式仍为0.4.5-fork.12；新设置与原生Helper界面等待GUI验收。

`0.4.9-fork.1` integrates eleven plugin/shared-standalone updates through572cf0f. Saved Edge voices retain their selected identity through qualified IDs. Built-in voice registrations follow plugin effect disposal, and repeated old cleanup preserves replacements. The candidate targets Core549/rc.1 and awaits its fixed-Git combination and applicable GUI acceptance.

`0.4.5-fork.11` 修复吃白饭活动跨页面重挂时的迟到锁回执：卸载同步撤销本实例的锁接管标记，避免旧实例覆盖或释放新实例租约。源码与正式安装状态分别记录。

`0.4.5-fork.11` protects replacement mounts from late activity lock operations. Source and installed versions are recorded separately.

`0.4.5-fork.7` 在已认证的助手入口响应中提供实际加载模块版本。修复 Helper 语音事件到气泡收尾的映射，并在显示器变化后保留角落和边距设置。同步自动语音单槽、通知播报和吃白饭官方浮层入口。语音随插件卸载停止并释放监听，迟到的合成不再恢复播放；保留原有对话记忆、请求记录及助手显示租约。源码检查和固定 Git 组合界面验收分别记录。 原 `voiceEnabled` 现在只控制聊天与手动碎碎念；周期碎碎念、待办与通知分别使用 `voiceWhisperEnabled`、`voiceTodoEnabled`、`voiceNotifyEnabled`，已有配置值保留。`/broadcast` 默认仅显示气泡，需要播报时显式传 `speak: true` 并指定 `surface`。

`0.4.5-fork.4` 为官方 peers 显式加入 `0.2.2-rc.1`，与语音助手 `0.1.5` 的当前 Core 约束对齐；保留原有受测版本范围。固定 Git 官方安装及桌宠组合运行仍单独验收。

`0.4.5-fork.3` 增加语音助手显示租约：安装兼容助手后，“开始聊天”打开同一个助手界面，气泡与动画可分别启用，不启动第二套模型或 TTS。服务缺失时保留原聊天。接口见 [CORDIS-API.md](CORDIS-API.md)，正式安装与视觉、声学验收另行记录。

`0.4.5-fork.2` 在调用模型前，把召回、时间和配图／动作指令处理后的最终请求保存在原有 `memory.json`；保存失败会停止生成，旧版消息仍可读取。每只宠物的请求记录默认限制16 MiB，可在设置页调整；达到预算时保留原记录，清理记忆或提高预算后继续。源码与打包检查、正式安装及当前宿主验收分别记录；不扩展兼容声明。

`0.4.5-fork.1` 同步上游九项提交：记忆扩展、侧栏八语、内置活动动画、角色参考图、飞行广播与语音收尾修复。保留源码 Web Git 准备入口、当前 Alpha3 支持范围、本地显示与沙箱策略，以及活动取消、迟到锁和卸载保护；源码候选不代表正式安装。

`0.4.3-fork.5` 为固定 Git 安装增加最小插件准备入口：正常允许该固定来源的构建后，只编译 DSH Host、Web client 和在用 Helper 共享 JavaScript，不制作桌面应用或安装包。完整独立产品发布检查仍通过 `npm run prepack:release` 显式运行。

# dsh-pet 🐾

`0.4.3-fork.4` 修复吃白饭活动停止、卸载和连续重开时的迟到取锁回执，保留现有模型、账号和显示偏好。活动源码回归与正式安装、页面验收分别记录。

`0.4.3-fork.4` fixes late lock receipts during activity stop, disposal and replacement. Existing model, account and display preferences remain; source checks and installed-page acceptance are recorded separately.

前一维护候选 `0.4.3-fork.3` 合入原上游至 `31ed1b3`，保留本地定制，并修复吃白饭活动放锁后的计时器与卸载后迟到回执。受测环境为 Windows x64、Node 24.15.0、Core `3ff2154e`（0.2.2-alpha.3），详见根目录 `tested-environment.json`；源码检查不代表已在正式环境实装或完成桌宠显示验收。

0.4.3-fork.1 同步上游透明边框、动画续播、状态联动和菜单修复，保留 Windows 层级恢复、认证、显式沙箱设置及独立数据目录。当前验证环境及候选/正式状态见 [tested-environment.json](tested-environment.json)；日常仅验证当前 Windows 源码 Web 与在用 Pet helper。

0.4.3-fork.1 integrates upstream rendering, animation, work-state and menu fixes while retaining Windows stacking recovery, authentication, explicit sandbox settings and isolated data paths. [tested-environment.json](tested-environment.json) declares the current Windows source Web/Pet target and separates candidate validation from formal installation.

公开维护 fork：<https://github.com/vb2250158/dsh-pet>，上游：<https://github.com/PC2005-cloud/dsh-pet>。`0.4.1-fork.2` 将插件图标改为透明背景，保留人物与文字；代码沿用 MIT 许可，素材继续遵守上游署名及禁止商用要求。

Public maintenance fork: <https://github.com/vb2250158/dsh-pet>, based on <https://github.com/PC2005-cloud/dsh-pet>. Version `0.4.1-fork.2` removes the plugin icon background while retaining the character and lettering. Code remains MIT licensed; upstream asset attribution and noncommercial restrictions still apply.

`0.4.1-fork.1` 合入上游设置与对话页、宠物头像、工作会话跳转、显示快捷键和语音改进，保留宿主认证、字体、Electron 数据隔离及待办标识保护。更新记录见 [CHANGELOG.md](CHANGELOG.md)。

`0.4.1-fork.1` integrates upstream settings, chat, avatar, Session focus, display shortcuts and speech updates while retaining Host admission, typography, Electron profile isolation and durable todo identities.

默认保留 Chromium 沙箱。仅在已确认沙箱初始化故障且接受完整关闭沙箱的情况下，设置 `DSH_PET_ALLOW_NO_SANDBOX=1` 允许特定秒退后重试一次；`DSH_PET_GPU_SANDBOX=1` 仍禁止降级，GPU 专用开关本身不授权关闭完整沙箱。设置页测试可用 `DSH_PET_TEST_BROWSER_CHANNEL=msedge` 选择本机已安装的 Edge。

Chromium sandboxing remains enabled by default. Set `DSH_PET_ALLOW_NO_SANDBOX=1` only to permit one full-sandbox fallback after a diagnosed initialization failure; `DSH_PET_GPU_SANDBOX=1` still prevents it. The GPU-only switch does not grant full-sandbox permission. Settings tests can select an installed Edge with `DSH_PET_TEST_BROWSER_CHANNEL=msedge`.

`0.3.8-fork.8` requires Host browser/API authentication and Host/Origin admission for Session-image reads, and retains the explicit isolated Electron profile from fork.7.

`0.3.8-fork.8` 为会话图片读取增加宿主浏览器/API 认证和 Host/Origin 检查，并保留 fork.7 的显式 Electron 隔离目录。

`0.3.8-fork.7` adds `DSH_PET_USER_DATA_DIR` for a separate Electron profile. Set an absolute directory before starting the DSH profile; the helper creates it before reading DPI or Chromium data, including DPI-probe and application modes. Empty, relative or unwritable directories fail startup instead of falling back. When unset, existing profile locations remain unchanged.

`0.3.8-fork.7` 新增 `DSH_PET_USER_DATA_DIR`，可在启动 DSH profile 前指定独立的 Electron 数据目录。该值必须为绝对路径；Helper 在读取 DPI 或 Chromium 数据前创建并选用它，DPI 探测及应用模式同样生效。空值、相对路径或不可写目录会使启动失败，不会回落到原目录；未设置时保留已有路径。

`0.3.8-fork.6` integrates upstream through `b78e3fc`: modular Host/Client/desktop code, image attachments, menu events, configuration response handling and chat history deletion. The root Git package, system typography, wallet filtering and default GPU sandbox remain.

`0.3.8-fork.6` 合入上游至 `b78e3fc`：拆分宿主、客户端与桌面代码，新增图片附件、菜单事件、统一配置响应和聊天历史删除；保留根 Git 包、系统字体、钱包过滤及默认 GPU 沙箱。

This maintenance fork integrates upstream changes while keeping the DSH font as the default, high-contrast bubbles and a 12px minimum for whispers. Font settings remain configurable.

本维护版同步上游更新，默认沿用 DSH 字体，并保留深色文字和碎碎念至少 12px 的可读性设置；字体仍可配置。

`0.3.8-fork.5` includes the JSDoc lint dependency in the root Git-install build manifest.

`0.3.8-fork.5` 在根构建清单中补齐 JSDoc lint 依赖，保证固定 Git 安装可执行发布检查。

`0.3.8-fork.4` pins the build-time Valibot dependency to 1.4.2. Installation peers come from the selected DSH runtime. It also incorporates upstream comment/JSDoc lint maintenance through `dfc0396`; the GPU sandbox default and typography remain unchanged.

`0.3.8-fork.4` 将构建依赖 Valibot 固定为 1.4.2；宿主依赖仍由选定的 DSH 运行时提供。此版同时合入上游至 `dfc0396` 的注释和 JSDoc 检查维护，保留 GPU 沙箱默认值及字体设置。

`0.3.8-fork.3` integrates upstream through `4eb75e6`: custom multipage balances, bounded provider queries, serialized configuration updates, robust chat history and Electron cache, display/wake fixes, optional click sound and updated asset attribution. Host fonts, readable bubbles, wallet behavior and existing memories remain. The GPU sandbox stays enabled by default; only a diagnosed virtual-display failure may explicitly opt out with DSH_PET_GPU_SANDBOX=0.

`0.3.8-fork.3` 合入上游至 `4eb75e6`：自定义多页余额、服务查询超时、串行配置更新、聊天历史及Electron缓存保护、显示器和唤醒修复、默认关闭点击音效与素材署名。保留宿主字体、可读气泡、钱包行为及已有记忆。GPU沙箱默认启用；仅已确认的虚拟显示器兼容问题可显式设置 DSH_PET_GPU_SANDBOX=0。

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-pet"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-pet?label=npm&color=blue"></a>
  <a href="https://www.npmjs.com/package/dsh-pet"><img alt="npm monthly downloads" src="https://img.shields.io/npm/dm/dsh-pet?label=%E6%9C%88%E4%B8%8B%E8%BD%BD&color=brightgreen"></a>
  <a href="https://www.npmjs.com/package/dsh-pet"><img alt="total downloads" src="https://img.shields.io/npm/dt/dsh-pet?label=%E6%80%BB%E4%B8%8B%E8%BD%BD&color=success"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet/releases"><img alt="release downloads" src="https://img.shields.io/github/downloads/PC2005-cloud/dsh-pet/total?label=Release%20%E4%B8%8B%E8%BD%BD&color=5C6BC0"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet"><img alt="stars" src="https://img.shields.io/github/stars/PC2005-cloud/dsh-pet?style=social"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/github/license/PC2005-cloud/dsh-pet?color=orange"></a>
  <a href="https://awesome-dsh-plugin.com"><img alt="awesome dsh plugin" src="https://awesome-dsh-plugin.com/badge.svg"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet"><img alt="repo size" src="https://img.shields.io/github/repo-size/PC2005-cloud/dsh-pet"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet/issues"><img alt="issues" src="https://img.shields.io/github/issues/PC2005-cloud/dsh-pet"></a>
  <img alt="platform" src="https://img.shields.io/badge/platform-DeepSeek%20Harness%20Web-8A2BE2">
  <img alt="assets" src="https://img.shields.io/badge/assets-dynamic%20animations-ff69b4">
  <a href="https://atomgit.com/PC2005-cloud/dsh-pet"><img alt="AtomGit" src="https://img.shields.io/badge/AtomGit-%E9%95%9C%E5%83%8F%E5%90%8C%E6%AD%A5-4B8BBE"></a>
</p>

一只住在 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 里的桌面宠物：待机呼吸、随机动作（打瞌睡、玩魔方、吃火锅……）、左右转向、屏幕漫游、点击 Q 弹、拖拽甩抛反弹、右键菜单点播——一百余个透明动画随时无缝衔接；还能跟随 DSH 会话事件切换工作状态动画、按档位播放余额动画 + 头顶气泡、碎碎念与对话聊天、窗口失焦时弹系统通知。可多开同屏，能脱离浏览器住上**桌面**（透明置顶小窗），也能自己添加**全新宠物种类**（pet pack）。

这不是一个普通插件，而是**完整的三件套项目**：

```
① 提示词（配方）    →  ② 素材生成链（引擎）  →  ③ 插件（成品）
AI 生成动画的配方     源视频 → 透明动画的管线    运行在 DSH 里的宠物
```

任何人 clone 本仓库，都可以**从零生成自己的桌面宠物**——换角色、换动作、换风格，全流程可复现。

---

## 本 fork 的 Git 安装

本仓库根 `package.json` 转发到 `dsh-pet/` 的同一份构建产物，支持 DSH 官方安装器的固定提交 Git 来源。维护代码仍在 `dsh-pet/`；根包的 `prepack` 使用子包已有构建与检查链，不包含提示词和视频生成工程。版本记录见 [CHANGELOG.md](CHANGELOG.md)。原作者、MIT 许可、插件配置及宠物记忆保持原归属。

```sh
dsh plugin --profile web add --save-exact github:vb2250158/dsh-pet#<40位提交>
```

## 快速开始（安装插件）

两种装法，任选一种：

- **图形化（桌面应用内）**：打开「插件管理」页，在安装框里填 `dsh-pet`，不用开终端。
- **命令行**：`dsh plugin --profile <profile> add dsh-pet`，`<profile>` 按你在用的界面填——`dsh web` 填 `web`，桌面应用（Electron 版）填 `desktop`。

**不想装 DSH？** 上游 Release 里提供三个绿色包，解压即用、不依赖 DSH 环境：Windows x64 的 `dsh-pet-win-x64.zip`（双击 `dsh-pet.exe`），Linux x64 的 `dsh-pet-linux-x64.tar.gz`（`tar -xzf` 解开后双击目录里的 `dsh-pet.desktop`，或在终端跑 `./dsh-pet.sh`），macOS（仅 Apple Silicon）的 `dsh-pet-mac-arm64.zip`（解压后双击 `dsh-pet.app`；未公证，首次打开前在终端跑 `xattr -cr dsh-pet.app`——macOS 15 起右键「打开」不再放行）。

装完**重开 DSH**（`dsh web` 用户则重启 `dsh web`）才生效——运行中的进程持有内存里的旧插件。宠物默认落在界面右上角。

前置要求、源码安装、独立模式的用法与打包、Electron 首次下载、装完会看到什么，见 **[INSTALL.md](INSTALL.md)**。

## 插件功能

只做桌宠本身，不碰 DSH 内核；能力就下面这些。

- **100+ 段动画资产**：待机、走动漫游、玩耍、工作、对话等全部表现都由视频动画驱动，按权重首尾相接，也可换成自己的素材。
- **多开与种类**：同时养多只，各自大小与位置；也能自定义宠物种类（pet pack），一类一套动画与素材。
- **三种运行形态**：DSH web 的浏览器 overlay、DSH 桌面应用的透明窗口（默认置顶）、完全不依赖 DSH 的独立模式。
- **窗口置顶**  在「全局开关」的「桌面窗口」中关闭「窗口置顶」并保存后，其他应用就能遮住桌宠。未设置时仍然置顶。Windows 唤醒或解锁后会保留这一选择。指定位置时，选点窗口仍会临时置顶。
- **Always on top**  To let other windows cover pets, turn off “Always on top” under “Desktop window” and save. Pets stay on top by default. Windows keeps this choice after wake and unlock. The position picker always appears in front.
- **显示任务栏**  Windows 10 录屏软件找不到桌宠时，在「桌面窗口」中打开「显示任务栏」并保存。按钮默认隐藏，显示按钮不会改变窗口置顶设置。
- **Show in taskbar**  If your capture app on Windows 10 cannot find a pet, turn on “Show in taskbar” under “Desktop window” and save. Taskbar buttons are hidden by default. Showing them keeps your choice of window stacking order.
- **交互与物理**：点击回应、拖拽甩抛、双击弹弓、宠物互撞，同一套物理与 Q 弹挤压手感，参数可调。
- **手机与触屏**：触屏直接拖拽甩抛，与鼠标共用同一套物理与挤压手感；手机浏览器上还能倾斜手机改变重力方向、摇一摇把宠物甩出去、碰撞时震动反馈——三项可在设置页「移动端效果」里分别关闭。传感器只在 HTTPS 或 localhost 下可用（iOS 还需点一次授权），iOS 与桌面端没有振动 API，会自动跳过。
- **碎碎念与对话**：按周期自动说一句，也能随时聊；记忆持久化、可配图、可念出来。
- **语音（说与听）**：对话回复与手动碎碎念会念出来，音色、音量与聊天、投喂、待办、通知四类开关可配；按住对话窗的话筒说一句，录音转成文字直接填进输入框。
- **余额展示**：内置常见服务商的余额 / 额度查询，按剩余额度分档播动画并弹气泡；也可以登记自己的服务商。
- **天气与位置**：右键「查询天气」查一次当前城市与天气（免 key、免配置）——优先走 [UApiPro](https://uapis.cn) 的天气接口（一次请求同时给城市与天气），不可用时回落到出口 IP 粗定位（ip-api / ipwho.is）+ Open-Meteo；气泡里给气温、体感、湿度、风速和对应天气图标；这份环境也会作为背景交给对话。
- **工作状态联动**：跟随 DSH 会话状态切档位动画，并在头顶常驻一句话。
- **待办事项**：一句话加可选到期时间，清单挂在宠物头顶；越临近到期提醒越密，由宠物说出来。
- **笔记**：右键「笔记」或鼠标停在宠物上按 `N` 打开，给待办配过程记录——Markdown 正文、分类、置顶与归档，输入停顿自动保存；待办行有笔记时显示 `📝 N`，点它直接跳到那篇。
- **睡觉**：右键「睡觉」让它睡下，点一下或右键「起来」叫醒；睡着时完全安静——随机动作、碎碎念、余额、待办与工作状态都不打扰，还会按周期说梦话；睡姿可用 `animations.sleep` 配多套（蹲着睡、趴着睡…）。
- **系统通知**：任务完成或需要确认时弹系统通知——标题是会话名（取不到就用事件名），正文写明发生了什么（完成只留回复第一句、太短就顺延，批准/提问分别以「需要批准：」「待回答：」开头）；点一下回到对应会话，DSH 窗口在后台或被别的窗口挡住时一并叫回前台（宿主自己是后台进程，直接调窗口 API 会被前台锁拒掉，所以改为重新拉起宿主自己、由单实例锁把窗口叫回来）。
- **右键菜单**：换动画、开聊、回到原位、指定位置（`G` 键，或左键选点、右键取消）、打开 DSH / 网站、重载配置。
- **吃白饭（仅网页版）**：内置玩法「吃白饭」只在浏览器端可用，桌面模式与独立模式的右键菜单里没有这一项。
- **其他**：点击音效、系统托盘与每只宠物的显示位置。

各项能力的详细说明见 **[FEATURES.md](FEATURES.md)**；配置（大小 / 位置 / 多开 / 物理 / 模型 / 人设 / 宠物种类）见 **[CONFIG.md](CONFIG.md)**。

## 🔌 对外接口（供其他插件调用）

桌宠不只自己玩，也**对外开放两条调用通道**，让别的插件或脚本能驱动它、读它的状态。

- **能做什么**：让它说一句指定的话、播一段指定动画、与它对话；读它当前说的话、工作状态、系统通知、余额，以及所在城市与当前天气
- **为什么开放**：桌宠不该只是个摆设——比如一个「女仆」插件巡检验完想说句话，就能让桌宠当它的「实体」开口；也方便任何人基于它做二次开发
- **通道一 · HTTP**：挂在 DSH 自己的 Web 服务上（前缀 `/dsh-pet-7340`，只监听本机、无鉴权），跨进程、脚本可直接调。动作类接口只回 `{ok}`，数据统一从 `GET /state` 读
- **通道二 · Cordis 服务**：客户端半侧在 DSH web 页面内注册，同页客户端插件用 `ctx.get('petApi7340')` 直接取，零网络、零端口；只在该页面实例内有效，方法与返回见 [`CORDIS.md`](CORDIS.md)

相关文件（HTTP 与 Cordis 各一套）：

- [`API.md`](API.md) —— HTTP 接口一览（每个接口一句话，功能预览）
- [`openapi.yaml`](openapi.yaml) —— 完整契约（OpenAPI 3.1，可直接导入 Swagger UI / Postman）
- [`CORDIS-API.md`](CORDIS-API.md) —— Cordis 服务一览（每个成员一句话，功能预览）
- [`CORDIS.md`](CORDIS.md) —— 对外 Cordis 服务（客户端半侧，页面内 `ctx.get('petApi7340')`，不走网络）
- [`tools/api-tester.html`](tools/api-tester.html) —— HTTP 侧示例：桌宠控制台，扮演第三方消费方，可直观试用（`node tools/api-tester.cjs` 启动）
- [`tools/cordis-probe`](tools/cordis-probe/README.md) —— Cordis 侧示例：扮演同页客户端插件，用 `ctx.get()` 消费服务

## 兼容性

- **操作系统**：Windows / Linux / macOS 三端均可运行——浏览器 overlay 与桌面模式（Electron 透明窗口）行为完全一致；Electron 按平台自动探测/下载（`electron.exe` / `Electron.app` / linux 单文件），无需手动安装
- **无头 / 无桌面环境**：支持 Linux headless 等无图形会话——桌面模式自动检测显示环境（Linux 无 `DISPLAY` / `WAYLAND_DISPLAY` 时判定无显示、跳过桌面窗口，仅日志告警），浏览器 overlay 不受影响
- **浏览器**：浏览器 overlay 兼容 **Chromium 内核（Chrome / Edge 等）与 Firefox**——透明动画依赖 VP9-Alpha webm，三者均已实测透明确认；**不支持 Safari**（macOS 不认 webm alpha，透明渲染为黑底）——macOS 用 `.mov` 素材（GitHub Release `assets-mov`），下载放入即可（见「②.5 Safari/HEVC 兼容素材」）
- **多显示器**：支持多屏环境——跨屏漫游/抛掷以各屏工作区为界，异构缩放（各屏 DPI 不同）、任务栏条带、屏幕之间空洞均正确判定（横屏 / 竖屏 / 上下叠放皆可）；设置页「锁定在当前屏幕」可让宠物（抛掷与漫游）只在当前所在那块屏内活动

## 运行效果

宠物实际运行在 DSH Web 界面中的样子：

<p>
  <img src="assets/screenshots/dsh-pet-running-1.png" width="380" alt="dsh-pet 运行效果 1" title="dsh-pet 运行效果 1">
  <img src="assets/screenshots/dsh-pet-running-2.png" width="380" alt="dsh-pet 运行效果 2" title="dsh-pet 运行效果 2">
  <img src="assets/screenshots/dsh-pet-running-3.png" width="380" alt="dsh-pet 运行效果 3" title="dsh-pet 运行效果 3">
  <img src="assets/screenshots/dsh-pet-running-4.png" width="380" alt="dsh-pet 运行效果 4" title="dsh-pet 运行效果 4">
  <img src="assets/screenshots/dsh-pet-running-5.png" width="380" alt="dsh-pet 运行效果 5" title="dsh-pet 运行效果 5">
  <img src="assets/screenshots/dsh-pet-running-6.png" width="380" alt="dsh-pet 运行效果 6" title="dsh-pet 运行效果 6">
  <img src="assets/screenshots/dsh-pet-running-7.png" width="380" alt="dsh-pet 运行效果 7" title="dsh-pet 运行效果 7">
  <img src="assets/screenshots/dsh-pet-running-8.png" width="380" alt="dsh-pet 运行效果 8" title="dsh-pet 运行效果 8">
</p>

## 效果预览

全部动画（640×360，插件实际播放用的资源）——GIF 预览存放于仓库 `dsh-pet/assets/preview/`（raw 直链渲染，文件名采用拼音便于跨平台）；完整透明视频见插件包 `dsh-pet/assets/webm/`（VP9-alpha，唯一发布格式）：

**待机 / 转向**

<p>
  <img src="dsh-pet/assets/preview/daiji-huxi-xiuxian.gif" width="160" alt="待机呼吸休闲" title="待机呼吸休闲">
  <img src="dsh-pet/assets/preview/dongzhangxiwang.gif" width="160" alt="东张西望" title="东张西望">
</p>

**移动**

<p>
  <img src="dsh-pet/assets/preview/pangxie-zoulu.gif" width="160" alt="螃蟹走路" title="螃蟹走路">
  <img src="dsh-pet/assets/preview/yuandi-piaofu-tabu.gif" width="160" alt="原地漂浮踏步" title="原地漂浮踏步">
  <img src="dsh-pet/assets/preview/yuandi-zuozhuan-benpao.gif" width="160" alt="原地左转奔跑" title="原地左转奔跑">
</p>

**小动作**

<p>
  <img src="dsh-pet/assets/preview/youxian-hengga.gif" width="160" alt="悠闲哼歌" title="悠闲哼歌">
  <img src="dsh-pet/assets/preview/chaoda-shenlanyao.gif" width="160" alt="超大伸懒腰" title="超大伸懒腰">
  <img src="dsh-pet/assets/preview/yuandi-qiaoji-zhuomian-hudong.gif" width="160" alt="原地敲击桌面互动" title="原地敲击桌面互动">
  <img src="dsh-pet/assets/preview/yuandi-zhongli-xiadun-yasuo.gif" width="160" alt="原地重力下蹲压缩" title="原地重力下蹲压缩">
  <img src="dsh-pet/assets/preview/haqian-liantian.gif" width="160" alt="哈欠连天" title="哈欠连天">
  <img src="dsh-pet/assets/preview/yuandi-xiaoqi-chenmian.gif" width="160" alt="原地小憩沉眠" title="原地小憩沉眠">
  <img src="dsh-pet/assets/preview/nvpu-quxi-liyi.gif" width="160" alt="女仆屈膝礼仪" title="女仆屈膝礼仪">
  <img src="dsh-pet/assets/preview/beixiayitiao-zhamao.gif" width="160" alt="被吓一跳" title="被吓一跳">
  <img src="dsh-pet/assets/preview/xiaofudu-yuandi-360du-xuanzhuan-zhanshi.gif" width="160" alt="小幅度原地360度旋转展示" title="小幅度原地360度旋转展示">
  <img src="dsh-pet/assets/preview/touchi-lingshi-bei-zhuazhu.gif" width="160" alt="偷吃零食被抓住" title="偷吃零食被抓住">
  <img src="dsh-pet/assets/preview/yong-jingyu-weiba-paidadi.gif" width="160" alt="用鲸鱼尾巴拍打地面" title="用鲸鱼尾巴拍打地面">
  <img src="dsh-pet/assets/preview/da-keshui-bei-jingxing.gif" width="160" alt="打瞌睡被惊醒" title="打瞌睡被惊醒">
  <img src="dsh-pet/assets/preview/zhao-jingzi.gif" width="160" alt="照镜子" title="照镜子">
  <img src="dsh-pet/assets/preview/zhengti-huanzhuang-shise.gif" width="160" alt="整体换装试色" title="整体换装试色">
  <img src="dsh-pet/assets/preview/qingkuai-jilu.gif" width="160" alt="轻快记录" title="轻快记录">
  <img src="dsh-pet/assets/preview/xie-daima.gif" width="160" alt="写代码" title="写代码">
  <img src="dsh-pet/assets/preview/yaoshan-naliang.gif" width="160" alt="摇扇纳凉" title="摇扇纳凉">
  <img src="dsh-pet/assets/preview/chenjian-shuaya.gif" width="160" alt="晨间刷牙" title="晨间刷牙">
</p>

**玩耍**

<p>
  <img src="dsh-pet/assets/preview/yuandi-zhuanxin-wan-mofang.gif" width="160" alt="原地专心玩魔方" title="原地专心玩魔方">
  <img src="dsh-pet/assets/preview/yuandi-dunxia-wan-wanju-qiche.gif" width="160" alt="原地蹲下玩玩具汽车" title="原地蹲下玩玩具汽车">
  <img src="dsh-pet/assets/preview/jingyu-tu-paopao-texiao.gif" width="160" alt="鲸鱼吐泡泡特效" title="鲸鱼吐泡泡特效">
  <img src="dsh-pet/assets/preview/yuandi-tiaoyue-zhuasui-touding-wupin.gif" width="160" alt="原地跳跃抓碎头顶物品" title="原地跳跃抓碎头顶物品">
  <img src="dsh-pet/assets/preview/wan-youxi-qijibaituai.gif" width="160" alt="玩游戏气急败坏" title="玩游戏气急败坏">
  <img src="dsh-pet/assets/preview/wan-shuiqiang.gif" width="160" alt="玩水枪" title="玩水枪">
  <img src="dsh-pet/assets/preview/xiaotiqin-yanzou.gif" width="160" alt="小提琴演奏" title="小提琴演奏">
  <img src="dsh-pet/assets/preview/lanjing-xianshi.gif" width="160" alt="蓝鲸现世" title="蓝鲸现世">
  <img src="dsh-pet/assets/preview/youya-nvpuwu.gif" width="160" alt="优雅女仆舞" title="优雅女仆舞">
  <img src="dsh-pet/assets/preview/qingkuai-yaobaiwu.gif" width="160" alt="轻快摇摆舞" title="轻快摇摆舞">
  <img src="dsh-pet/assets/preview/keai-zhaiwu.gif" width="160" alt="可爱宅舞" title="可爱宅舞">
  <img src="dsh-pet/assets/preview/chui-qiqiu.gif" width="160" alt="吹气球" title="吹气球">
  <img src="dsh-pet/assets/preview/dongwu-huanrao.gif" width="160" alt="动物环绕" title="动物环绕">
  <img src="dsh-pet/assets/preview/fang-fengzheng.gif" width="160" alt="放风筝" title="放风筝">
  <img src="dsh-pet/assets/preview/chai-liwu.gif" width="160" alt="拆礼物" title="拆礼物">
  <img src="dsh-pet/assets/preview/bian-gezi.gif" width="160" alt="变鸽子" title="变鸽子">
  <img src="dsh-pet/assets/preview/puke-moshu.gif" width="160" alt="扑克魔术" title="扑克魔术">
  <img src="dsh-pet/assets/preview/chou-tuoluo.gif" width="160" alt="抽陀螺" title="抽陀螺">
  <img src="dsh-pet/assets/preview/chui-dizi.gif" width="160" alt="吹笛子" title="吹笛子">
  <img src="dsh-pet/assets/preview/hudie-mifeng-huanrao-touding-kaihua.gif" width="160" alt="蝴蝶蜜蜂环绕头顶开花" title="蝴蝶蜜蜂环绕头顶开花">
  <img src="dsh-pet/assets/preview/lu-mao.gif" width="160" alt="撸猫" title="撸猫">
  <img src="dsh-pet/assets/preview/pingkong-shenghua.gif" width="160" alt="凭空生花" title="凭空生花">
  <img src="dsh-pet/assets/preview/qi-muma.gif" width="160" alt="骑木马" title="骑木马">
  <img src="dsh-pet/assets/preview/sanqiu-paojie.gif" width="160" alt="三球抛接" title="三球抛接">
  <img src="dsh-pet/assets/preview/ti-jianzi.gif" width="160" alt="踢毽子" title="踢毽子">
  <img src="dsh-pet/assets/preview/xiawuziqi.gif" width="160" alt="下五子棋" title="下五子棋">
  <img src="dsh-pet/assets/preview/dangqiuqian.gif" width="160" alt="荡秋千" title="荡秋千">
</p>

**吃什么**

<p>
  <img src="dsh-pet/assets/preview/chi-baifan.gif" width="160" alt="吃白饭" title="吃白饭">
  <img src="dsh-pet/assets/preview/dakou-chi-lingshi.gif" width="160" alt="大口吃零食" title="大口吃零食">
  <img src="dsh-pet/assets/preview/chi-token.gif" width="160" alt="吃Token" title="吃Token">
  <img src="dsh-pet/assets/preview/chi-zaocan.gif" width="160" alt="吃早餐" title="吃早餐">
  <img src="dsh-pet/assets/preview/chi-wucan.gif" width="160" alt="吃午餐" title="吃午餐">
  <img src="dsh-pet/assets/preview/chi-wancan.gif" width="160" alt="吃晚餐" title="吃晚餐">
  <img src="dsh-pet/assets/preview/chi-bingqilin-ronghua.gif" width="160" alt="吃冰淇淋融化" title="吃冰淇淋融化">
  <img src="dsh-pet/assets/preview/chi-dazhaxie.gif" width="160" alt="吃大闸蟹" title="吃大闸蟹">
  <img src="dsh-pet/assets/preview/chi-tanghulu.gif" width="160" alt="吃糖葫芦" title="吃糖葫芦">
  <img src="dsh-pet/assets/preview/chi-changshoumian.gif" width="160" alt="吃长寿面" title="吃长寿面">
  <img src="dsh-pet/assets/preview/chi-xigua.gif" width="160" alt="吃西瓜" title="吃西瓜">
  <img src="dsh-pet/assets/preview/shuan-huoguo.gif" width="160" alt="涮火锅" title="涮火锅">
</p>

**时节**

<p>
  <img src="dsh-pet/assets/preview/beiluoye-yanmo.gif" width="160" alt="被落叶淹没" title="被落叶淹没">
  <img src="dsh-pet/assets/preview/zhongqiu-shangyue-chi-yuebing.gif" width="160" alt="中秋赏月吃月饼" title="中秋赏月吃月饼">
  <img src="dsh-pet/assets/preview/duixueren.gif" width="160" alt="堆雪人" title="堆雪人">
  <img src="dsh-pet/assets/preview/fang-yanhua.gif" width="160" alt="放烟花" title="放烟花">
  <img src="dsh-pet/assets/preview/chi-zongzi.gif" width="160" alt="吃粽子" title="吃粽子">
  <img src="dsh-pet/assets/preview/chi-niangao.gif" width="160" alt="吃年糕" title="吃年糕">
  <img src="dsh-pet/assets/preview/chi-qingtuan.gif" width="160" alt="吃青团" title="吃青团">
  <img src="dsh-pet/assets/preview/chi-labazhou.gif" width="160" alt="吃腊八粥" title="吃腊八粥">
  <img src="dsh-pet/assets/preview/chi-chongyanggao.gif" width="160" alt="吃重阳糕" title="吃重阳糕">
  <img src="dsh-pet/assets/preview/shou-hongbao.gif" width="160" alt="收红包" title="收红包">
  <img src="dsh-pet/assets/preview/xie-fuzi.gif" width="160" alt="写福字" title="写福字">
  <img src="dsh-pet/assets/preview/chuanzhenqiqiao.gif" width="160" alt="穿针乞巧" title="穿针乞巧">
  <img src="dsh-pet/assets/preview/wu-shitou.gif" width="160" alt="舞狮头" title="舞狮头">
  <img src="dsh-pet/assets/preview/taotang-nanguadeng.gif" width="160" alt="讨糖南瓜灯" title="讨糖南瓜灯">
  <img src="dsh-pet/assets/preview/cha-zhuyu-shangju.gif" width="160" alt="插茱萸赏菊" title="插茱萸赏菊">
  <img src="dsh-pet/assets/preview/fanghedeng.gif" width="160" alt="放河灯" title="放河灯">
  <img src="dsh-pet/assets/preview/menghua-xiaoyouling.gif" width="160" alt="萌化小幽灵" title="萌化小幽灵">
  <img src="dsh-pet/assets/preview/zhuangdian-shengdanshu.gif" width="160" alt="装点圣诞树" title="装点圣诞树">
  <img src="dsh-pet/assets/preview/fang-kongmingdeng.gif" width="160" alt="放孔明灯" title="放孔明灯">
  <img src="dsh-pet/assets/preview/chitangyuan.gif" width="160" alt="吃汤圆" title="吃汤圆">
  <img src="dsh-pet/assets/preview/chijiaozi.gif" width="160" alt="吃饺子" title="吃饺子">
</p>

**文字**

<p>
  <img src="dsh-pet/assets/preview/shia-chishenme.gif" width="160" alt="是啊，吃什么" title="是啊，吃什么">
  <img src="dsh-pet/assets/preview/shendu-sikao-suisuinian.gif" width="160" alt="深度思考碎碎念" title="深度思考碎碎念">
</p>

**点击回应**

<p>
  <img src="dsh-pet/assets/preview/dianji-huiying-kaixin-yuedong.gif" width="160" alt="点击回应-开心跃动" title="点击回应-开心跃动">
  <img src="dsh-pet/assets/preview/dianji-huiying-haixiu-jingya.gif" width="160" alt="点击回应-害羞惊讶" title="点击回应-害羞惊讶">
  <img src="dsh-pet/assets/preview/dianji-huiying-aojiao-shengqi-ceshen-zhanshi.gif" width="160" alt="点击回应-傲娇生气" title="点击回应-傲娇生气">
  <img src="dsh-pet/assets/preview/dianji-huiying-naoyang-gegexiao.gif" width="160" alt="点击回应-挠痒咯咯笑" title="点击回应-挠痒咯咯笑">
  <img src="dsh-pet/assets/preview/dianji-huiying-yuanqi-huishou.gif" width="160" alt="点击回应-元气挥手" title="点击回应-元气挥手">
</p>

**拖拽**

<p>
  <img src="dsh-pet/assets/preview/beishubiao-tuozhuai-xuankong-fankui.gif" width="160" alt="被鼠标拖拽悬空反馈" title="被鼠标拖拽悬空反馈">
</p>

**余额事件**（按余额已用百分比分档，满格 → 告急 → 耗尽）

<p>
  <img src="dsh-pet/assets/preview/qian-dai-man-yi.gif" width="160" alt="余额-钱袋满溢" title="余额-钱袋满溢">
  <img src="dsh-pet/assets/preview/jin-dai-ding-dang.gif" width="160" alt="余额-金袋叮当" title="余额-金袋叮当">
  <img src="dsh-pet/assets/preview/qian-dai-ru-chang.gif" width="160" alt="余额-钱袋如常" title="余额-钱袋如常">
  <img src="dsh-pet/assets/preview/shu-jin-zhou-mei.gif" width="160" alt="余额-数金皱眉" title="余额-数金皱眉">
  <img src="dsh-pet/assets/preview/dai-kong-ru-xi.gif" width="160" alt="余额-袋空如洗" title="余额-袋空如洗">
  <img src="dsh-pet/assets/preview/fen-wen-bu-sheng.gif" width="160" alt="余额-分文不剩" title="余额-分文不剩">
</p>

**碎碎念说话动画**（碎碎念 / 对话回复触发，随机抽 1 段）

<p>
  <img src="dsh-pet/assets/preview/suisuinian-cazhuo-suisuinian.gif" width="160" alt="碎碎念-擦桌碎碎念" title="碎碎念-擦桌碎碎念">
  <img src="dsh-pet/assets/preview/suisuinian-fadai-suisuinian.gif" width="160" alt="碎碎念-发呆碎碎念" title="碎碎念-发呆碎碎念">
  <img src="dsh-pet/assets/preview/suisuinian-duiping-suisuinian.gif" width="160" alt="碎碎念-对屏碎碎念" title="碎碎念-对屏碎碎念">
</p>

**工作状态动画**（跟随 DSH 会话事件，六档：思考 / 工作 / 整理 / 等待 / 成功 / 出错）

<p>
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-sikao-maopao.gif" width="160" alt="工作状态-思考冒泡" title="工作状态-思考冒泡">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-manglu-dianan.gif" width="160" alt="工作状态-忙碌点按" title="工作状态-忙碌点按">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-qingdian-guidang.gif" width="160" alt="工作状态-清点归档" title="工作状态-清点归档">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-yuandi-duobu-zhangwang.gif" width="160" alt="工作状态-原地踱步张望" title="工作状态-原地踱步张望">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-queyue-qingzhu.gif" width="160" alt="工作状态-雀跃庆祝" title="工作状态-雀跃庆祝">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-chuitou-tanqi-maohan.gif" width="160" alt="工作状态-垂头叹气冒汗" title="工作状态-垂头叹气冒汗">
</p>

**睡觉**（右键「睡觉」或鼠标停上去按 `S`；睡着时点一下叫醒）

<p>
  <img src="dsh-pet/assets/preview/shuijiao-kaishi.gif" width="160" alt="睡觉-开始" title="睡觉-开始">
  <img src="dsh-pet/assets/preview/shuijiao-xunhuan.gif" width="160" alt="睡觉-循环" title="睡觉-循环">
  <img src="dsh-pet/assets/preview/shuijiao-qilai.gif" width="160" alt="睡觉-起来" title="睡觉-起来">
</p>

> 注：动画为透明背景；GIF 预览中透明部分显示为页面底色，实际 webm 播放为透明。

## 从零生成你自己的宠物

AI 提示词 → 绿幕视频 → 透明动画 → 插件，换角色、换动作、换风格，全流程可复现。

完整步骤见 **[MAKE-YOUR-OWN-PET.md](MAKE-YOUR-OWN-PET.md)**（提示词配方、素材链、Safari 兼容、发布）。

## 项目结构

只列代码与发布相关目录；素材链的 video / scripts / step / pr 见 [MAKE-YOUR-OWN-PET.md](MAKE-YOUR-OWN-PET.md) 的 ② 章节（gitignore 的本地目录不列）：

```
├── README.md  INSTALL.md  FEATURES.md  MAKE-YOUR-OWN-PET.md  CONFIG.md  API.md  CORDIS.md  openapi.yaml   # 说明 / 安装 / 功能详解 / 宠物制作指南 / 配置 / HTTP 接口 / Cordis 服务 / OpenAPI 规范
├── prompts/           # ① 动画生成提示词配方（绿幕规范 + 按秒分解）
├── assets/            # 仓库展示用截图
├── tools/             # 开发工具：API 调试页、cordis-probe mock 服务商、DPI 探针
├── .github/workflows/ # CI：Safari/HEVC 转码流水线（macOS runner，手动触发 → 发布 assets-mov Release）
├── dsh-pet/           # ③ 插件（可独立 npm 发布）
│   ├── src/
│   │   ├── host/       # 宿主半侧：配置 / 路由 / 余额 / 工作状态
│   │   ├── client/     # 浏览器半侧：宠物渲染 / 动画链 / 设置页
│   │   ├── shared/     # 双端共用纯逻辑（物理 / 菜单 / 取数）
│   │   └── standalone/ # 独立模式 CLI（不依赖 DSH 直接跑桌宠）
│   ├── lib/            # 构建产物（npm run build 生成，不入库）
│   ├── runtime/        # 桌面模式运行壳（Electron 透明窗）
│   ├── assets/         # webm 动画 / preview GIF / 字体 / 图标 / config.jsonc 默认配置
│   └── scripts/        # 构建、发布与开发脚本
└── LICENSE             # MIT
```

## 相关项目

- [上游数据看板](https://pet.lxpavilion.top) 由原仓库部署。
- [aipets](https://github.com/kallen-noelle/aipets) 是另一款桌面宠物项目，支持多角色和模型驱动动作。

## 致谢

- **[UApiPro](https://uapis.cn)** —— 免费公共 API 平台，本项目「查询天气」的天气与城市数据优先由它提供（[天气接口文档](https://uapis.cn/docs/api-reference/get-misc-weather)）。100+ 接口共用同一域名与同一份 OpenAPI 规范，多数接口无需注册即可调用。

## 💬 反馈与发版节奏

欢迎提 [issue](https://github.com/PC2005-cloud/dsh-pet/issues) 与 PR——bug、体验问题随时反馈。**新功能请先开 issue** 说明使用场景，确认后再动手，不要在确认前直接提交实现 PR。这个插件专注桌宠与 DSH 本身，偏离太远的需求一般不会做。动手前也请先翻一眼 [提交记录](https://github.com/PC2005-cloud/dsh-pet/commits/main)，确认不是已经修掉的同款问题（有些问题可能已经在 `main` 上修好了，只是还没发版）。

- **小修不单独发版**：不影响使用的小 bug 与优化会**累计**到下一个版本一起发，避免版本更迭过于频繁。所以「`main` 上已经修了」不等于「你装的这版已经包含」——`latest` 没更新时，以 `main` 的提交记录为准。
- **想立刻用上未发布的修复**：按 [INSTALL.md](INSTALL.md) 的「从源码安装」把插件指向本地仓库即可；注意**宿主半侧**的代码改动要**重开 DSH** 才生效（浏览器半侧刷新页面即可）。
- **报 bug 时请带上**：插件版本、`dsh` 版本、操作系统、复现步骤（有日志或截图更好）。

## 许可

- 代码：MIT
- 素材（动画/提示词/源视频）：允许开源使用，**禁止商用**
- **二次创作（二创）约定**：基于本项目的衍生 / 改版 / 换皮作品，在 **GitHub 仓库、产品官网等公开渠道**上须附上原作者 GitHub 地址：<https://github.com/PC2005-cloud/dsh-pet>
- **形象出处**：宠物形象为社区二创的 DeepSeek「大肥鱼」（鲸鱼娘），**非 DeepSeek 官方形象**；原型「溟月」出自 B 站 [@上善无形](https://space.bilibili.com/4456176)，DeepSeek 版（女仆鲸鱼娘）设计出自 B 站 [@ZipZipPipe](https://space.bilibili.com/4168597)
- **形象授权**：[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)（署名 · 非商业 · 相同方式共享），[声明原文](https://www.bilibili.com/opus/1247156596114456581)：「大肥鱼是遵守CC BY-NC-SA 4.0协议的形象，不可以以任何形式商业化。若您非常喜爱该形象，希望其拥有实体，您可以自行定制。」

## 界面语言

插件列表中的名称和描述随 DSH 的中文、英文语言设置切换。

## Maintenance fork.8

Synced the seven upstream commits after c253868 through 6e4735a. The shared menu closes a sibling submenu when a leaf is hovered, the shared alpha correction defaults off, and Host log timestamps include the local offset. Helper positioning and pointer-leave fixes are retained in the shipped JavaScript. Existing fork personality, memory, screenshot and activity lifecycle behavior is preserved.

### Maintenance fork.9

Synced upstream f7e5315. The shipped Windows pet helper asynchronously verifies its cached primary-display scale and rebuilds its windows when the scale changes. Existing Host/Client behavior and fork activity lifecycle remain as validated in fork.8. The four helper files are shipped JavaScript and require no desktop package build.

### Maintenance fork.10

Synced upstream d31d960. Static `/pic` requests now prefer user-owned picture files before packaged assets, using the same relative-path guard. Plugin upgrades preserve those user overrides.
