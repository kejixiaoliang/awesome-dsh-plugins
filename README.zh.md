<div align="center">

# 🐋 Awesome DeepSeek Harness Plugins

**DeepSeek Harness（`dsh`）插件精选目录：14 类 444 个插件，每条附 ⭐ star 与 `dsh plugin add` 安装命令。双语（英文主 + 中文）、机器可读数据、自动同步 CI。**

![plugins](https://img.shields.io/badge/plugins-444-blue) ![categories](https://img.shields.io/badge/categories-14-blue) ![license](https://img.shields.io/badge/license-MIT-green) ![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen)

**中文** · [English](README.md)

[快速开始](#快速开始) · [热门插件](#热门插件) · [分类目录](#分类目录) · [全部插件](#全部插件) · [总索引](INDEX.md) · [贡献](CONTRIBUTING.md)

</div>

---

## 🧭 这是什么

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 是 DeepSeek 开源的 agent harness——既是可直接运行的 Coding Agent，底层又是一套「**一切皆插件**」的框架：模型、工具、沙箱、会话存储、UI、乃至 Agent Loop 本身都是插件。

本仓库是一个**社区维护的插件索引**，只做一件事：**把散落在 GitHub 上的 DSH 插件按分类整理好，让你直接在仓库里浏览、点击跳转到对应仓库**。不做站点、不做运行时，纯粹是一份可读、可跳转、可贡献的目录。

- ✅ 官方安装：`dsh plugin --profile <name> add <pkg>`（转发 pnpm，支持 npm / git / tarball）
- ✅ 官方发现渠道：npm + GitHub [`dsh-plugin`](https://github.com/topics/dsh-plugin) topic（**无官方内置市场**）

## ✨ 为什么选这个目录

已经有多个 `awesome-dsh-*` 列表，本目录的不同在于：

- **14 个手选自研分类**，边界清晰（见 [分类定义](docs/taxonomy.md)），不是一锅乱炖
- **每条附 star + 安装命令**，一眼判断热度、一键安装
- **双语**（英文主 + 中文），一键切换
- **README 内折叠浏览**，不用跳转就能看完全部分类
- **机器可读数据**（[web/data.js](web/data.js)）+ 生成脚本 + 自动同步 CI

## ⚡ 快速开始

三种用法，任选其一：

1. **浏览**：展开下方任意分类（或点进分类文件），每条插件点链接直达 GitHub 仓库。
2. **搜索**：在仓库页按 `t`（或 `Ctrl+F`）搜关键词，如 `mcp`、`记忆`、`TUI`、`飞书`、`多Agent`。
3. **机器消费**：直接读 [`web/data.js`](web/data.js)（由 14 类清单生成，说明见 [web/README.md](web/README.md)）。

## 🔥 热门插件

按 GitHub star 排序的社区热门：

<!-- hot:start -->

| # | 插件 | 描述 | ⭐ |
|---|---|---|---|
| 🥇 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 官方核心仓库：「一切皆插件」，Cordis 驱动 | 291321 |
| 🥈 | [dsh-mole (Mole)](https://github.com/tw93/Mole) | Mole 官方 DSH 磁盘清理技能，支持占用分析、清理预览及健康状态（星数为整个 Mole 仓库）。 涉及磁盘清理，仅在确认预览后执行。 | 77344 |
| 🥉 | [deepseek-harness-desktop](https://github.com/anywhere-labs/deepseek-harness-desktop) | 现代化 DeepSeek Harness 桌面端体验 | 37339 |
| 4 | [awesome-dsh-plugin/awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) | 社区精选列表（105 插件 + 站点 + 徽章） | 26265 |
| 5 | [dsh-desktop](https://github.com/dataelement/dsh-desktop) | 跨平台桌面应用 | 19385 |
| 6 | [dsh-market](https://github.com/dsh-market/dsh-market) | DSH 可视化插件市场：浏览/搜索/一键安装 | 14226 |
| 7 | [dsh-web-ui](https://github.com/zhu1090093659/dsh-web-ui) | DSH Web UI 插件与皮肤集合：任务看板、Git 图谱、右侧面板、移动端远程、皮肤中心 | 10747 |
| 8 | [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | Claude Code 风格全屏交互终端：像素鲸鱼顶栏、流式思考展开、双击 Esc 回滚、上下文/TPS 仪表 | 8732 |
| 9 | [deepseek-ai/awesome-deepseek-agent](https://github.com/deepseek-ai/awesome-deepseek-agent) | 官方 Agent 精选列表 | 6510 |
| 10 | [dsh-context](https://github.com/bowenliang123/dsh-context) | 上下文洞察面板：展示模型上下文窗口的构成与演化 | 5666 |

<!-- hot:end -->

## 📊 统计

| 指标 | 数值 |
|---|---|
| 收录插件条目 | **444** 条（去重后 444 个插件） |
| 分类 | **14** 个一级分类 |
| 生态规模参考 | topic `dsh-plugin` 约 3300+ 仓库 · 兼容雷达追踪 286+ |

## 🗂 分类目录

<!-- catindex:start -->

| # | 分类 | 插件数 | 说明 |
|---|---|---|---|
| 1 | [🛠️ 工具类 Tools](plugins/tools.md) | 40 | 确定性工具集、git、测试、安全删除等 |
| 2 | [🧩 技能类 Skills](plugins/skills.md) | 22 | 工程纪律、技能迁移、书转技能等 |
| 3 | [🔌 MCP 接入](plugins/mcp.md) | 11 | MCP 服务器管理、webfetch、视觉 MCP 等 |
| 4 | [🎨 Web UI / 皮肤 / 主题](plugins/ui-themes.md) | 68 | 皮肤、主题、生成式 UI、输入增强等 |
| 5 | [🖥️ 桌面端 / TUI / 移动端](plugins/desktop-tui-mobile.md) | 24 | 桌面壳、终端 TUI、移动端、桌宠等 |
| 6 | [🤖 Agent 编排 / 多 Agent](plugins/agent-orchestration.md) | 22 | 多 Agent 团队、工作流、跨会话消息等 |
| 7 | [🧠 上下文 / 记忆](plugins/context-memory.md) | 47 | 长期记忆、上下文压缩/审计、蒸馏等 |
| 8 | [👁️ 多模态 / 视觉](plugins/multimodal.md) | 20 | 视觉工具箱、OCR、截图对比、电脑控制等 |
| 9 | [🔁 工作流 / 自动化](plugins/workflow-automation.md) | 36 | 深度研究、定时任务、条件唤醒等 |
| 10 | [📡 通知 / 渠道 / 远程](plugins/notifications-channels.md) | 24 | Telegram/微信/飞书机器人、SSH 等 |
| 11 | [🌐 浏览器 / 搜索](plugins/browser-search.md) | 21 | 浏览器操控、网页抓取、搜索提供方等 |
| 12 | [🏗️ 基础设施 / 插件管理 / 开发工具](plugins/infrastructure-dev.md) | 59 | 插件管理器、健康检查、沙箱、遥测等 |
| 13 | [🎮 娱乐 / 其他](plugins/fun-other.md) | 40 | 小游戏、桌宠、股票、教学、设计等 |
| 14 | [🏛️ 官方核心与元项目](plugins/official-meta.md) | 10 | 核心仓库、awesome 列表、兼容雷达、hub |

<!-- catindex:end -->

## 📚 全部插件

展开任意分类即可在当前页面浏览该分类下的所有插件，无需跳转。

<!-- categories:start -->

<details>
<summary>🛠️ 工具类 Tools · 40</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-toolkit](https://github.com/omdsh-dev/dsh-toolkit) | 33 | 零依赖工具十件套（time/encoding/json/calculator/csv/regex/markdown/diff/stat/schema）一键安装 | `dsh plugin add @deepseek-ai/dsh-toolkit` |
| [dsh-tool-calculator](https://github.com/omdsh-dev/dsh-tool-calculator) | 8 | 安全的数学表达式求值器，零依赖递归下降解析器 | `dsh plugin add @deepseek-ai/dsh-tool-calculator` |
| [dsh-tool-csv](https://github.com/omdsh-dev/dsh-tool-csv) | 3 | CSV 解析/查询/统计/转换（RFC 4180） | `dsh plugin add @deepseek-ai/dsh-tool-csv` |
| [dsh-tool-diff](https://github.com/omdsh-dev/dsh-tool-diff) | 2 | 文本/JSON/CSV/Markdown 结构化比较与 unified diff | `dsh plugin add @deepseek-ai/dsh-tool-diff` |
| [dsh-tool-encoding](https://github.com/omdsh-dev/dsh-tool-encoding) | 3 | base64/url/hex 编解码、常用哈希、UUID 生成 | `dsh plugin add @deepseek-ai/dsh-tool-encoding` |
| [dsh-tool-json](https://github.com/omdsh-dev/dsh-tool-json) | 2 | JMESPath 子集 JSON 查询 | `dsh plugin add @deepseek-ai/dsh-tool-json` |
| [dsh-tool-markdown](https://github.com/omdsh-dev/dsh-tool-markdown) | 3 | HTML↔Markdown 转换、GFM 表格规范化、目录生成 | `dsh plugin add @deepseek-ai/dsh-tool-markdown` |
| [dsh-tool-regex](https://github.com/omdsh-dev/dsh-tool-regex) | 2 | 正则测试/提取/安全替换/静态解释（不执行代码） | `dsh plugin add @deepseek-ai/dsh-tool-regex` |
| [dsh-tool-schema](https://github.com/omdsh-dev/dsh-tool-schema) | 2 | JSON Schema 验证：validate/paths/explain/normalize | `dsh plugin add @deepseek-ai/dsh-tool-schema` |
| [dsh-tool-stat](https://github.com/omdsh-dev/dsh-tool-stat) | 5 | 描述统计/百分位数/频数分布/相关性 | `dsh plugin add @deepseek-ai/dsh-tool-stat` |
| [dsh-tool-time](https://github.com/omdsh-dev/dsh-tool-time) | 3 | 严格 ISO 8601 解析、IANA 时区、UTC 日历运算 | `dsh plugin add @deepseek-ai/dsh-tool-time` |
| [dsh-tool-git](https://github.com/lxj808624/dsh-tool-git) | 5 | 结构化 Git 工具（status/diff/log/branch/stage/commit/stash/show）+ 危险命令守卫 | `dsh plugin add dsh-tool-git` |
| [dsh-security-scan](https://github.com/ben7am1n/dsh-security-scan) |  | 密钥/危险模式扫描（API key/token/私钥脱敏，零依赖） | `dsh plugin add dsh-security-scan` |
| [dsh-tool-search](https://github.com/vibeinging/dsh-tool-search) | 1 | 按 agent 的按需工具发现 + 渐进式 schema 披露 | `dsh plugin add @deepseek-ai/dsh-tool-search` |
| [dsh-custom-tool](https://github.com/omdsh-dev/dsh-custom-tool) | 23 | 用 Monaco 编辑器创建/管理沙箱化自定义 JS 工具 | `dsh plugin add dsh-custom-tool` |
| [dsh-bash-encoding](https://github.com/lhh010/dsh-bash-encoding) | 9 | 自动识别并解码 Bash 输出编码（UTF-16LE/UTF-8/GBK），修中文乱码 |  |
| [dsh-at-file](https://github.com/omdsh-dev/dsh-at-file) | 581 | Codex 风格 `@file` 文件引用，输入框里直接搜索并引用工作区文件 | `dsh plugin add dsh-at-file` |
| [dsh-wikilink](https://github.com/zhaoscsc/dsh-wikilink) | 2 | Obsidian 风格 `[[wikilink]]` 提及：模糊搜索笔记标题并附加内容 | `dsh plugin add dsh-wikilink` |
| [dsh-safe-delete](https://github.com/Qintsg/dsh-safe-delete) | 1 | 安全删除：移入回收站/暂存区而非永久删除，支持恢复（已归档，仅供参考） |  |
| [dsh-bisect-debug](https://github.com/PangYiMing/dsh-bisect-debug) | 1 | 二分法定位 bug 根因（代码/边界/commit） | `dsh plugin add dsh-bisect-debug` |
| [dsh-payload-capture](https://github.com/Moeblack/dsh-payload-capture) |  | 捕捉每次上行模型 API payload 落盘 JSON（调试/可观测） | `dsh plugin add dsh-payload-capture` |
| [dsh-data-agent](https://github.com/omdsh-dev/dsh-data-agent) | 160 | 让 AI 帮你连数据库、写 SQL | `dsh plugin add @deepseek-ai/dsh-data-agent` |
| [dsh-plugin-interpreters](https://github.com/HuanLinOTO/dsh-plugin-interpreters) | 11 | 暴露 run_python / run_node 工具，可配置解释器路径 | `dsh plugin add @huanlin/dsh-plugin-interpreters` |
| [dsh-cowork](https://github.com/Jesse-njx/dsh-cowork) | 4 | doc_read/doc_write：以有界、单元格寻址方式读写 xlsx/pdf/docx/pptx/ipynb |  |
| [dsh-plugin-mineru](https://github.com/HuanLinOTO/dsh-plugin-mineru) | 52 | 向模型暴露 MineRU 文档解析工具 | `dsh plugin add @huanlin/dsh-plugin-mineru` |
| [dsh-plugin-sleep](https://github.com/HuanLinOTO/dsh-plugin-sleep) | 9 | 暴露单个 `sleep` 工具，让模型按需暂停（支持取消） | `dsh plugin add @huanlin/dsh-plugin-sleep` |
| [dsh-port-guard](https://github.com/PangYiMing/dsh-port-guard) |  | 端口占用处置（复用/切换/精确 kill） | `dsh plugin add dsh-port-guard` |
| [dsh-scout](https://github.com/omdsh-dev/dsh-scout) | 1 | 只读环境探测：运行环境/版本/资源/端口/服务/硬件/工作区 | `dsh plugin add @deepseek-ai/dsh-tool-scout` |
| [dsh-nuke-plugin](https://github.com/beijingwahw/dsh-nuke-plugin) | 2 | 事务化强力卸载引擎：每个破坏性动作走 validate/preview/execute/undo 四段式 + Saga 回滚，WAL 崩溃自恢复、hash chain 审计链、硬链接去重、贝叶斯先知推演成功率；回收区代替物理删除（可恢复） | `dsh plugin add github:beijingwahw/dsh-nuke-plugin` |
| [dsh-qingagent](https://github.com/void2anything/dsh-qingagent) | 2 | 把开源 AI 写作客户端青简（QingAgent）接进 DSH：对话里起草改稿，右侧宣纸面板排版渲染（mermaid/drawio/表格/KaTeX），每处修改先摆在纸上供审阅、提交才落稿，10 个工具；需本机运行青简桌面客户端 | `dsh plugin add dsh-qingagent` |
| [dsh-webdav-server](https://github.com/weibaohui/dsh-webdav-server) | 1 | WebDAV 服务器：把一个共享目录变成 Windows/macOS/Linux 都能挂载成本地磁盘的 WebDAV 服务，令牌认证、可选只读、目录/端口/令牌全可配，设置页自带三平台挂载指南 | `dsh plugin add @weibaohui/dsh-webdav-server` |
| [dsh-file-share](https://github.com/weibaohui/dsh-file-share) | 1 | 会话工作区文件管理：在对话区加「文件」tab，浏览当前会话工作区的目录树并就地管理（上传/下载/新建文件夹/改名/删除/搜索），文件可 @ 进对话框给 agent 处理 | `dsh plugin add @weibaohui/dsh-file-share` |
| [dsh-dashboard](https://github.com/weibaohui/dsh-dashboard) | 3 | 使用量仪表盘：离线扫描会话日志，统计每日/每周/每月 token、估算费用、模型/工具/技能/命令榜、输出速度、工作时段与质量指标；gridstack+ECharts 卡片可拖拽编排，支持自定义公式与 AI 编排（提示词往返导入） | `dsh plugin add @weibaohui/dsh-dashboard` |
| [dsh-favorites](https://github.com/weibaohui/dsh-favorites) | 2 | 会话收藏夹：文件夹、备注、继续会话及分支关系管理。 | `dsh plugin --profile web add @weibaohui/dsh-favorites` |
| [dsh-model-priority](https://github.com/mengge237/dsh-model-priority) | 1 | 调整模型列表的显示优先级和顺序。 | `dsh plugin --profile web add github:mengge237/dsh-model-priority` |
| [dsh-atlas](https://github.com/jameswatt139240-crypto/dsh-ATLAS) |  | 输入框 @ 引用文件行范围、技能、插件和仓库，预估引用 Token。 | `dsh plugin --profile web add github:jameswatt139240-crypto/dsh-ATLAS` |
| [artifact-space](https://github.com/majestyjun/artifact-space) |  | Agent 产物的集中查看与管理。 | `dsh plugin add @xxjxx/artifact-space` |
| [dsh-cbm-autorefresh](https://github.com/xingbei437/dsh-cbm-autorefresh) |  | CBM 自动刷新工具。 |  |
| [gis-workbench](https://github.com/yinchuanqi/gis-workbench) | 3 | 基于 MapLibre GL JS 的 GIS 工作台。 | `dsh plugin --profile web add @focus-daima/gis-workbench@0.9.14` |
| [dsh-session-delete](https://github.com/GTilor/dsh-session-delete) | 2 | DSH 会话删除管理。 涉及永久删除会话，操作前备份。 |  |

</details>

<details>
<summary>🧩 技能类 Skills · 22</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-review-skills](https://github.com/ben7am1n/dsh-review-skills) | 1 | 工程纪律技能包：code-review/simplify/plan-then-execute/test-first/resolve-conflict | `dsh plugin add dsh-review-skills` |
| [dsh-skillport](https://github.com/Jesse-njx/dsh-skillport) | 7 | 把已有 Agent Skills（Claude/Codex/Cursor/Gemini 的 SKILL.md）带进 DSH，渐进式索引 + 按需加载 | `dsh plugin add @dsh-skillport/bundle` |
| [dsh-find-skill](https://github.com/Moximxxx/dsh-find-skill) | 4 | 桥接 vercel-labs/skills 生态：LLM 驱动技能搜索/安装/生命周期管理 | `dsh plugin add dsh-find-skill` |
| [dsh-plugin-skills](https://github.com/omdsh-dev/dsh-plugin-skills) | 15 | 构建与测试 DSH 插件的 Agent 技能（脚手架到测试分层） |  |
| [dsh-book2skill](https://github.com/omdsh-dev/dsh-book2skill) | 3 | 五阶段「书→技能」长任务（抓取→解析→理解→生成→安装）+ 3 个人工关卡 | `dsh plugin add dsh-book2skill` |
| [dsh-superpowers](https://github.com/codeAnqiang-ma/dsh-superpowers) | 14 | Superpowers（obra/superpowers）作为 DSH 插件：方法论技能 + 会话引导 | `dsh plugin add dsh-superpowers` |
| [dsh-plugin-code-review](https://github.com/YYTbit/dsh-plugin-code-review) | 1 | 结构化代码审查技能（YYTbit 系列） | `dsh plugin add dsh-plugin-code-review` |
| [dsh-review-loop](https://github.com/wuxiangru915/dsh-review-loop) | 1 | 增量 diff 审查：checkpoint 队列 + Web 面板 + 审查意见注入 agent | `dsh plugin add @dsh-plugin/dsh-review-loop` |
| [dsh-plugin-claude-bridge](https://github.com/YYTbit/dsh-plugin-claude-bridge) | 8 | 把 Claude Code 记忆/技能/配置桥接进 DSH | `dsh plugin add dsh-plugin-claude-bridge` |
| [dsh-plugin-codex-bridge](https://github.com/YYTbit/dsh-plugin-codex-bridge) | 2 | 把 Codex skills/config 桥接进 DSH | `dsh plugin add dsh-plugin-codex-bridge` |
| [dsh-plugin-opencode-bridge](https://github.com/YYTbit/dsh-plugin-opencode-bridge) | 4 | 把 OpenCode skills/config 桥接进 DSH | `dsh plugin add dsh-plugin-opencode-bridge` |
| [dsh-plugin-pi-bridge](https://github.com/YYTbit/dsh-plugin-pi-bridge) | 2 | 把 pi skills/config 桥接进 DSH | `dsh plugin add dsh-plugin-pi-bridge` |
| [Code2Skill](https://github.com/leechen298/Code2Skill) | 13 | 从现有代码生成 Function、MCP、Agent Skill 和离线测试包，并作为可安装的 DSH Bundle 分发 | `dsh plugin add github:leechen298/Code2Skill#v1.1.3` |
| [dsh-reverse-skill](https://github.com/dhicoc/dsh-reverse-skill) | 512 | 逆向工程、授权渗透测试与安全研究技能路由包（85 个 SKILL.md，仅限授权测试） | `dsh plugin add github:dhicoc/dsh-reverse-skill` |
| [dsh-find-plugins](https://github.com/Nagi-ovo/dsh-find-plugins) | 183 | 帮 DSH 搜索、安装并验证 GitHub 插件的 Skill | `dsh plugin add github:Nagi-ovo/dsh-find-plugins` |
| [forkprobe](https://github.com/Jayden-X-L/forkprobe) | 75 | 同一任务对比多个 skill 并选出最优 | `dsh plugin add github:Jayden-X-L/forkprobe` |
| [dsh-amphoreus](https://github.com/xi-kari/dsh-amphoreus) | 6 | 把 δ-me13（翁法罗斯）13 张角色技能卡变成席位工作区：逐席主题与壁纸、首轮注入技能卡、对话表情、每席记忆与预设、Alt+数字切席、派发与移交总览画布；技能套件从本地目录读取，不随插件打包 | `dsh plugin add dsh-amphoreus` |
| [skills-management](https://github.com/weibaohui/skills-management) | 46 | 技能市场：一个页面管理本机所有 coding agent 的技能，一键收编进 DSH 用户库；内置 6600+ 技能市场，支持注入开销（≈token）统计与模型可见性治理 | `dsh plugin add @weibaohui/skills-management` |
| [omni-learning-anything](https://github.com/ShawnRen57/omni-learning-anything) | 3 | 生成个性化学习计划与图文每日课程的 Agent Skill，支持 DSH 原生技能目录。 |  |
| [dsh-skills-tools](https://github.com/hxlog/dsh-skills-tools) | 1 | DSH 技能管理工具。 | `dsh plugin add dsh-skills-tools` |
| [dsh-skill-starter](https://github.com/ymck-x/dsh-skill-starter) | 2 | 基础技能与中文工程流程技能管理。 | `dsh plugin --profile desktop add dsh-skill-starter` |
| [dsh-mole (Mole)](https://github.com/tw93/Mole) | 77344 | Mole 官方 DSH 磁盘清理技能，支持占用分析、清理预览及健康状态（星数为整个 Mole 仓库）。 涉及磁盘清理，仅在确认预览后执行。 |  |

</details>

<details>
<summary>🔌 MCP 接入 · 11</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-mcp-proxy](https://github.com/ben7am1n/dsh-mcp-proxy) |  | 省上下文的惰性 MCP 访问 | `dsh plugin add dsh-mcp-proxy` |
| [deepseek-harness-plugin-mcp](https://github.com/bobleer/deepseek-harness-plugin-mcp) | 2 | 让任意 agent 发现/安装/运行 DSH 插件的 MCP server | `dsh plugin add deepseek-harness-plugin-mcp` |
| [dsh-webfetch](https://github.com/withlovehub/dsh-webfetch) | 2 | 零依赖 webfetch MCP server（干净文本/markdown/HTML/JSON，robots.txt 合规，SSRF 防护） |  |
| [dsh-search-mcp](https://github.com/gxpppp/dsh-search-mcp) | 10 | 用搜索 MCP（Tavily/Brave/Exa/Perplexity/DuckDuckGo）替换内置搜索 | `dsh plugin add dsh-search-mcp` |
| [dsh-oauth-mcp-client](https://github.com/springbrand-lab/dsh-oauth-mcp-client) | 8 | 连接支持 OAuth 2.1 的 Streamable HTTP MCP 服务 |  |
| [shadow-vision](https://github.com/WardLu/shadow-vision) | 1 | 开源 MCP 视觉 server，给纯文本 LLM 图片理解/OCR/UI 检查 |  |
| [mcp-bridge](https://github.com/WongJingGitt/mcp-bridge) | 46 | MCP 浏览器桥接，让网页端 AI 调用 MCP 工具 |  |
| [dsh-acp-for-bitfun](https://github.com/bobleer/dsh-acp-for-bitfun) | 10 | BitFun 与 DSH 的 ACP 交互对接 | `dsh plugin add dsh-acp-for-bitfun` |
| [dsh-mcp-skills-board](https://github.com/JasperPengC/dsh-mcp-skills-board) | 3 | 集中管理 DSH 的 MCP 与技能。 | `dsh plugin --profile desktop add dsh-mcp-skills-board` |
| [callai-seo-mcp](https://github.com/hanshengcc/callai-seo-mcp) | 1 | SEO 相关 MCP 工具。 | `dsh plugin --profile web add @callaiapi/seo` |
| [dsh-mcp-station](https://github.com/WilShi/dsh-mcp-station) |  | 聚合 MCP 市场与管理入口。 第三方插件安装前请审查来源。 |  |

</details>

<details>
<summary>🎨 Web UI / 皮肤 / 主题 · 68</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-skins](https://github.com/Moeblack/dsh-skins) | 2 | Web UI 皮肤合集（含 harbor 夕港黄昏皮肤） | `dsh plugin add @dsh-external/dsh-web-skins` |
| [dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale) | 3171 | DSH Web 鲸鱼娘皮肤系列（深海女仆工坊） |  |
| [dsh-qq2006](https://github.com/LaplaceYoung/dsh-qq2006) | 34 | QQ2006 复古皮肤 |  |
| [dsh-deepcel](https://github.com/Small-tailqwq/dsh-deepcel) | 17 | 模仿 Excel 的皮肤 |  |
| [dsh-tonghuashun](https://github.com/AdamPlatin123/dsh-tonghuashun) | 3 | 同花顺行情终端风格皮肤 + 代码量 K 线面板 |  |
| [dsh-plugin-colorscheme](https://github.com/Civitasv/dsh-plugin-colorscheme) | 1 | 配色方案插件 |  |
| [dsh-custom-css](https://github.com/AnacondaKC/dsh-custom-css) | 2 | 自定义 CSS | `dsh plugin add dsh-custom-css` |
| [dsh-web-background](https://github.com/BruceWu1126/dsh-web-background) | 1 | Web UI 背景自定义 |  |
| [dsh-plugin-background](https://github.com/gameswu/dsh-plugin-background) | 10 | Web UI 壁纸自定义 |  |
| [dsh-chat-width](https://github.com/chen-001/dsh-chat-width) | 6 | 调整回复宽度（终端宽度感知） |  |
| [deepseek-harness-skin](https://github.com/HeiGeAi/deepseek-harness-skin) | 64 | 换肤系统：21 套内置皮肤 + 一图生成整套配色 |  |
| [dsh-homepage-skin](https://github.com/yushi-xxh/dsh-homepage-skin) | 5 | 给 dsh web 铺上 DeepSeek Harness 首页同款背景：WebGL 流体、点线网格与数字鲸鱼，深浅双主题 · `dsh plugin --profile web add dsh-homepage-skin` |  |
| [dsh-obsidian-prism](https://github.com/daniei-chen/dsh-obsidian-prism) | 2 | Obsidian Prism 原生主题：动画地平线、像素桌宠与可配置的界面外观。 | `dsh plugin --profile web add https://github.com/daniei-chen/dsh-obsidian-prism/releases/download/v0.0.7/dsh-obsidian-prism-0.0.7.tgz` |
| [DSH-better-sidebar](https://github.com/omdsh-dev/DSH-better-sidebar) | 5433 | 侧边栏完整工作台：文件渲染编辑/终端/Git/子代理，支持三方注册 Tab | `dsh plugin add dsh-better-sidebar` |
| [dsh-side-panel](https://github.com/ccq1/dsh-side-panel) | 16 | 侧边栏集成文件浏览器、终端和 Git 审查 | `dsh plugin add @dsh-external/dsh-side-panel` |
| [ui-status-label](https://github.com/alingalingling/ui-status-label) | 52 | 把鲸鱼娘思考时的 "deep diving" 状态文案自定义 | `dsh plugin add dsh-ui-status-label` |
| [dsh-web-archive](https://github.com/renat3u/dsh-web-archive) | 6 | 折叠对话中的 Think、Bash 等「无用消息」 | `dsh plugin add dsh-web-archive` |
| [dsh-milestone](https://github.com/SnowCrescenter-tech/dsh-milestone) | 25 | 会话里程碑导航条：像 Git 提交图定位每条提问 | `dsh plugin add dsh-milestone` |
| [dsh-spotlight](https://github.com/0xsline/dsh-spotlight) | 23 | 键盘优先的命令面板（command palette） | `dsh plugin add @dsh-external/dsh-spotlight` |
| [dsh-deeplink](https://github.com/qyw233/dsh-deeplink) | 4 | `?session=` / `?workspace=` 深链直达指定项目对话 | `dsh plugin add @dsh-community/dsh-deeplink` |
| [dsh-diff-viewer](https://github.com/lehhair/dsh-diff-viewer) | 24 | PiUI 风格 diff 查看器，替换 write/edit 的默认 DiffBlock | `dsh plugin add @dsh-external/dsh-diff-viewer` |
| [dsh-drag-and-drop](https://github.com/bill9109/dsh-drag-and-drop) | 20 | 跨平台文件拖拽与原始路径插入，无需复制文件 | `dsh plugin add @bill9109/dsh-drag-and-drop` |
| [ex-setting](https://github.com/omdsh-dev/ex-setting) | 1 | DSH 的设置扩展 | `dsh plugin add @deepseek-ai/dsh-ex-setting` |
| [dsh-annotation](https://github.com/omdsh-dev/dsh-annotation) | 174 | 选中文字→批注→回车随消息发送，回复按批注逐条对照 | `dsh plugin add @omdsh-dev/dsh-annotation` |
| [dsh-prompt-studio](https://github.com/Moeblack/dsh-prompt-studio) | 3 | 带实时预览的用户/内置 system prompt 分节编辑器 | `dsh plugin add dsh-prompt-studio` |
| [dsh-prompt-persona](https://github.com/Xilin3/dsh-prompt-persona) | 17 | 从设置页编辑系统提示词（deployment persona），带实时预览 | `dsh plugin add @xilin3/dsh-prompt-persona` |
| [dsh-local-filetree](https://github.com/Mongfayi/dsh-local-filetree) |  | 右侧详情列显示当前会话工作区文件树（懒加载、只读） | `dsh plugin add dsh-local-filetree` |
| [dsh-sticky-disclosure](https://github.com/Han-1413141/dsh-sticky-disclosure) | 2 | 把滚出屏幕的折叠标签（Think/工具卡）钉在视口顶部 | `dsh plugin add dsh-sticky-disclosure` |
| [dsh-token-usage](https://github.com/hashdiana/dsh-token-usage) | 2 | 更美观的 Token 用量条：上下文占用/输入输出/缓存分解/首字延迟 | `dsh plugin add dsh-token-usage` |
| [TokenLedger](https://github.com/zh667/TokenLedger) | 207 | 按中转站点、项目和模型统计本地 DSH Token 用量，并显示账户余额与订阅额度周期 · `dsh plugin --profile web add github:zh667/TokenLedger` |  |
| [dsh-web-billing](https://github.com/bpc-oss/dsh-web-billing) | 12 | RMB/USD token 计费：官方峰谷价自动计价、按 provider/来源分组统计、预算与余额可视、CSV/JSON 导出 · `dsh plugin --profile web add github:bpc-oss/dsh-web-billing` |  |
| [dsh-plugin-usage-meter](https://github.com/fancr-code/dsh-plugin-usage-meter) | 6 | API 用量/费用/余额仪表：按钮式用量条（峰/谷时段标签）、当日/近 7 天按模型堆叠柱状图、模型分布、预算提醒与跨会话账本 | `dsh plugin add dsh-plugin-usage-meter` |
| [dsh-model-config-sync](https://github.com/LiangYin233/dsh-provider-model-configurator) | 18 | 高级模型配置器：把 pi-ai 预设一键应用到自定义提供商（已归档，保留观察） |  |
| [dsh-web-ui](https://github.com/zhu1090093659/dsh-web-ui) | 10747 | DSH Web UI 插件与皮肤集合：任务看板、Git 图谱、右侧面板、移动端远程、皮肤中心 | `dsh plugin add dsh-web-ui` |
| [dsh-plugin-open-app](https://github.com/2nd1st/dsh-plugin-open-app) | 9 | 把 open-mcp-apps 带进 DSH：每个 MCP app 一个侧边栏容器（独立 workspace + 会话 + App mode），带 agent 状态条、聊天内行内渲染与 App Store · `dsh plugin --profile web add @2nd1st/dsh-plugin-open-app` |  |
| [dsh-ui-hub](https://github.com/Han-1413141/dsh-ui-hub) | 4 | UI 管家：官方/插件 UI 分区折叠、逐条开关，拖拽移动/改大小，碰撞避让与一键自动排布 · `dsh plugin --profile web add github:Han-1413141/dsh-ui-hub` |  |
| [dsh-easyrewrite](https://github.com/Renzic-Stone/DSH-EasyRewrite) | 141 | DSH Web 用户消息气泡内联编辑与撤回：惰性提交、无痕替换、版本翻页器、草稿自动备份、三语 i18n | `dsh plugin add dsh-easyrewrite` |
| [dsh-meow-smooth](https://github.com/Phant0Meow/dsh-meow-smooth) | 68 | 手机优先的 DSH 前端体验优化：输入框失焦自动折叠、手机回车换行、侧边栏/顶部栏压缩、设置页适配、禁缩放回弹，外加长任务完成/权限申请/提问通知（Web Push/Bark webhook） | `dsh plugin add meow-smooth` |
| [dsh-visualize](https://github.com/Nagi-ovo/dsh-visualize) | 356 | 对话内生成式 UI：模型把交互式 HTML 卡片直接画进会话流，带流式预览 | `dsh plugin add @dsh-external/dsh-visualize` |
| [dsh-genui](https://github.com/omdsh-dev/dsh-genui) | 1110 | 助手回复内渲染交互式 UI 组件：布局、图表、表单、测验、mermaid、3D 场景 | `dsh plugin add @omdsh-dev/dsh-genui` |
| [web-components](https://github.com/omdsh-dev/web-components) | 1 | Web Components 支持 | `dsh plugin add @deepseek-ai/dsh-client-web-component` |
| [dsh-openpencil](https://github.com/ZSeven-W/dsh-openpencil) | 272 | OpenPencil 设计预览与编辑（Agent 操作真实设计画布） | `dsh plugin add @zseven-w/dsh-openpencil` |
| [dsh-approval-hotkeys](https://github.com/SiriLee/dsh-approval-hotkeys) | 3 | 审批面板键盘快捷键：Enter 批准一次、Esc 拒绝、Esc 暂停键盘驱动审阅 | `dsh plugin add dsh-approval-hotkeys` |
| [dsh-billing-badge](https://github.com/devacc8/dsh-billing-badge) | 1 | 输入框统计行里、原生 Cache hit 之后的小胶囊：高峰/非高峰圆点与切换倒计时，点击展开余额面板（总额、赠送、充值的拆分与 API 可用性），货币取自接口返回值 · `dsh plugin --profile web add dsh-billing-badge` |  |
| [dsh-round-rightclick](https://github.com/hmr-BH/dsh-round-rightclick) |  | 在 DSH Web GUI 的对话轮次上提供径向右键菜单：从指定轮次分叉新会话、中断正在运行的生成、复制工作目录路径、复制会话 ID、在文件管理器中打开工作目录、导出会话日志为 ZIP | `dsh plugin add dsh-round-rightclick` |
| [dsh-worktree](https://github.com/alpacachen/dsh-worktree) | 2 | 极简 Git worktree 管理：一个按钮和一个对话框创建任务分支 worktree，并直接打开为 DSH Workspace · `dsh plugin --profile web add @alpacachen/dsh-simple-worktree` |  |
| [dsh-settings-ui](https://github.com/weibaohui/dsh-settings-ui) | 6 | 设置界面自定义：调整原生设置窗口大小（全屏/预置/自定义宽高）、背景透明度与背景（主题/颜色/图片），悬浮球即开即调 | `dsh plugin add @weibaohui/dsh-settings-ui` |
| [dsh-park-notes](https://github.com/kevin-zx/dsh-park-notes) |  | 等待 AI 输出时随手记录想聊的话题：输入框上方常驻「稍后说」便签条，零打断、随会话保存，稍后一键带入草稿 | `dsh plugin --profile web add github:kevin-zx/dsh-park-notes` |
| [dsh-tool-indent](https://github.com/Asheep233/dsh-tool-indent) | 1 | 工具调用统一缩进，可调摘要灰度与行间距。 | `dsh plugin --profile web add github:Asheep233/dsh-tool-indent` |
| [dsh-aide](https://github.com/PrismScopes/dsh-aide) | 2 | AI 与 IDE 集成工作台。 | `dsh plugin --profile web add dsh-aide` |
| [dsh-boot-sequence-NICE](https://github.com/gxz19940730-blip/dsh-boot-sequence-NICE) | 1 | 可配置 DSH 启动画面，播放自定义视频及图片序列。 | `dsh plugin --profile desktop add github:gxz19940730-blip/dsh-boot-sequence-NICE` |
| [dsh-composer-ease](https://github.com/mengge237/dsh-composer-ease) | 1 | 输入框括号引号配对、选中环绕和词语/文件补全。 |  |
| [dsh-sidebar-tidy](https://github.com/weibaohui/dsh-sidebar-tidy) | 1 | 侧栏收纳和整理。 | `dsh plugin --profile web add @weibaohui/dsh-sidebar-tidy` |
| [dsh-usage-chart](https://github.com/Max-Samson/dsh-usage-chart) | 9 | 模型使用量与消耗统计图表。 | `dsh plugin --profile web add dsh-usage-chart` |
| [dsh-sidebar-density](https://github.com/LUgABeEEE/dsh-sidebar-density) | 1 | 调整 DSH 侧栏列表密度和布局。 |  |
| [dsh-model-tidy](https://github.com/star-Cosmo/dsh-model-tidy) | 7 | 隐藏、重命名及排序模型与提供方。 |  |
| [dsh-theme-un](https://github.com/muzapar00/united_nation_skin_deepseek_harness) | 1 | 联合国风格皮肤与语言选择器。 | `dsh plugin --profile web add github:muzapar00/united_nation_skin_deepseek_harness` |
| [dsh-quote-context](https://github.com/Yhx888/dsh-quote-context) |  | 会话划词引用、批注及原文跳转。 | `dsh plugin --profile web add github:Yhx888/dsh-quote-context` |
| [dsh-mindmap-live](https://github.com/SSShooter/dsh-mindmap-live) | 4 | 会话中的实时思维导图。 |  |
| [DeepSeek-Usage](https://github.com/sdiwenchen-lang/DeepSeek-Usage) | 3 | 官方账户余额、账单与本地会话 Token 用量分析。 涉及已登录账号会话与用量数据。 |  |
| [dsh-whale-trail](https://github.com/ShawnRen57/dsh-whale-trail) | 4 | 鲸迹：DSH 本地成就、海洋收藏和像素水族箱。 |  |
| [dsh-quote-reply](https://github.com/gf691271/dsh-quote-reply) | 1 | 会话内容引用回复。 | `dsh plugin add dsh-quote-reply` |
| [dsh-artifacts](https://github.com/modusensus/dsh-artifacts) |  | 产物展示面板。 |  |
| [dsh-prompt-optimizer](https://github.com/ViewWay/dsh-prompt-optimizer) | 3 | 多轮提示词改写，支持角色、技能感知及逐轮预览。 | `dsh plugin --profile web add @yimiliya/dsh-prompt-optimizer-bundle` |
| [dsh-zhuoer-theme](https://github.com/zuoyunlai/dsh-zhuoer-theme) | 15 | 主题配色预设与自定义编辑器，支持 AI 生成配色。 |  |
| [dsh-fluent-korean](https://github.com/mubaid/dsh-fluent-korean) |  | 可切换的韩语输出风格。 |  |
| [dsh-prompt-hub](https://github.com/encoyang/dsh-prompt-hub) | 1 | 提示词模板库：分类、收藏、搜索及变量填充。 | `dsh plugin --profile web add dsh-prompt-hub` |
| [dsh-research-graph](https://github.com/benz-ai-x/dsh-research-graph) | 9 | 研究会话图谱，支持分支、会话汇合与知识卡片。 | `dsh plugin --profile web add @benz-ai-x/dsh-research-graph@0.2.2-rc.5` |

</details>

<details>
<summary>🖥️ 桌面端 / TUI / 移动端 · 24</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | 8732 | Claude Code 风格全屏交互终端：像素鲸鱼顶栏、流式思考展开、双击 Esc 回滚、上下文/TPS 仪表 | `dsh plugin add dsh-cc-tui` |
| [dsh-tianshu-tui](https://github.com/huiliyi37/dsh-tianshu-tui) | 320 | DSH 终端 TUI（天枢） | `dsh plugin add @huiliyi37/dsh-tianshu-tui` |
| [dsh-pi-tui](https://github.com/lqhl/dsh-pi-tui) | 2 | Pi TUI 前端：流式 markdown、思考折叠、工具卡、斜杠命令 |  |
| [deepseek-harness-tui](https://github.com/gxinxing/deepseek-harness-tui) | 13 | Ink/React 终端原生 TUI | `dsh plugin add deepseek-harness-tui` |
| [dsh-tui](https://github.com/dsh-tui/dsh-tui) | 48 | Claude Code 风格终端 UI（out-of-tree bundle） | `dsh plugin add @dsh-tui/dsh-tui` |
| [oh-dsh](https://github.com/hust-open-atom-club/oh-dsh) | 326 | 一站式社区发行版：TUI、桌面端与 Web UI 三种形态统一体验 | `dsh plugin add @oh-dsh/desktop` |
| [deepseek-harness-desktop](https://github.com/chyra-moon/deepseek-harness-desktop) | 19 | Windows 原生桌面壳：1:1 官方 Web UI + 内置服务器托管 + 托盘驻留 |  |
| [deepseek-harness-desktop](https://github.com/Easyhoov/deepseek-harness-desktop-windows) | 3 | 非官方进程内 Windows 桌面应用（托盘 + 原生通知 + IPC） |  |
| [dsh-desktop](https://github.com/bruc3van/dsh-desktop) | 109 | 社区维护的非官方桌面客户端（复用官方实例或内置运行时） |  |
| [dsh-desktop](https://github.com/zsyu9779/dsh-desktop) | 13 | Wails(Go) 桌面壳，Codex 风格原生应用 |  |
| [dsh-desktop](https://github.com/mrbbbaixue/dsh-desktop) | 6 | .NET 10 WPF + WebView2 桌面启动器 |  |
| [dsh-desktop](https://github.com/dataelement/dsh-desktop) | 19385 | 跨平台桌面应用 |  |
| [dsh-desktop-electron](https://github.com/Void0312Aurora/dsh-desktop-electron) | 3 | 跨平台 Electron 桌面壳（托盘驻留、无内置 Node）（已归档，仅供参考） |  |
| [deepseek-harness-desktop](https://github.com/anywhere-labs/deepseek-harness-desktop) | 37339 | 现代化 DeepSeek Harness 桌面端体验 |  |
| [Deepseek-Harness-Desktop](https://github.com/ChisaAlter/Deepseek-Harness-Desktop) | 213 | Electron 桌面壳：主题/背景图/托盘，对话仍走官方 dsh web | `dsh plugin add deepseek-harness-desktop` |
| [dsh-tray-launcher](https://github.com/fancr-code/dsh-tray-launcher) | 7 | Windows 桌面托盘启动器：无窗口运行 dsh web，托盘右键切换图标（梁祖/鲸鱼娘/DeepSeek/自定义），退出即全退 · `npm i -g dsh-tray-launcher && dsh-tray-install` |  |
| [dsh-work](https://github.com/vibeinging/deepseek-harness-desktop-app) | 500 | 本地 AI 工作桌面：Session/文件/数据分析/MCP/Office 一体化 |  |
| [Cetus](https://github.com/william-jin-cmu/cetus) | 153 | 统一桌面 Agent 客户端，支持 DeepSeek Harness、Claude Code、Codex 等多种运行时 |  |
| [dsh-mobile](https://github.com/lehhair/dsh-mobile) | 26 | 移动端客户端（⚠️ dsh-external，公开性待核实） |  |
| [deepseek-harness-tui](https://github.com/openma-ai/deepseek-harness-tui) | 87 | Rust/ratatui 编写的 DSH 终端 TUI | `dsh plugin add github:openma-ai/deepseek-harness-tui` |
| [dsh-ssh-tui](https://github.com/cyjyyd/dsh-ssh-tui) | 3 | 跳板机/高延迟 SSH 上的 DSH 终端：纯 ANSI、增量重绘；SSH 掉线后会话不丢，`--resume` 接回 · `dsh plugin --profile tui add dsh-ssh-tui` |  |
| [dsh-adapt-packs](https://github.com/LUgABeEEE/dsh-adapt-packs) | 2 | 移动端适配包与兼容列表。 | `dsh plugin add dsh-adapt-packs` |
| [Rowel](https://github.com/0x5446/rowel) | 6 | DSH 原生 iPhone 客户端。 远程客户端，核查设备配对与授权。 |  |
| [DSH-Mobile-Agent-Remote](https://github.com/GamePlayer-1001/DSH-Mobile-Agent-Remote) | 1 | 手机端远程连接 DSH Agent。 远程任务与审批，部署前核查鉴权。 |  |

</details>

<details>
<summary>🤖 Agent 编排 / 多 Agent · 22</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-agent-teams](https://github.com/NanmiCoder/dsh-agent-teams) | 3220 | AgentTeams 多智能体团队协作 | `dsh plugin add dsh-agent-teams` |
| [dsh_workflow](https://github.com/icetomoyo/dsh_workflow) | 159 | 把 UltraCode 式多 Agent 调度带给 DSH：可生成/保存/治理/观察/恢复的 Workflow 层 | `dsh plugin add @dsh-external/workflow` |
| [dsh-meta-orchestrator](https://github.com/jiruidai/dsh-meta-orchestrator) | 8 | 模型原生 meta-agent：运行时合成任务专属工作流并协调工具/子代理 | `dsh plugin add dsh-meta-orchestrator` |
| [dsh-crosstalk](https://github.com/Jesse-njx/dsh-crosstalk) | 5 | 跨会话消息互发：本机任意会话像 Claude Code 一样互发消息 | `dsh plugin add @dsh-crosstalk/bundle` |
| [dsh-agent-messaging](https://github.com/happyren/dsh-agent-messaging) | 7 | 跨会话 agent-to-agent 消息投递（按会话名寻址） | `dsh plugin add dsh-agent-messaging` |
| [dsh-interconnect](https://github.com/Chinesezjc/dsh-interconnect) | 43 | 跨实例消息/事件交接（interconnect 服务 + 工具） | `dsh plugin add dsh-interconnect` |
| [dsh-session-hub](https://github.com/Asaiuta/dsh-session-hub) | 7 | 多服务器 DSH 会话聚合与原生操控（hub 网关 + 官方 UI 桥） | `dsh plugin add dsh-session-hub` |
| [dsh-plugin-yet-another-subagent](https://github.com/HuanLinOTO/dsh-plugin-yet-another-subagent) | 18 | 可配置子代理 profiles + 实时工具调用/token 显示 + 子会话跳转 | `dsh plugin add @huanlin/dsh-plugin-yet-another-subagent` |
| [dsh-a2a](https://github.com/dpskh/dsh-a2a) | 12 | Agent2Agent 网状互联 ⚠️ dsh-external，公开性待核实 |  |
| [dsh-devices](https://github.com/polaris-smart/dsh-devices) | 9 | 去中心化多设备舰队：mDNS 同网发现 + 密钥配对 + SSH 跨网直连 + SFTP 文件传输，dsh 会话内自动注册 6 个 fleet 工具（零 npm 依赖） | `dsh plugin add dsh-devices` |
| [dsh-wait-guard](https://github.com/dn4hjtcr9s-del/dsh-wait-guard) |  | 主 Agent 的出口闸门：后代子代理还有 running 就不允许 turn 结束；消息到达立刻完全退场，超时才注入一条提醒后同样退场 | `dsh plugin add github:dn4hjtcr9s-del/dsh-wait-guard` |
| [lunheng-article-pipeline-dsh](https://github.com/zuoyunlai/lunheng-article-pipeline-dsh) | 29 | 论衡：主控调度 + 9 个独立角色（文献/数据/案例检索、分析、写作、批判、审计、终检、同行评审）的深度长文写作流水线，跨 6 阶段，含 4 个人在环节点、三角验证、M 门 23 项机械终检、G0-G14 独立审计与审稿评分/期刊匹配 | `dsh plugin add lunheng-article-pipeline` |
| [dsh-product-subagent-console](https://github.com/Jokasa7/dsh-product-subagent-console) | 2 | DSH 对话级多 Agent 工作台：可编辑任务方案、观察真实子会话树、对照计划与实际运行，并生成基于证据的恢复预览 · [v0.9.0 安装说明](https://github.com/Jokasa7/dsh-product-subagent-console#install) |  |
| [dsh-smart-title](https://github.com/weibaohui/dsh-smart-title) | 10 | 会话智能标题：每轮对话结束后用一次独立的辅助 LLM 调用对「用户消息+助手回答」完整转写做总结，标题跟随会话真实主题而不是复述第一句话；首条消息即时生成标题、内置标题失败在后续轮次自动重试、用户手动改名绝不被覆盖、自动跳过子代理与 fork 会话 | `dsh plugin add @weibaohui/dsh-smart-title` |
| [experts-management](https://github.com/weibaohui/experts-management) | 4 | 专家管理：管理 ntd 格式的专家与专家团队（plugin.json + Agent MD + 技能集），内置 50+ 专家市场，`/expert-名称` 以专家身份执行任务，不占模型目录 token | `dsh plugin add @weibaohui/experts-management` |
| [dsh-agent-mailbox](https://github.com/polaris-smart/dsh-agent-mailbox) | 1 | 项目范围内的跨 Agent 信箱与任务板，桥接 agent-mailbox。 |  |
| [dsh-agent-team](https://github.com/Contexera/dsh-agent-team) | 126 | 持久 Agent 团队：跨会话保留成员身份、记忆和技能，通过频道及任务线程协作。 | `dsh plugin --profile web add @contexera/dsh-agent-team@0.2.9` |
| [dsh-orquestrator](https://github.com/frederico-kluser/dsh-orquestrator) | 1 | 为 DSH 子 Agent 配置模型、推理力度与输出 Token 上限。 | `dsh plugin --profile web add github:frederico-kluser/dsh-orquestrator` |
| [dsh-subagent-watchdog](https://github.com/Lequait/dsh-subagent-watchdog) |  | 子 Agent 因上游失败异常退出时通知主 Agent。 |  |
| [LMTAgent](https://github.com/ECCVIK/LMTAgent) | 2 | 多 Agent 编排与协作。 | `dsh plugin add github:ECCVIK/LMTAgent` |
| [dsh-mini-superagent](https://github.com/wychmod/dsh-mini-superagent) | 4 | 主会话向独立后台子会话派发任务，报告自动回流。 |  |
| [dsh-science-plugin](https://github.com/SPYfighting/dsh-science-plugin) |  | DSH 科研工作台。 | `dsh plugin --profile web add dsh-science-plugin@latest` |

</details>

<details>
<summary>🧠 上下文 / 记忆 · 47</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-memory-evolve](https://github.com/csyangwen/dsh-memory-evolve) | 950 | 跨会话长期记忆 + 后台自我进化（五轨记忆/git 分支感知/技能进化） |  |
| [billion-context-dsh](https://github.com/Tyan66666/billion-context-dsh) | 173 | 模型驱动上下文压缩（ACP）：模型决定何时压缩（移植自 billion-context-pi） |  |
| [dsh-memory](https://github.com/Jesse-njx/dsh-memory) | 1 | 基于无损会话日志的引用式记忆（事实带 sessionId/eventRange 引用） | `dsh plugin add @dsh-memory/bundle` |
| [dsh-memory](https://github.com/ben7am1n/dsh-memory) |  | 跨会话 SQLite 持久记忆 | `dsh plugin add dsh-memory` |
| [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) | 1202 | Mnemon 本地三层记忆（Runtime Memory/可检索文档/受监督 Memory Spaces） | `dsh plugin add dsh-mnemon` |
| [nowledge-mem-deepseek-harness](https://github.com/nowledge-co/nowledge-mem-deepseek-harness) | 9 | 给所有 AI 工具共用的一层记忆（Context Bundle 注入 + MCP 工具 + 线程捕获） | `dsh plugin add nowledge-mem-deepseek-harness` |
| [dsh-plugin-meta-memory](https://github.com/YYTbit/dsh-plugin-meta-memory) | 5 | 结构化长期记忆系统 | `dsh plugin add dsh-plugin-meta-memory` |
| [dsh-kb-sieve](https://github.com/omdsh-dev/dsh-kb-sieve) | 4 | 从 md/txt/docx/pdf 构建可审计知识库包（SQLite FTS5） | `dsh plugin add @dsh-external/dsh-kb-sieve` |
| [dsh-llm-wiki](https://github.com/detpecca/dsh-llm-wiki) | 4 | 从 agent 管理 LLM-Wiki 知识库（wiki_search/read/stats/ingest 等） | `dsh plugin add @detpecca/dsh-llm-wiki` |
| [dsh-continual-evolve](https://github.com/ZK-Andy/dsh-continual-evolve) | 23 | 持续自进化：版本化、可审计、可回滚的 harness 状态（提示词/记忆/技能/子代理规格）沉淀自会话轨迹，带审查门禁与技能热加载 | `dsh plugin add dsh-continual-evolve` |
| [dsh-meow-memory](https://github.com/Phant0Meow/dsh-meow-memory) | 417 | 跨会话项目记忆：SQLite 分层存储 + 关键词/语义检索，逐消息命中注入与窗口期整理 | `dsh plugin add github:Phant0Meow/dsh-meow-memory` |
| [dsh-context-doctor](https://github.com/Zhenyu98/dsh-context-doctor) | 77 | 上下文注入审计：统计指令链/技能目录/工具 schema 的 token 成本，检测重复冲突 | `dsh plugin add dsh-context-doctor` |
| [context-vista](https://github.com/GooodWei/context-vista) | 12 | `/context` 命令 + 环形图实时展示上下文 token 用量与费用 | `dsh plugin add context-vista` |
| [distill](https://github.com/LoserFox/distill) | 27 | 自动对话蒸馏：后台 subagent 反省 + 技能 create/update | `dsh plugin add @loserfox/distill` |
| [dsh-context](https://github.com/bowenliang123/dsh-context) | 5666 | 上下文洞察面板：展示模型上下文窗口的构成与演化 | `dsh plugin add dsh-context` |
| [dsh-turn-rewind](https://github.com/Anionex/dsh-turn-rewind) | 160 | 对话回退：基于持久 Change Ledger 回滚会话与工作区状态 | `dsh plugin add @dsh-external/turn-rewind` |
| [dsh-undo](https://github.com/LingLambda/dsh-undo) | 4 | 上下文 undo/redo：回退到上一个已完成步骤并恢复 | `dsh plugin add dsh-undo` |
| [dsh-recall](https://github.com/Mongfayi/dsh-recall) | 3 | 消息撤回：每条用户消息一个撤销按钮，删除该轮及其后内容（不改代码） | `dsh plugin add dsh-recall` |
| [dsh-sidechain](https://github.com/omdsh-dev/dsh-sidechain) | 14 | `/side` 持续性侧会话与 `/btw` 一次性侧问，在临时 fork 中运行 | `dsh plugin add @dsh-external/dsh-sidechain` |
| [dsh-message-edit](https://github.com/Moeblack/dsh-message-edit) | 57 | 基于分支的消息编辑、reroll、重试与版本时间线 | `dsh plugin add dsh-message-edit` |
| [dsh-session-search](https://github.com/Tieboyh/dsh-session-search) | 1 | 跨 dsh/Codex/Claude/pi/OpenCode 会话的无索引全文搜索 |  |
| [dsh-chat-import](https://github.com/Nwflower/dsh-chat-import) | 341 | 13 源全保真导入（Claude Code/Codex/ChatGPT/Cursor/Gemini/Reasonix/opencode/ZCode/Grok Build/OpenClaw/Pi/Hermes/Kimi）历史会话为可续聊 DSH 会话 | `dsh plugin add dsh-chat-import` |
| [dsh-claude-move](https://github.com/PerryLink/dsh-claude-move) | 38 | 迁移 Claude Code 会话/记忆/技能/CLAUDE.md 到 DSH | `dsh plugin add dsh-claude-move` |
| [taskfold](https://github.com/yindf/taskfold) | 12 | 把已完成的 agent 工作折叠成一条带标题的摘要，长会话保持可读、请求更省；每次折叠的原始内容可随时原样读回 | `dsh plugin add dsh-taskfold` |
| [dsh-rewind](https://github.com/SiriLee/dsh-rewind) | 327 | 同窗口原地回退（Claude Code /rewind 语义）：每条用户消息旁 ↶ 按钮把模型上下文截断回任意一条消息，可选 Claude Code 风格文件回滚 | `dsh plugin add dsh-rewind-plugin` |
| [dsh-memory_rollout](https://github.com/Bionic-forest/dsh-memory_rollout) | 2 | Codex 风格的 DSH 会话持久记忆：一会话一草稿、分层披露、克制被动、幂等整合，跨会话记住事实/偏好/决策并带可核验引用 | `dsh plugin add dsh-memory_rollout` |
| [dsh-squeeze-command](https://github.com/hardes11/dsh-squeeze-command) | 1 | 手动、面向预算的上下文压缩：对话模型圈定要总结的范围，廉价 flash 级路由生成检查点摘要 | `dsh plugin add dsh-squeeze-command` |
| [dsh-kb](https://github.com/weibaohui/dsh-kb) | 15 | 团队知识库：离线知识共享（FDE 盒子场景），浏览/全文检索/加工入口；raw 入料自动入队、bot 会话串行蒸馏成文（Karpathy LLM Wiki 模式：raw 不可变 / 两步加工 / log 流水 / 月度 lint） | `dsh plugin add @weibaohui/dsh-kb` |
| [dsh-memento](https://github.com/PerryLink/dsh-memento) | 147 | 有界、分层、审批门、可审计的跨会话记忆：`ctx.memory` 服务 + 零依赖 SQLite + memory 工具 + 冻结快照注入 | `dsh plugin add dsh-memento` |
| [hermes-loop](https://github.com/weibaohui/hermes-loop) | 16 | 自动复盘：对话收尾后自动把有价值的经验蒸馏成可复用技能存入技能库，支持审批模式与技能库治理（归档/恢复，永不直接删除） | `dsh plugin add @weibaohui/hermes-loop` |
| [dsh-session-manager](https://github.com/SunshineR04/dsh-session-manager) | 2 | 已归档会话管理：设置页列出/恢复/彻底删除（直接物理删除，无备份层），会话菜单红色删除项；已打开的会话也能立即删除（墓碑隐藏，重启后自动清理） | `dsh plugin add github:SunshineR04/dsh-session-manager` |
| [context-razor](https://github.com/weibaohui/context-razor) | 3 | 上下文剃刀：把当前会话上下文逐条列出（角色/预览/≈token 估算），超阈值标红，勾选后不经 LLM 精确裁剪，删了什么一目了然 | `dsh plugin add @weibaohui/context-razor` |
| [dsh-tool-user-memory](https://github.com/IAMLieutenant/dsh-tool-user-memory) | 4 | 本地 Markdown 用户与项目记忆，支持历史记录、归档及迁移回滚。 |  |
| [dsh-ctx-budget](https://github.com/LUgABeEEE/dsh-ctx-budget) | 1 | 上下文预算审计和压缩辅助。 |  |
| [dsh-context-rescue](https://github.com/Lequait/dsh-context-rescue) | 1 | 上下文超窗后的急救和无额外模型折叠。 |  |
| [dsh-study-mode](https://github.com/waspqj/dsh-study-mode) | 1 | 学习模式：Agent 预设与知识库侧栏。 | `dsh plugin --profile web add dsh-study-mode` |
| [solopup-memory](https://github.com/OakcoderX/solopup-memory) | 2 | 面向 DSH 的长期记忆工具。 | `dsh plugin --profile desktop add solopup-memory` |
| [ai-context-doctor](https://github.com/WJDdidi-1/ai-context-doctor) | 1 | 检查代码代理读取上下文时可能涉及的敏感或不必要文件。 |  |
| [task-passport](https://github.com/dongsheng123132/task-passport) | 10 | 任务上下文与交接信息管理。 | `dsh plugin --profile web add task-passport@0.3.2` |
| [dsh-docsmint](https://github.com/HiAi-gg/dsh-docsmint) | 1 | 文档与知识工作区。 | `dsh plugin --profile web add @hiai-gg/dsh-docsmint` |
| [dsh-sidecar](https://github.com/jam2h/dsh-sidecar) | 2 | 基于压缩主会话目录的侧边问答。 | `dsh plugin --profile desktop add @jam2h/dsh-sidecar` |
| [dsh-evolution](https://github.com/veritaswiki/dsh-evolution) | 1 | 会话后技能复盘、审查门与版本回滚。 | `dsh plugin --profile web add github:veritaswiki/dsh-evolution` |
| [dsh-auto-context](https://github.com/ASD-2233996/dsh-auto-context) |  | 自动管理和优化 AI 上下文。 | `dsh plugin --profile web add @asd2233996/dsh-auto-context` |
| [dsh-memory-domains](https://github.com/lmx494/dsh-memory-domains) | 1 | 按领域保存由 AI 草拟、人工审批的记忆卡片，保留来源及审核记录。 | `dsh plugin --profile desktop add dsh-memory-domains` |
| [dsh-session-continuity](https://github.com/ymck-x/dsh-session-continuity) | 4 | 向新会话注入上一会话的简短接续指针。 |  |
| [dsh-sieve](https://github.com/Sev7eEn7/dsh-sieve) | 114 | 过滤工具输出、裁剪陈旧上下文并按需披露技能。 | `dsh plugin --profile web add dsh-sieve@0.4.1` |
| [qing-self](https://github.com/malabananclauss-rgb/qing-self) |  | 跨模型延续的分层记忆、判断卡与会话交接包。 |  |

</details>

<details>
<summary>👁️ 多模态 / 视觉 · 20</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [modlens](https://github.com/liustack/modlens) | 5153 | DSH 首个视觉插件：粘贴图片返回结构化 JSON 证据（OCR/布局/语义） | `dsh plugin add @liustack/modlens` |
| [dsh-vision-toolkit](https://github.com/Anionex/dsh-vision-toolkit) | 961 | 纯文本模型的视觉工具箱：图片问答、长截图 OCR、UI 还原、定位、像素对比、Artifacts | `dsh plugin add @dsh-external/dsh-vision-toolkit` |
| [agent-vision-toolkit](https://github.com/Anionex/agent-vision-toolkit) | 1265 | 同上，agent 通用视觉工具箱与技能（多图理解/GUI 自动化） |  |
| [dsh-vision](https://github.com/william-jin-cmu/dsh-vision) | 31 | view_image 工具桥接任意 OpenAI 兼容 VLM（默认智谱免费档） |  |
| [dsh-vision-LMstudio](https://github.com/TiankunDai/dsh-vision-LMstudio) | 1 | 通过 LM Studio 调用本地视觉模型 |  |
| [dsh-vision-proxy](https://github.com/Flyvhidbwo/dsh-vision-proxy) | 17 | DeepSeek 大脑 + 自动识图（图片经 Qwen VLM 转文字后作答） | `dsh plugin add dsh-vision-proxy` |
| [dsh-plugin-deepeye](https://github.com/Favio8/dsh-plugin-deepeye) | 3 | DeepEye 视觉插件：图片描述/OCR/VQA/UI 布局/剪贴板分析 | `dsh plugin add dsh-plugin-deepeye` |
| [deepseek-omnimodal](https://github.com/good-boy4069/Deepseek-omnimodal) | 4 | 开源多模态 MCP 插件：经 Qwen/DashScope 识别/生成图像、视频、音频（兼容 Codex/Claude Code/DSH） |  |
| [sidesight](https://github.com/ZhuXinAI/sidesight) | 2 | CLI 优先的视觉 sidecar：分析截图/图表/UI diff/视频（OpenAI 兼容多模态模型） | `dsh plugin add sidesight` |
| [dsh-paddle-ocr](https://github.com/omdsh-dev/dsh-paddle-ocr) | 3 | 百度 PaddleOCR-VL 文档布局解析（OCR 工具 + 设置卡 + 任务面板） | `dsh plugin add dsh-paddle-ocr` |
| [dsh-screenshot-diff](https://github.com/PangYiMing/dsh-screenshot-diff) |  | 两截图像素对比生成 diff.png + 三联图（pixelmatch） | `dsh plugin add dsh-screenshot-diff` |
| [Qwen-MM-Plugins](https://github.com/omdsh-dev/Qwen-MM-Plugins) |  | Qwen 多模态插件支持 | `dsh plugin add @deepseek-ai/dsh-qwen-mm` |
| [dsh-computer-use](https://github.com/Anionex/dsh-computer-use) | 115 | macOS 电脑控制：Accessibility 观测、过期状态拒绝、作用域权限、安全输入 | `dsh plugin add @dsh-external/dsh-computer-use` |
| [dsh-mobile-control](https://github.com/PangYiMing/dsh-mobile-control) | 3 | 操控手机（ADB/iOS） | `dsh plugin add dsh-mobile-control` |
| [dsh-hdc-bridge](https://github.com/1na-ko/dsh-hdc-bridge) | 22 | 原生鸿蒙设备桥：hdc 截图-看图-装包-验证闭环调试 | `dsh plugin add dsh-hdc-bridge` |
| [dsh-plugin-aigc-canvas](https://github.com/HuanLinOTO/dsh-plugin-aigc-canvas) | 19 | provider 无关的 AIGC HTTP 桥 + 自由画布 + ffmpeg 后处理 | `dsh plugin add @huanlin/dsh-plugin-aigc-canvas` |
| [dsh-vision-router](https://github.com/ysr666/dsh-vision-router) | 1317 | 纯文本模型的视觉路由：免费视觉链 + 像素级视觉工具（问答/定位/裁剪/OCR） | `dsh plugin add dsh-vision-router` |
| [dsh-labnana](https://github.com/exoticknight/dsh-labnana) | 2 | Labnana 图片生成插件：文生图/图生图/精准编辑，支持 NanoBanana Pro、GPT-Image-2、Wan2.7、Seedream，对话内图片卡片 + 积分预估 | `dsh plugin add github:exoticknight/dsh-labnana` |
| [dsh-agnes-image](https://github.com/SZTMBABY/dsh-agnes-image) | 9 | 图像和视频生成插件。 |  |
| [dsh-lovideo](https://github.com/oceanz0312/dsh-lovideo) | 11 | 视频生成与处理插件。 | `dsh plugin --profile web add dsh-lovideo` |

</details>

<details>
<summary>🔁 工作流 / 自动化 · 36</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-deep-research](https://github.com/omdsh-dev/dsh-deep-research) | 34 | 自适应深度研究编排器（基于官方 workflow 引擎） | `dsh plugin add @dsh-external/dsh-deep-research` |
| [dsh-deepresearch](https://github.com/havingautism/dsh-deepresearch) | 16 | 证据优先的独立研究工作流（持久状态 + 独立 Web 视图） | `dsh plugin add @deepseek-ai/dsh-deepresearch` |
| [dsh-loop](https://github.com/vlln/dsh-loop) | 8 | 定时循环：`/loop` 命令 + loop 工具 + 活动状态条 | `dsh plugin add @dsh-external/dsh-loop` |
| [dsh-sentinel](https://github.com/fuhefei/dsh-sentinel) | 25 | 条件驱动唤醒：file/command/http/process/webhook 持久监视触发 agent | `dsh plugin add @dsh-external/dsh-sentinel` |
| [dsh-automation](https://github.com/titanwings/dsh-automation) | 104 | 定时任务：Coding 任务按计划在全新 Agent Session 中运行 | `dsh plugin add @dsh-external/dsh-automation` |
| [dsh-routines](https://github.com/Jesse-njx/dsh-routines) |  | cron 定时 Agent：按计划跑 prompt 并把摘要送到你所在处 | `dsh plugin add @dsh-routines/bundle` |
| [dsh-plannotator](https://github.com/titanwings/dsh-plannotator) | 15 | 计划批注：选中计划原文逐条批注并回送结构化反馈 | `dsh plugin add @dsh-external/dsh-plannotator` |
| [dsh-inspect](https://github.com/omdsh-dev/dsh-inspect) | 7 | 发现问题→修复→复查的对抗式闭环（基于官方 workflow 引擎） | `dsh plugin add @dsh-external/dsh-inspect` |
| [dsh-advisor](https://github.com/omdsh-dev/dsh-advisor) | 37 | 副模型每轮被动审查并注入见解 | `dsh plugin add dsh-advisor` |
| [mstar-harness](https://github.com/btspoony/mstar-harness) | 74 | Skill 驱动的 Harness/Loop 工程工作流 Agent 插件 |  |
| [dsh-llm-fallbacks](https://github.com/omdsh-dev/dsh-llm-fallbacks) | 29 | 基于角色的模型重试/备用策略 | `dsh plugin add dsh-llm-fallbacks` |
| [dsh-polyglot](https://github.com/Jesse-njx/dsh-polyglot) | 3 | 模型切换器：任意 OpenAI 兼容端点 + 免费/低价 DeepSeek 预设 + 限流自动回退 | `dsh plugin add @dsh-polyglot/bundle` |
| [dsh-track](https://github.com/fakechris/dsh-track) | 5 | 嵌入式任务管理引擎：决策点协议、念头捕获墙、Linear 形 issue 存储 | `dsh plugin add @deepseek-ai/dsh-track` |
| [dsh-record-replay](https://github.com/humblebanana/dsh-record-replay) | 13 | 录制 macOS 桌面工作流演示并转成 agent 技能（orr_* 工具） | `dsh plugin add dsh-record-replay` |
| [dsh-daily-progress](https://github.com/omdsh-dev/dsh-daily-progress) | 2 | 每日进度：今晚定明日计划 + 今日清单 + 完成度温度计 | `dsh plugin add dsh-daily-progress` |
| [dsh-goal-mode](https://github.com/KarlOfLaw/dsh-goal-mode-enhance) | 4 | 可视化 goal 模式：Goal 栏/设置页/多会话总览/goal_overview 工具 | `dsh plugin add dsh-goal-mode` |
| [dsh-tool-approval](https://github.com/ilharp/dsh-tool-approval) | 1 | 手动审批模式（Manual/Ask Mode） | `dsh plugin add dsh-tool-approval` |
| [dsh-tiered-approval](https://github.com/Elaina-real/dsh-tiered-approval) |  | 分层自动审查：静态规则 + LLM 审查 + 人工兜底 | `dsh plugin add dsh-tiered-approval` |
| [dsh-event-auditor](https://github.com/qing3a/dsh-event-auditor) |  | 事件流审计面板：观察事件类型/分发模式/计数，帮插件作者理解内部 | `dsh plugin add @dsh-external/dsh-event-auditor` |
| [dsh-auto-continue](https://github.com/HsiangNianian/dsh-auto-continue) | 215 | 自动续传：网络中断后自动发「继续」恢复请求 | `dsh plugin add github:HsiangNianian/dsh-auto-continue` |
| [dsh-oh-my-claude](https://github.com/lcestou/dsh-oh-my-claude) | 58 | 把本机已登录的 Claude Code CLI 接成 dsh 的模型提供方：在 dsh 的模型选择器里直接选 Claude 模型，不需要 API Key；带会话恢复、权限模式和用量面板，中英双语 | `dsh plugin add dsh-oh-my-claude` |
| [dsh-edit-approval](https://github.com/SiriLee/dsh-edit-approval) | 7 | 写文件/工具调用前的逐处审批门：write/edit/stream 操作显示红绿行级 diff 后再放行，bash 命令审批（默认关） | `dsh plugin add dsh-edit-approval` |
| [dsh-process](https://github.com/weibaohui/dsh-process) | 2 | 工艺管理：把 ntd 的「工艺」（多阶段·多环节 agent 工作流模板）接进 dsh web——浏览/编辑/校验/导入导出/AI 生成工艺，内置库只读、我的库可写，文件改动实时同步；agent 可通过 process_* 工具读工艺库、按工艺分阶段推进 | `dsh plugin add @weibaohui/dsh-process` |
| [dsh-flow](https://github.com/weibaohui/dsh-flow) | 1 | 执行流程图：把会话执行过程画成纵向节点流（回合/用户/助手/工具/审批/重试/压缩），SSE 实时追加、自动跟随滚动 | `dsh plugin add @weibaohui/dsh-flow` |
| [dsh-auto-review](https://github.com/PerryLink/dsh-auto-review) | 256 | 审批链上的第二模型自动审查：只读审查子代理给出带理由的 allow/deny 裁决，默认失败即拒绝、全程可审计 | `dsh plugin add dsh-auto-review` |
| [dsh-continue](https://github.com/weibaohui/dsh-continue) | 8 | 自动续跑：agent 会话中断后自动续上，按失败类型（限流/额度/鉴权/上下文超限/崩溃孤儿）路由到退避重试、换模型、压缩上下文后继续或止损通知，规则可视化编辑 | `dsh plugin add @weibaohui/dsh-continue` |
| [dsh-tasks](https://github.com/weibaohui/dsh-tasks) | 11 | 定时任务：用 cron 表达式定时执行提示词，到点自动开一个新 agent 会话替你干活，支持绑定工作区、手动立即执行与会话自动命名 | `dsh plugin add @weibaohui/dsh-tasks` |
| [dsh-thinktank](https://github.com/weibaohui/dsh-thinktank) | 3 | 智囊团：多种经典思维模型并行分析问题，综合形成共识、分歧、盲区和行动清单。 | `dsh plugin add @weibaohui/dsh-thinktank` |
| [dsh-advisor](https://github.com/wweir/dsh-advisor) | 1 | 以受限的只读子会话复核执行结果并给出分级建议。 |  |
| [dsh-global-todo](https://github.com/LUgABeEEE/dsh-global-todo) | 12 | 跨会话全局待办清单。 | `dsh plugin add dsh-global-todo` |
| [dsh-agent-compare](https://github.com/lijiaqi-AI-Product-Manager/dsh-agent-compare) | 575 | 同步上下文对比 2–4 版回答、文件或网页，记录选择理由。 | `dsh plugin --profile web add dsh-agent-compare` |
| [dsh-execution-bus](https://github.com/f-e-n-g-0531/dsh-execution-bus) | 1 | 萧何：声明式多步骤工具任务依赖调度、检查点与恢复记录。 |  |
| [dsh-plugin-routerai](https://github.com/router-ai/dsh-plugin-routerai) | 1 | RouterAI 模型提供方。 | `dsh plugin --profile desktop add @router-ai/dsh-plugin-routerai` |
| [dsh-science-review](https://github.com/SPYfighting/dsh-science-review) |  | 独立科研回答审查。 | `dsh plugin --profile web add dsh-science-review@latest` |
| [dsh-expert-panel](https://github.com/veritaswiki/dsh-expert-panel) |  | 多专家 Agent 分析面板。 | `dsh plugin --profile web add dsh-expert-panel` |
| [dsh-ai-review](https://github.com/lmx494/dsh-ai-review) |  | 用异源模型审查代码、文档和方案，输出带证据的结构化结论。 | `dsh plugin --profile web add dsh-ai-review` |

</details>

<details>
<summary>📡 通知 / 渠道 / 远程 · 24</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [telegram](https://github.com/LoserFox/telegram) | 7 | Telegram Bot API 桥接：长轮询、per-chat 会话、HTML 格式化 | `dsh plugin add @loserfox/telegram` |
| [dsh-telegram](https://github.com/ben7am1n/dsh-telegram) | 4 | Telegram 运行时适配器（per-chat 会话、allowlist 认证） | `dsh plugin add dsh-telegram` |
| [DSH-Telegram-Relay](https://github.com/congchuanling-dot/DSH-Telegram-Relay) | 5 | 通过 Telegram 远程对话并接收通知 | `dsh plugin add dsh-telegram-relay` |
| [dsh-chatnode-wechat](https://github.com/Jesse-njx/dsh-chatnode-wechat) | 8 | 通过 iLink 网关在微信里与 DSH agent 聊天/监控/审批 | `dsh plugin add @dsh-cowork/chatnode-wechat` |
| [dsh-lark-bridge](https://github.com/imetn/dsh-lark-bridge) | 6 | 双向飞书控制器 | `dsh plugin add dsh-lark-bridge` |
| [dsh-onlyne](https://github.com/dbydd/dsh-onlyne) | 1 | IM 网关：从 dsh 会话收发 QQ/微信/飞书/Telegram 消息 |  |
| [dsh-im](https://github.com/xmanrui/dsh-im) | 3989 | 一个设置入口统一接入飞书/微信/钉钉/企业微信/QQ/Slack/Telegram/Discord/WhatsApp 机器人，支持扫码、Manifest 或凭据绑定 · `npx -y github:xmanrui/dsh-im install` |  |
| [dsh-notification](https://github.com/omdsh-dev/dsh-notification) | 94 | 回合完成桌面通知，按结果分控 + 关键词过滤 | `dsh plugin add dsh-notification` |
| [dsh-notify-windows](https://github.com/SeverusZh/dsh-notify-windows) | 12 | Windows 通知（零依赖） |  |
| [dsh-win-notify](https://github.com/MuziIsabel/dsh-win-notify) | 3 | Windows toast 通知（任务完成带声音） | `dsh plugin add dsh-win-notify` |
| [dsh-web-ui-notify](https://github.com/bill9109/dsh-web-ui-notify) | 33 | 桌面通知提醒 | `dsh plugin add @bill9109/dsh-web-ui-notify` |
| [dsh-session-notification](https://github.com/dingyi222666/dsh-session-notification) | 37 | 会话完成等四种状态通知，支持浏览器提示 | `dsh plugin add @dingyi222666/dsh-session-notification` |
| [dsh-bell-notify](https://github.com/Laplace-bit/dsh-bell-notify) | 5 | 生命周期事件铃声 + 右下角呼吸状态点（Web Audio 合成，零音频文件，可上传自定义音） | `dsh plugin add github:Laplace-bit/dsh-bell-notify` |
| [task-chime](https://github.com/Abel-86/task-chime) |  | 审批/权限请求与任务完成提示音，GUI 设置中可自定义声音、音量与冷却 | `dsh plugin add task-chime` |
| [dsh-ssh](https://github.com/UynajGI/dsh-ssh) | 19 | SSH 远程执行（ProxyJump 链、SFTP 文件系统、PTY） |  |
| [dsh-webhook-bridge](https://github.com/ben7am1n/dsh-webhook-bridge) |  | 通用 webhook 接收器：POST /hook/:channel 唤醒 per-channel agent | `dsh plugin add dsh-webhook-bridge` |
| [dsh-open-in-vscode](https://github.com/omdsh-dev/dsh-open-in-vscode) | 53 | 从 Web GUI 一键在 VS Code 中打开工作区目录 | `dsh plugin add dsh-open-in-vscode` |
| [dsh-share](https://github.com/hellodigua/dsh-share) | 44 | 一键分享你的对话 | `dsh plugin add @dsh-external/dsh-share` |
| [dsh-conversation-share](https://github.com/bill9109/dsh-conversation-share) | 3 | 分享任意段落的对话 | `dsh plugin add @bill9109/dsh-conversation-share` |
| [dsh-remote-dsh](https://github.com/hutao562/dsh-remote-dsh) | 2 | 在侧边栏顶部加一行，点击后整页切换成另一台 DSH 主机的 Web GUI（通过回环端口访问），并在该行显示那台主机的会话状态（运行中、有新活动、正等你回答） · `dsh plugin --profile web add dsh-remote-dsh` |  |
| [dsh-my-phone](https://github.com/ssy-in/dsh-my-phone) |  | 手机端与 DSH 会话的远程交互。 远程访问，部署前核查鉴权及网络暴露。 |  |
| [dsh-mishu](https://github.com/AIcivilization/dsh-mishu) | 2 | 小秘书：GitHub 通知分诊与到期事项提醒。 自动处理 GitHub 通知与事项，需核查凭据和关闭权限。 |  |
| [dsh-deepcanary](https://github.com/Oscar-Williams/dsh-deepcanary) | 182 | DSH 监测和通知插件。 | `dsh plugin --profile web add dsh-deepcanary@0.2.0-rc.3` |
| [dsh-phone](https://github.com/opentandem/dsh-phone) | 1 | 通过手机向 DSH 发送任务。 远程连接与后台 Runner 涉及权限。 |  |

</details>

<details>
<summary>🌐 浏览器 / 搜索 · 21</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-browser](https://github.com/Lum1104/dsh-browser) | 1191 | Chrome 侧边栏扩展，让 DSH 直接操作你的浏览器（无需视觉能力） |  |
| [dsh-browser-control](https://github.com/PangYiMing/dsh-browser-control) |  | CDP/Playwright 操控浏览器 | `dsh plugin add dsh-browser-control` |
| [ego-browser](https://github.com/Fisfzy/ego-browser) | 609 | 把 ego-lite（给 AI Agent 的 Chromium）接入 DSH，13 个结构化 ego_* 工具 |  |
| [dsh-better-browser](https://github.com/titanwings/dsh-better-browser) | 12 | 通过 Kimi WebBridge 让 Agent 操作用户已登录浏览器（13 个工具） | `dsh plugin add @dsh-external/dsh-better-browser` |
| [dsh-webbridge](https://github.com/bill9109/dsh-webbridge) | 3 | DSH 结合 Kimi WebBridge | `dsh plugin add @bill9109/dsh-webbridge` |
| [dsh-browser](https://github.com/ben7am1n/dsh-browser) | 7 | Playwright 驱动的浏览器自动化 | `dsh plugin add dsh-browser` |
| [DSH-Chrome-devtools](https://github.com/yuzi-ska/DSH-Chrome-devtools) | 9 | 基于 Chrome DevTools MCP 的真实 Chrome 控制 | `dsh plugin add dsh-chrome-devtools` |
| [dsh-playwright-cli](https://github.com/mitao-su/dsh-playwright-cli) | 2 | 包装 Playwright CLI：装浏览器、跑测试、从 agent 循环打开 HTML 报告 | `dsh plugin add dsh-playwright-cli` |
| [deepseek-pp](https://github.com/zhu1090093659/deepseek-pp) | 1830 | 浏览器扩展 AI Agent 工作区，内置 MCP 与记忆（已归档，保留观察） |  |
| [dsh-web-search-firecrawl](https://github.com/yangzhe1003/dsh-web-search-firecrawl) | 1 | Firecrawl 搜索提供方接入内置 web_search | `dsh plugin add @yangzhe1003/dsh-web-search-firecrawl` |
| [dsh-web-search-tavily](https://github.com/crayonlu/dsh-web-search-tavily) | 3 | Tavily 搜索提供方（免 DeepSeek key） |  |
| [dsh-tavily-search](https://github.com/zhouzhencheng07/dsh-tavily-search) | 5 | 免 key Tavily 搜索工具 | `dsh plugin add dsh-tavily-search` |
| [dsh-web-search-pro](https://github.com/anweat/dsh-web-search-pro) | 92 | 增强持久搜索（多引擎 + SQLite/LRU 缓存 + Playwright 渲染） | `dsh plugin add dsh-web-search-pro` |
| [modsearch](https://github.com/liustack/modsearch) | 1078 | CLI 搜索工具：把搜索查询转结构化 web 证据 JSON | `dsh plugin add @liustack/modsearch` |
| [argo](https://github.com/taxueseek/argo) | 291 | 为 agent 打造的多语言搜索工具（中文/英文/学术/代码/购物/金融/新闻/百科） | `dsh plugin add github:taxueseek/argo` |
| [dsh-web-search-anysearch](https://github.com/sheen945/dsh-web-search-anysearch) |  | AnySearch 搜索提供方与设置切换卡片。 |  |
| [dsh-bug-gps](https://github.com/lijiaqi-AI-Product-Manager/dsh-bug-gps) | 1 | 录制浏览器问题、固定预期并复核修复。 | `dsh plugin --profile web add dsh-bug-gps@1.0.0` |
| [better-ego-browser](https://github.com/cyrus-xc/better-ego-browser) | 3 | DSH 的 ego lite 浏览器集成。 浏览器控制涉及已登录页面，请核查权限。 |  |
| [dsh-qwen-websearch](https://github.com/Archerkattri/dsh-qwen-websearch) |  | 接入千问网页搜索。 |  |
| [google-trends-for-agent](https://github.com/meka-im/google-trends-for-agent) | 311 | Agent 使用 Google Trends 趋势查询。 | `dsh plugin --profile web add google-trends-for-agent` |
| [deepseek-harness-connector](https://github.com/CorsenAI/deepseek-harness-connector) |  | 浏览器扩展与本地 companion，连接 DSH 到经用户授权的标签页。 浏览器操作涉及已登录标签页，请核查权限。 |  |

</details>

<details>
<summary>🏗️ 基础设施 / 插件管理 / 开发工具 · 59</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [plugin-registry](https://github.com/vlln/plugin-registry) | 60 | 插件管理控制台：浏览器面板管理官方 repository 插件 + 开发引导 |  |
| [dsh-plugin-manager-registry](https://github.com/Jesse-njx/dsh-plugin-manager-registry) |  | 离线容忍的注册表：从 awesome 列表/GitHub topics/npm 发现并去重 DSH 插件 |  |
| [dsh-hub](https://github.com/omdsh-dev/dsh-hub) | 3 | OMDSH 社区扩展 hub（基于官方 contracts） | `dsh plugin add @omdsh/dsh-hub` |
| [dsh-plugin-installer](https://github.com/Toukaiteio/dsh-plugin-installer) | 5 | 把 DSH 快速接入 GitHub 插件生态的市场插件 | `dsh plugin add dsh-plugin-installer` |
| [dsh-super-injector](https://github.com/yjh051108/dsh-super-injector) | 165 | 超级模组注入器：运行时注入本地插件包（junction + loader.create，热重载） | `dsh plugin add @dsh-external/dsh-super-injector` |
| [oh-my-dsh](https://github.com/LaplaceYoung/oh-my-dsh) | 59 | 面向 DSH 的插件生态：700+ 插件，扩展接缝注册不改 agent-loop |  |
| [dsh-plugin-hub](https://github.com/Noob-stupid/dsh-plugin-hub) | 139 | 插件管理面板 + 多源市场：一键启停（HMR 生效）、GitHub/Gitee/自定义源并行搜索、静态索引市场（500+ 插件 / 300 技能）、技能安装/停用/删除、套装一键装配、框架一键升级 | `dsh plugin add dsh-plugin-hub` |
| [dsh-plugin-check](https://github.com/omdsh-dev/dsh-plugin-check) | 25 | 插件健康检查：扫描清单协议/patch 格式/构建陷阱/hub 状态 | `dsh plugin add @deepseek-ai/dsh-plugin-check` |
| [dsh-plugin-doctor](https://github.com/lin-cheng-lab/dsh-plugin-doctor) |  | 插件体检：安装前检查 peer 版本兼容性 | `dsh plugin add dsh-plugin-doctor` |
| [dsh-doctor](https://github.com/asdf17128/dsh-doctor) | 1 | profile 健康检查：找 patch 静默破坏的配置/死 patch/工具名冲突 |  |
| [dsh-capability-inspector](https://github.com/tree201/dsh-capability-inspector) | 2 | DSH Doctor + 运行时诊断（工具/模型/技能/工作区/会话/插件/MCP 排障） | `dsh plugin add dsh-capability-inspector` |
| [dsh-security-audit](https://github.com/omdsh-dev/dsh-security-audit) | 17 | 本机安全审计：配置/插件来源/会话/网络暴露面，只读脱敏报告 | `dsh plugin add @deepseek-ai/dsh-security-audit` |
| [dsh-session-health](https://github.com/omdsh-dev/dsh-session-health) | 9 | 会话文件帧级扫描诊断（torn/损坏/空会话检测） | `dsh plugin add @deepseek-ai/dsh-session-health` |
| [dsh-passwords](https://github.com/slywalker2006/dsh-passwords) | 98 | dsh 登录网关（密码门）：远程访问鉴权 + 多用户账号管理，HTTPS/防爆破/审计日志 | `dsh plugin add github:slywalker2006/dsh-passwords` |
| [dsh-evolve](https://github.com/william-jin-cmu/dsh-evolve) | 13 | 自进化：agent 会话内给自己热挂载/卸载持久化插件 | `dsh plugin add @dsh-external/dsh-evolve` |
| [dsh-trace](https://github.com/vibeinging/dsh-trace) | 1 | 遥测后端：导出 turns/model steps/tool calls 到 yiTrace | `dsh plugin add @deepseek-ai/dsh-trace` |
| [fabric](https://github.com/omdsh-dev/fabric) | 18 | 类似 MC Fabric 的 hook 处理器 | `dsh plugin add cordis-fabric-bundle` |
| [sandbox-micro](https://github.com/omdsh-dev/sandbox-micro) | 4 | microsandbox 沙箱支持 | `dsh plugin add @deepseek-ai/dsh-sandbox-microsandbox` |
| [sandbox-mxc](https://github.com/omdsh-dev/sandbox-mxc) | 2 | 微软跨平台沙盒支持 | `dsh plugin add @deepseek-ai/dsh-sandbox-mxc` |
| [sandbox-nono](https://github.com/omdsh-dev/sandbox-nono) | 2 | nono 沙盒支持 | `dsh plugin add @deepseek-ai/dsh-sandbox-nono` |
| [dsh-stream-rules](https://github.com/jiesou/dsh-stream-rules) | 4 | 按需注入规则、不浪费上下文 | `dsh plugin add dsh-stream-rules` |
| [dsh-git-identity](https://github.com/LoserFox/dsh-git-identity) | 6 | git 提交固定使用环境自身作者身份 | `dsh plugin add @loserfox/git-identity` |
| [dsh-plugin-graph](https://github.com/erduotong/dsh-plugin-graph) | 2 | 插件关系图谱可视化 | `dsh plugin add dsh-plugin-graph` |
| [dsh-dev-actions](https://github.com/skitse/dsh-dev-actions) | 1 | Agent 提议的可复用开发命令，转为侧栏动作 | `dsh plugin add dsh-dev-actions` |
| [dsh-tool-policy](https://github.com/Drifter-yh/dsh-tool-policy) | 3 | 声明式默认拒绝的工具策略 | `dsh plugin add dsh-tool-policy` |
| [dsh-openai-codex-auth](https://github.com/yoke233/dsh-openai-codex-auth) | 15 | OpenAI Codex OAuth 登录与用量卡 | `dsh plugin add dsh-openai-codex-auth` |
| [deepseek-harness-docker](https://github.com/runzhliu/deepseek-harness-docker) | 203 | 社区 Docker/K8s 打包（加固镜像 + Compose + Helm） |  |
| [dsh-harness-ops](https://github.com/fakechris/dsh-harness-ops) | 16 | 运维工具箱：A/B 双槽快照升级、自动恢复、回滚、诊断自愈 |  |
| [dsh-multica-runtime](https://github.com/multica-ai/dsh-multica-runtime) | 93 | Multica 的 DSH runtime 桥接（stdio JSONL 协议） | `dsh plugin add @multica-ai/dsh-runtime` |
| [session-teleport](https://github.com/omdsh-dev/session-teleport) | 2 | PostgreSQL 单写者会话交接服务 | `dsh plugin add @mattheliu/session-teleport` |
| [session-persistence-rdb](https://github.com/morlay/session-persistence-rdb) | 3 | session 关系型数据库持久化（已归档，仅供参考） |  |
| [dsh-market](https://github.com/dsh-market/dsh-market) | 14226 | DSH 可视化插件市场：浏览/搜索/一键安装 | `dsh plugin add github:dsh-market/dsh-market` |
| [dsh-webui-market-plugin](https://github.com/Sanqi-normal/dsh-webui-market-plugin) | 105 | dsh Web GUI 社区插件市场：浏览 awesome-dsh-plugin 目录/安装/卸载 | `dsh plugin add github:Sanqi-normal/dsh-webui-market-plugin` |
| [dsh-config-manager](https://github.com/xiajiajun516/dsh-config-manager) | 425 | DSH 配置备份 / 恢复 / 导出 / 导入 / 迁移与同步：dry-run 预览、冲突逐项决策、失败自动回滚、跨机路径重映射、可选加密凭据载荷 | `dsh plugin add dsh-config-manager` |
| [sofagent](https://github.com/KongFangXun/sofagent) | 56 | 开源 FDE Harness 约束层：24 条 git diff 审计规则 + 80 个 MCP 工具 + 9 款 cordis-plugin 深度集成，Agent 违规当场拦截 |  |
| [dsh-backup](https://github.com/xiaoyuyu6420/dsh-backup) | 53 | 备份/恢复 DSH 用户数据：定时备份与分级保留、sha256 校验、升级前自动快照与迁移预检（预测哪些会话升完打不开）、会话日志体检（doctor）与定点修复、宿主起不来也能用的救援控制台 | `dsh plugin add @xiaoyuyu6420/dsh-backup` |
| [dsh-git-server](https://github.com/weibaohui/dsh-git-server) | 1 | Git 服务器：内嵌 ts-gogs（Gogs 的 TypeScript 平替），独立端口跑完整 Git 服务（HTTP clone/push、网页端、issue/PR/wiki），可复用 user-management 的用户名密码，设置页一键启停 | `dsh plugin add @weibaohui/dsh-git-server` |
| [dsh-fde-tools](https://github.com/weibaohui/dsh-fde-tools) | 5 | FDE 工具箱全家桶：安装一个插件带上一批常用 dsh 插件（代码仓库 / 挂载盘 / 知识库 / 定时任务 / 自动续跑 / 界面微调 / 自动复盘 / 文件管理 / 智能标题 / 任务看板 / 插件市场 / 上下文 / IM 接入 / 侧栏增强），面板看状态、一键补装 | `dsh plugin add @weibaohui/dsh-fde-tools` |
| [dsh-sync](https://github.com/weibaohui/dsh-sync) | 21 | 多机同步：让多台机器上的 dsh 通过一个私有 GitCode 仓库保持一致——技能、会话、设置、插件清单四类内容各有独立开关；变更走分支 → PR → 合并，推送前自动回填远端新增防误删，支持 AI 智能对齐（语义合并双方改动）与一键解决冲突；强制私有仓库，pull 不覆盖本地改动 | `dsh plugin add @weibaohui/dsh-sync` |
| [dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules) | 144 | Claude Code 风格声明式权限规则：按序 allow/deny/ask YAML 规则在 tools/pre-execute 瀑布匹配工具名/参数/工作区路径/agent 身份，会话日志审计 + 干跑 + 热重载 | `dsh plugin add dsh-permission-rules` |
| [user-management](https://github.com/weibaohui/user-management) | 1 | 用户管理：给 dsh web 加登录门禁，未登录访问弹登录/注册页，首个注册者自动成为管理员；管理员可管理用户/角色，带登录与访问审计 | `dsh plugin add @weibaohui/user-management` |
| [dsh-privacy-guard](https://github.com/amwangfan/dsh-privacy-guard) |  | 隐私保护：本地网关凭据脱敏与流式还原、豁免白名单、加密密钥管理、凭据保护模型入口，内置 Qwen2.5-0.5B 本地模型探针与泄密探测沙箱及部署控制 | `dsh plugin add github:amwangfan/dsh-privacy-guard` |
| [dsh-maze](https://github.com/lamost423/dsh-maze) | 99 | 执行迷宫：可视化 Agent 执行轨迹、工具与 Token 数据，支持多会话对比。 | `dsh plugin --profile web add dsh-maze` |
| [dsh-version-guard](https://github.com/skyjjgw/dsh-version-guard) | 2 | 记录插件版本与 profile 快照，启动失败时可通过独立恢复页回退。 | `dsh plugin --profile web add github:skyjjgw/dsh-version-guard` |
| [dsh-remote-bridge](https://github.com/westanke/dsh-remote-bridge) | 6 | DSH 远程连接桥接与部署运维。 远程访问涉及文件、设备与鉴权，部署前审查。 |  |
| [dsh-plugin-example](https://github.com/WJDdidi-1/dsh-plugin-example) |  | DSH 插件开发示例。 | `dsh plugin add dsh-plugin-example` |
| [dsh-plugin-toolkit](https://github.com/WJDdidi-1/dsh-plugin-toolkit) | 6 | DSH 插件开发工具包。 | `dsh plugin add dsh-plugin-toolkit` |
| [dsh-plugin-upgrader](https://github.com/zuwenyin/dsh-plugin-upgrader) | 3 | 插件升级管理。 升级前备份并核查变更。 |  |
| [dsh-server-resources](https://github.com/brungcm/dsh-server-resources) |  | 只读查看 CPU、内存、磁盘及进程资源。 |  |
| [dsh-code-report](https://github.com/f-e-n-g-0531/dsh-code-report) |  | 生成多仓库 Git/SVN 发布报告。 | `dsh plugin --profile desktop add @feng0531/dsh-code-report@1.10.3` |
| [dsh-ruleset](https://github.com/cengcengcai-creator/dsh-ruleset) |  | 验证 Agent 是否遵循 AGENTS.md 等项目规则。 | `dsh plugin --profile web add dsh-ruleset` |
| [dsh-restart-wake](https://github.com/zgq0106/dsh-restart-wake) |  | DSH 重启唤醒与核心故障恢复。 重启会影响会话，先保存工作。 |  |
| [dsh-service-check](https://github.com/cndoin/dsh-service-check) |  | 检查 DSH Host Service 注入与方法调用，并生成插件脚手架、巡检仓库链接。 |  |
| [dsh-plugin-index](https://github.com/ymck-x/dsh-plugin-index) | 4 | DSH 插件索引与安装入口。 |  |
| [dsh-workspace](https://github.com/gabrielbav/dsh-workspace) |  | DSH 插件合集：会话删除、MCP 连接器、插件扫描、代码沙箱及 AWS MCP。 各子包安装及安全边界不同，按独立文档核查。 |  |
| [undohaven](https://github.com/Antipas/undohaven) |  | DSH 家目录加密快照与恢复。 备份和恢复前核查密钥与恢复流程。 |  |
| [dsh-oauth](https://github.com/DSHJJJ/dsh-oauth) |  | DSH Web 第三方 OAuth/OIDC 登录与账号白名单。 涉及登录认证，生产部署前需独立安全审查。 |  |
| [beforewrite](https://github.com/caishengshuo/beforewrite) | 1 | 写盘前保存文件版本，支持差异查看和回滚。 |  |
| [dsh-plugins-hub](https://github.com/maryasov/dsh-plugins-hub) |  | 插件市场侧栏与 Agent 搜索、详情、安装工具。 package.json 声明 MIT，独立许可证文件待补；第三方安装来源需核查。 |  |

</details>

<details>
<summary>🎮 娱乐 / 其他 · 40</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [dsh-gomoku](https://github.com/omdsh-dev/dsh-gomoku) | 31 | 与 AI 下五子棋，也可双 AI 对弈比棋力 | `dsh plugin add @deepseek-ai/dsh-gomoku` |
| [dsh-minigames](https://github.com/lhh010/dsh-minigames) | 37 | 右侧 18 款离线小游戏面板（恐龙跳一跳/俄罗斯方块/扫雷/2048…） | `dsh plugin add @dsh-external/dsh-minigames` |
| [dsh-auto-chess](https://github.com/omdsh-dev/dsh-auto-chess) | 2 | 自走棋：人机对战或双 AI 对弈 | `dsh plugin add @deepseek-ai/dsh-auto-chess` |
| [dsh-plugin-d399](https://github.com/HuanLinOTO/dsh-plugin-d399) | 9 | 模型生成时弹出小游戏菜单（wordle/消消乐，可扩展） | `dsh plugin add @huanlin/dsh-plugin-d399` |
| [dsh-ui-whale](https://github.com/lhh010/dsh-ui-whale) | 49 | 全手绘像素鲸鱼伙伴（眨眼/摆尾/喷水/爱心） |  |
| [whale-girl](https://github.com/vlln/whale-girl) | 422 | 桌面宠物鲸鱼娘（QQ 宠物形态，可拖拽/投喂/玩耍） | `dsh plugin add whale-girl` |
| [dsh-pixel-whale](https://github.com/yoke233/dsh-pixel-whale) | 1 | 活泼像素鲸鱼运行状态伴侣 | `dsh plugin add dsh-pixel-whale` |
| [dsh-blue-whale-maid](https://github.com/yuxino/dsh-blue-whale-maid) | 9 | 蓝鲸女仆桌面像素宠物 | `dsh plugin add dsh-blue-whale-maid` |
| [deepseek-pet](https://github.com/keleus/deepseek-pet) | 62 | 在 DSH 上养一只大蓝鲸（已归档，保留观察） |  |
| [dsh-stickers](https://github.com/william-jin-cmu/dsh-stickers) | 25 | 用户与 agent 双向表情贴纸互动 | `dsh plugin add @dsh-external/dsh-stickers` |
| [dsh-emoji](https://github.com/hellodigua/dsh-emoji) | 57 | 为 AI 回复自动添加表情 | `dsh plugin add @dsh-external/dsh-emoji` |
| [dsh-ads](https://github.com/Nagi-ovo/dsh-ads) | 743 | 2005 中文站点风格整活广告（侧栏/信息流/弹窗，素材全虚构） | `dsh plugin add @dsh-external/dsh-ads` |
| [dsh-stock-market](https://github.com/AnacondaKC/dsh-stock-market) | 21 | 股票行情数据插件（整活向） | `dsh plugin add dsh-stock-market` |
| [dsh-douyin](https://github.com/AnacondaKC/dsh-douyin) | 6 | 侧栏短视频：原生播放器、系列导航、历史回放 | `dsh plugin add dsh-douyin` |
| [deepseek-manners](https://github.com/Moeblack/deepseek-manners) | 14 | 每次消息后注入感谢语，做个有礼貌的人 | `dsh plugin add deepseek-manners` |
| [dsh-fun-typewriter](https://github.com/omdsh-dev/dsh-fun-typewriter) | 2 | WebAudio 打字机氛围音效（零音频资源） | `dsh plugin add @deepseek-ai/dsh-fun-typewriter` |
| [dsh-daily-fortune](https://github.com/omdsh-dev/dsh-daily-fortune) | 3 | 每日运势：观音签、塔罗、每日一句 | `dsh plugin add @deepseek-ai/dsh-daily-fortune` |
| [dsh-plugin-spur](https://github.com/HuanLinOTO/dsh-plugin-spur) | 5 | 挂在聊天流里的辫子，抓住甩一甩给 agent 发「去干活」 | `dsh plugin add @huanlin/dsh-plugin-spur` |
| [dsh-toy](https://github.com/c3ll256/dsh-toy) | 85 | 连接小型玩具到 DSH（Toy Control Protocol） | `dsh plugin add dsh-toy` |
| [dsh-learn-everything](https://github.com/cendaifeng/dsh-learn-everything) | 7 | 费曼学习模式：教→讲回→判→再解释，渲染为富 HTML 课程卡 | `dsh plugin add dsh-learn-everything` |
| [dsh-openmaic](https://github.com/THU-MAIC/dsh-openmaic) | 148 | OpenMAIC 教学：课堂、幻灯片、交互组件、苏格拉底式教学 | `dsh plugin add @openmaic/dsh-openmaic` |
| [dsh-scholar](https://github.com/lzszq/dsh-scholar) | 63 | 学术助手插件 | `dsh plugin add @dsh-scholar/research-plugin` |
| [dsh-101](https://github.com/bill9109/dsh-101) | 6 | DSH 文档阅读模式 | `dsh plugin add @dsh-external/dsh-101` |
| [dsh-reasoning-translator](https://github.com/pinkllo/dsh-reasoning-translator) | 1 | 让模型的思维链用你的语言输出 | `dsh plugin add dsh-reasoning-translator` |
| [dsh-director-toolkit](https://github.com/lhmd/dsh-director-toolkit) | 9 | 3D 艺术家/技术美术方向包：Blender/Three.js/Houdini/C4D 方向指引 | `dsh plugin add @lhmd/dsh-director-toolkit` |
| [dsh-apple-mode](https://github.com/jihongboo/dsh-apple-mode) | 4 | Xcode AI 集成：26 个 Xcode MCP 工具 + Apple 平台技能 | `dsh plugin add dsh-apple-mode` |
| [notes](https://github.com/zhaoolee/notes) | 355 | 开源版锤子便签：导出 DSH 会话为便签图片，支持 skill 调用 ⚠️ 无 license 文件 |  |
| [dsh-cost-meter](https://github.com/Han-1413141/dsh-cost-meter) | 800 | DSH 会话费用统计（本会话/当日/历史 + 官方价格同步） | `dsh plugin add github:Han-1413141/dsh-cost-meter` |
| [dsh-user-experience](https://github.com/DietCokewithSugar/dsh-user-experience) | 21 | persona 驱动的 UX 走查：扫描 React/TS 源码找 UX 问题 | `dsh plugin add github:DietCokewithSugar/dsh-user-experience` |
| [dsh-balance-meter](https://github.com/Ghost011118/dsh-balance-meter) | 16 | DeepSeek 账户余额与会话成本显示 | `dsh plugin add github:Ghost011118/dsh-balance-meter` |
| [dsh-novel-writer](https://github.com/siweina/dsh-novel-writer) | 33 | 中文小说写作助手：句式/情感/意象分析、文笔六维基线带（μ±σ 对照）、12 轴氛围光谱、风格画像报告、本地语义检索（0 token）+ 伏笔设定管理，15 个工具 | `dsh plugin add dsh-novel-writer` |
| [dsh-gaokao](https://github.com/weibaohui/dsh-gaokao) | 4 | 梦回高三：桌面小黑板高考倒计时（双击收成竖条），AI 干活时随机抽背知识点卡；Markdown 开放知识卡框架 | `dsh plugin add @weibaohui/dsh-gaokao` |
| [dsh-fireworks](https://github.com/weibaohui/dsh-fireworks) | 2 | 烟花庆祝引擎：agent 编程时漂浮对话窗口上空放烟花，开场/回合/工具/里程碑/收工/失败各一类事件卡组随机抽取，token 用量决定大小与绚烂程度 | `dsh plugin add @weibaohui/dsh-fireworks` |
| [dsh-matrix](https://github.com/weibaohui/dsh-matrix) |  | 黑客帝国数字雨：对话窗口铺上经典的绿色字符雨背景——雨柱倾泻而下、白炽雨头绿身拖尾，agent 正在生成的 token 原文实时掺进雨里；透明度/速度/密度/字号/配色全部可调，雨势跟随 agent 活跃度起伏 | `dsh plugin add @weibaohui/dsh-matrix` |
| [dsh-kite](https://github.com/weibaohui/dsh-kite) |  | 放风筝引擎：agent 编程时屏幕上放一只动画风筝——token 越多事件越密风筝飞得越高，随风漂移摆动，一根线牵在窗口底边；潍坊系框架卡组（沙燕/金鱼/蝴蝶/八卦/龙头等，硬翅软翅板式立体），形状×图案×配色全是可替换数据配置，支持把用户图片糊上风筝面、贴图随风筝姿态实时仿射变换 | `dsh plugin add @weibaohui/dsh-kite` |
| [dsh-whale-musume](https://github.com/Sutera-Diffusus/dsh-whale-musume) | 234 | 元气鲸鱼娘桌宠：摸头养成 / 工作姿态联动 / 90+ 立绘 / 39 成就 / 自带设置面板，桌面端（DSH 0.2.0-rc.2）与旧版 Web 双端支持 | `dsh plugin add github:Sutera-Diffusus/dsh-whale-musume` |
| [dsh-ambient](https://github.com/weibaohui/dsh-ambient) |  | 白噪音播放器，支持多场景环境音、播放模式及定时关闭。 | `dsh plugin --profile web add @weibaohui/dsh-ambient` |
| [蓝毛小女仆 (cute-fat-fish-pet)](https://github.com/12we21/cute-fat-fish-pet) | 43 | 蓝毛小女仆桌宠：动画、陪聊及可选的屏幕互动。 可选屏幕互动涉及隐私，请核查权限。 |  |
| [ui-muyu](https://github.com/TongY1n/ui-muyu) | 2 | 可拖拽、点击敲击并累计功德的赛博木鱼。 | `dsh plugin --profile web add github:TongY1n/ui-muyu` |
| [dsh-game-market](https://github.com/heswy/dsh-game-market) | 1 | DSH 游戏市场与娱乐扩展。 | `dsh plugin add dsh-game-market` |

</details>

<details>
<summary>🏛️ 官方核心与元项目 · 10</summary>

| 插件 | ⭐ | 描述 | 安装命令 |
|---|---|---|---|
| [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 291321 | 官方核心仓库：「一切皆插件」，Cordis 驱动 |  |
| [deepseek-ai/awesome-deepseek-agent](https://github.com/deepseek-ai/awesome-deepseek-agent) | 6510 | 官方 Agent 精选列表 |  |
| [awesome-dsh-plugin/awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) | 26265 | 社区精选列表（105 插件 + 站点 + 徽章） |  |
| [bruc3van/awesome-dsh-plugin](https://github.com/bruc3van/awesome-dsh-plugin) | 539 | 「30 秒找到适合你的插件」，带场景说明 + 505 全量快照 |  |
| [0xsline/awesome-deepseek-harness](https://github.com/0xsline/awesome-deepseek-harness) | 1428 | DSH 生态精选：插件/工具/基础设施 |  |
| [AdamPlatin123/awesome-dsh-plugins](https://github.com/AdamPlatin123/awesome-dsh-plugins) | 1511 | 目录 + **每日兼容性雷达**（四维检查 + 运行实测） |  |
| [Alex-Yanggg/awesome-DSH-plugin](https://github.com/Alex-Yanggg/awesome-DSH-plugin) | 104 | 覆盖生产力/扩展/调试/自定义开发的分类 catalog |  |
| [HenryZ838978/deepseek-harness](https://github.com/HenryZ838978/deepseek-harness) | 48 | 第三方 Harness：Python 库 + dsh CLI + MCP server + SKILL.md |  |
| [vvlife/whalehub-dsh](https://github.com/vvlife/whalehub-dsh) | 6 | 第三方插件商店/中心 |  |
| [plugin-template](https://github.com/omdsh-dev/plugin-template) | 13 | 插件模板仓库（基于 turtle-ui） | `dsh plugin add @your-scope/dsh-plugin-template` |

</details>

<!-- categories:end -->

[社区投稿集中审核与贡献记录（2026-12-06）](docs/maintenance/backlog-2026-12-06.md)。收录及安装命令来自静态目录审核，不代表实际安装测试或安全认证。

[历史归档、替代项目与死链清理记录](ARCHIVED.md)。标记已归档的条目仅供参考，不建议安装。

## 📦 安装插件

```bash
# 安装插件（转发 pnpm，npm / git / tarball 均可）
dsh plugin --profile <name> add <pkg>

# 示例
dsh plugin add dsh-cc-tui
```

上方每条已收录插件都附有安装命令，形如 `` `dsh plugin add <npm包名>` ``。

## 🛠️ 给插件开发者

想自己写插件？一个最小的 DSH 插件就是一个导出 `name` + `apply` 的模块：

```ts
import type { Context } from '@deepseek-ai/cordis'
export const name = 'hello-plugin'
export function apply(ctx: Context) {
  // 注册工具、命令、UI 节点……
}
```

- 📖 官方文档：[第一个插件](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/index.zh.md) · [Cordis 入门](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-primer.zh.md)
- 📦 发布：在 `package.json` 声明 `dsh.bundle`，然后 `dsh plugin add <你的包>`
- 🔍 被发现：加 [`dsh-plugin`](https://github.com/topics/dsh-plugin) topic，再按 [CONTRIBUTING](CONTRIBUTING.md) 提交到这里

## 💾 数据

机器可读的插件数据在 [`web/data.js`](web/data.js)（由 `scripts/gen-web-data.mjs` 从 14 类清单生成）。分类定义见 [`docs/taxonomy.md`](docs/taxonomy.md)。AI / LLM 可读入口见 [llms.txt](llms.txt)。

## 🤝 贡献

欢迎提交你的插件，或修正分类/描述。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

请为你的插件仓库添加 [`dsh-plugin`](https://github.com/topics/dsh-plugin) topic，方便大家发现。

## ⚠️ 免责声明

本仓库是社区维护的索引，**收录不代表安全性、质量或兼容性背书**。插件由各自作者开发维护；安装插件即在你的机器上运行第三方代码，请自行审阅源码、风险自担。本仓库与 DeepSeek 无隶属关系。

## 📄 License

代码 [MIT](LICENSE) · 内容 [CC-BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

---

<div align="center">
<sub>为 DSH 社区而建 · 与 DeepSeek 无隶属关系</sub>
</div>
