<div align="center">

# 🐋 Awesome DeepSeek Harness Plugins

**A curated directory of 443+ [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`) plugins across 14 categories — with ⭐ repository stars and documented install commands where available. Bilingual (EN + 中文), machine-readable data, auto-sync CI.**

![plugins](https://img.shields.io/badge/plugins-443-blue) ![categories](https://img.shields.io/badge/categories-14-blue) ![license](https://img.shields.io/badge/license-MIT-green) ![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen)

**English** · [中文版](README.zh.md)

[Quick Start](#quick-start) · [Hot Plugins](#hot-plugins) · [Categories](#categories) · [Browse All](#browse-all-plugins) · [Full Index](INDEX.md) · [Contributing](CONTRIBUTING.md)

</div>

---

## 🧭 What is this

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) is DeepSeek's open-source agent harness — a ready-to-run coding agent whose core is an "**everything is a plugin**" framework: models, tools, sandboxes, session storage, the UI, and even the agent loop itself are plugins.

This repository is a **community-maintained plugin index**: it organizes DSH plugins scattered across GitHub into browsable categories. No website, no runtime — just a readable, clickable, contributable directory.

- ✅ Official install: `dsh plugin --profile <name> add <pkg>` (forwards to pnpm; npm / git / tarball)
- ✅ Official discovery: npm + the GitHub [`dsh-plugin`](https://github.com/topics/dsh-plugin) topic (**no built-in marketplace**)

## ✨ Why this directory

Several `awesome-dsh-*` lists already exist. This one is different:

- **14 hand-curated categories** with clear boundaries ([taxonomy](docs/taxonomy.md)) — not a flat name dump
- **Star counts + install commands** on every entry — judge popularity and install in one glance
- **Bilingual** (English primary + 中文) with a one-click toggle
- **Inline collapsible browsing** — expand every category right here in the README
- **Machine-readable data** ([web/data.js](web/data.js)) + generation scripts + auto-sync CI

## ⚡ Quick Start

Three ways to use this directory:

1. **Browse** — expand any category below (or jump into a category file); each entry links straight to its GitHub repo.
2. **Search** — press `t` (or `Ctrl+F`) on the repo page and search keywords like `mcp`, `memory`, `TUI`, `multi-agent`.
3. **Consume programmatically** — read [`web/data.js`](web/data.js) (generated from the category files; see [web/README.md](web/README.md)).

## 🔥 Hot Plugins

Top community plugins by GitHub stars:

<!-- hot:start -->

| # | Plugin | Description | ⭐ |
|---|---|---|---|
| 🥇 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | Official core repo: "everything is a plugin", driven by Cordis. | 304140 |
| 🥈 | [dsh-mole (Mole)](https://github.com/tw93/Mole) | Official DSH skill for Mole disk usage, cleanup previews and system health (stars belong to the whole Mole repository). Disk cleanup can delete files; review previews before approving. | 79665 |
| 🥉 | [deepseek-harness-desktop](https://github.com/anywhere-labs/deepseek-harness-desktop) | Modern DeepSeek Harness desktop experience | 38477 |
| 4 | [awesome-dsh-plugin/awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) | Community curated list (105 plugins + sites + badges). | 27408 |
| 5 | [dsh-desktop](https://github.com/dataelement/dsh-desktop) | Cross-platform desktop app | 19350 |
| 6 | [dsh-market](https://github.com/dsh-market/dsh-market) | The plugin market inside DSH: a Settings page to browse and search the full community catalog by category, with confirmed one-click installs and an installed-plugins view. | 15926 |
| 7 | [dsh-web-ui](https://github.com/zhu1090093659/dsh-web-ui) | DSH Web UI plugin and skin collection: task board, Git graph, right panel, mobile remote, skin center | 10952 |
| 8 | [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | Claude Code-style full-screen terminal UI: pixel-whale header, live status line, and streaming thought expansion. | 10052 |
| 9 | [deepseek-ai/awesome-deepseek-agent](https://github.com/deepseek-ai/awesome-deepseek-agent) | Official curated list of DeepSeek agents. | 6577 |
| 10 | [dsh-context](https://github.com/bowenliang123/dsh-context) | Context insight panel: see what the model's context window is made of and how it evolves — composition vs. window size, per-request history, compression/injection events, and per-message token stats. | 5881 |

<!-- hot:end -->

## 📊 Stats

| Metric | Value |
|---|---|
| Plugins listed | **443** entries (443 unique) |
| Categories | **14** top-level |
| Ecosystem reference | `dsh-plugin` topic ~3300+ repos · compat radar 286+ |

## 🗂 Categories

<!-- catindex:start -->

| # | Category | Plugins | Description |
|---|---|---|---|
| 1 | [🛠️ Tools](plugins/tools.md) | 40 | deterministic tools, git, test runners, safe delete |
| 2 | [🧩 Skills](plugins/skills.md) | 22 | engineering discipline, skill migration, book-to-skill |
| 3 | [🔌 MCP](plugins/mcp.md) | 11 | MCP server management, webfetch, vision MCP |
| 4 | [🎨 UI / Skins / Themes](plugins/ui-themes.md) | 67 | skins, themes, generative UI, input enhancements |
| 5 | [🖥️ Desktop / TUI / Mobile](plugins/desktop-tui-mobile.md) | 24 | desktop shells, terminal TUI, mobile, companions |
| 6 | [🤖 Agent Orchestration](plugins/agent-orchestration.md) | 22 | agent teams, plan/execute, A2A, cross-session messaging |
| 7 | [🧠 Context / Memory](plugins/context-memory.md) | 47 | long-term memory, context compression/audit, session control |
| 8 | [👁️ Multimodal / Vision](plugins/multimodal.md) | 20 | image Q&A, OCR, screenshots, computer use |
| 9 | [🔁 Workflow / Automation](plugins/workflow-automation.md) | 36 | deep research, cron, condition wakeup, review loops |
| 10 | [📡 Notifications / Channels](plugins/notifications-channels.md) | 24 | Telegram/WeChat/Feishu bots, SSH, desktop notify |
| 11 | [🌐 Browser / Search](plugins/browser-search.md) | 21 | browser control, scraping, search providers |
| 12 | [🏗️ Infra / Plugin Mgmt](plugins/infrastructure-dev.md) | 59 | plugin managers, health checks, sandboxes, telemetry |
| 13 | [🎮 Fun / Other](plugins/fun-other.md) | 40 | games, pets, stickers, learning, design |
| 14 | [🏛️ Official & Meta](plugins/official-meta.md) | 10 | core repo, awesome lists, compat radar, community hub |

<!-- catindex:end -->

## 📚 Browse All Plugins

Expand any category to browse all plugins inline — no need to leave this page.

<!-- categories:start -->

<details>
<summary>🛠️ Tools · 40</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-toolkit](https://github.com/omdsh-dev/dsh-toolkit) | 33 | Zero-dependency toolkit: time / encoding / json / calculator / csv / regex / markdown / diff / stat / schema — ten deterministic tools in one install. | `dsh plugin add @deepseek-ai/dsh-toolkit` |
| [dsh-tool-calculator](https://github.com/omdsh-dev/dsh-tool-calculator) | 8 | Safe math expression evaluator, zero-dependency recursive-descent parser. | `dsh plugin add @deepseek-ai/dsh-tool-calculator` |
| [dsh-tool-csv](https://github.com/omdsh-dev/dsh-tool-csv) | 3 | Parse/query/aggregate/convert CSV (RFC 4180) with a zero-dependency state-machine parser. | `dsh plugin add @deepseek-ai/dsh-tool-csv` |
| [dsh-tool-diff](https://github.com/omdsh-dev/dsh-tool-diff) | 2 | Structured comparison and unified diffs for text/JSON/CSV/Markdown. | `dsh plugin add @deepseek-ai/dsh-tool-diff` |
| [dsh-tool-encoding](https://github.com/omdsh-dev/dsh-tool-encoding) | 3 | base64/url/hex encoding, common hashes, and UUID generation. | `dsh plugin add @deepseek-ai/dsh-tool-encoding` |
| [dsh-tool-json](https://github.com/omdsh-dev/dsh-tool-json) | 2 | JSON queries with a JMESPath subset. | `dsh plugin add @deepseek-ai/dsh-tool-json` |
| [dsh-tool-markdown](https://github.com/omdsh-dev/dsh-tool-markdown) | 3 | HTML↔Markdown conversion, GFM table normalization, and TOC generation. | `dsh plugin add @deepseek-ai/dsh-tool-markdown` |
| [dsh-tool-regex](https://github.com/omdsh-dev/dsh-tool-regex) | 2 | Test/extract/safe-replace/statically explain regexes without executing code. | `dsh plugin add @deepseek-ai/dsh-tool-regex` |
| [dsh-tool-schema](https://github.com/omdsh-dev/dsh-tool-schema) | 2 | JSON Schema validation: validate/paths/explain/normalize. | `dsh plugin add @deepseek-ai/dsh-tool-schema` |
| [dsh-tool-stat](https://github.com/omdsh-dev/dsh-tool-stat) | 5 | Descriptive statistics, percentiles, frequency distributions, and correlation. | `dsh plugin add @deepseek-ai/dsh-tool-stat` |
| [dsh-tool-time](https://github.com/omdsh-dev/dsh-tool-time) | 3 | Strict ISO 8601 parsing, IANA timezone conversion, and UTC calendar arithmetic. | `dsh plugin add @deepseek-ai/dsh-tool-time` |
| [dsh-tool-git](https://github.com/lxj808624/dsh-tool-git) | 6 | Structured Git tools (status/diff/log/branch/stage/commit/stash/show) with dangerous-command guards | `dsh plugin add dsh-tool-git` |
| [dsh-security-scan](https://github.com/ben7am1n/dsh-security-scan) |  | Scans for secrets and dangerous patterns (API keys/tokens/private keys), zero dependencies | `dsh plugin add dsh-security-scan` |
| [dsh-tool-search](https://github.com/vibeinging/dsh-tool-search) | 1 | Per-agent on-demand tool discovery and progressive schema disclosure. | `dsh plugin add @deepseek-ai/dsh-tool-search` |
| [dsh-custom-tool](https://github.com/omdsh-dev/dsh-custom-tool) | 22 | Create and manage sandboxed JavaScript tools with a Monaco editor and model-driven tool lifecycle. | `dsh plugin add dsh-custom-tool` |
| [dsh-bash-encoding](https://github.com/lhh010/dsh-bash-encoding) | 9 | Auto-detects and decodes Bash output encoding (UTF-16LE/UTF-8/GBK), fixing Chinese mojibake |  |
| [dsh-at-file](https://github.com/omdsh-dev/dsh-at-file) | 583 | Codex-style `@file` mentions: search workspace files in the composer and attach their contents to prompts. | `dsh plugin add dsh-at-file` |
| [dsh-wikilink](https://github.com/zhaoscsc/dsh-wikilink) | 2 | Obsidian-style `[[wikilink]]` mentions: fuzzy-search note titles and attach content | `dsh plugin add dsh-wikilink` |
| [dsh-safe-delete](https://github.com/Qintsg/dsh-safe-delete) | 1 | Safe deletion: moves files to trash/staging instead of permanent deletion, supports recovery (Archived; reference only) |  |
| [dsh-bisect-debug](https://github.com/PangYiMing/dsh-bisect-debug) | 1 | Bisects to locate bug root causes (code/boundary/commit) | `dsh plugin add dsh-bisect-debug` |
| [dsh-payload-capture](https://github.com/Moeblack/dsh-payload-capture) |  | Captures every upstream model API payload to disk as JSON (debug/observability) | `dsh plugin add dsh-payload-capture` |
| [dsh-data-agent](https://github.com/omdsh-dev/dsh-data-agent) | 147 | Let the AI connect to databases and write SQL for you. | `dsh plugin add @deepseek-ai/dsh-data-agent` |
| [dsh-plugin-interpreters](https://github.com/HuanLinOTO/dsh-plugin-interpreters) | 11 | Exposes run_python / run_node tools with configurable interpreter paths | `dsh plugin add @huanlin/dsh-plugin-interpreters` |
| [dsh-cowork](https://github.com/Jesse-njx/dsh-cowork) | 4 | Bounded, cell-addressed `doc_read`/`doc_write` for xlsx / pdf / docx / pptx / ipynb, plus an MCP server and CLI. |  |
| [dsh-plugin-mineru](https://github.com/HuanLinOTO/dsh-plugin-mineru) | 53 | Expose MineRU document parsing tools to the model. | `dsh plugin add @huanlin/dsh-plugin-mineru` |
| [dsh-plugin-sleep](https://github.com/HuanLinOTO/dsh-plugin-sleep) | 9 | Exposes a single `sleep` tool for on-demand pauses (cancelable) | `dsh plugin add @huanlin/dsh-plugin-sleep` |
| [dsh-port-guard](https://github.com/PangYiMing/dsh-port-guard) |  | Port conflict handling (reuse/switch/precise kill) | `dsh plugin add dsh-port-guard` |
| [dsh-scout](https://github.com/omdsh-dev/dsh-scout) | 1 | Read-only environment probing: runtime/versions/resources/ports/services/hardware/workspace | `dsh plugin add @deepseek-ai/dsh-tool-scout` |
| [dsh-nuke-plugin](https://github.com/beijingwahw/dsh-nuke-plugin) | 2 | Transactional plugin-uninstall engine: every destructive action runs validate/preview/execute/undo + Saga rollback, WAL crash recovery, hash-chain audit log, hardlink dedupe and Bayesian success prediction; recycle bin instead of permanent delete. | `dsh plugin add github:beijingwahw/dsh-nuke-plugin` |
| [dsh-qingagent](https://github.com/void2anything/dsh-qingagent) | 2 | Brings the open-source QingAgent writing client into DSH: draft and revise in chat, render the manuscript in a right-hand rice-paper panel (mermaid / drawio / tables / KaTeX), review every change on the page before committing it; 10 tools, requires the QingAgent desktop client. | `dsh plugin add dsh-qingagent` |
| [dsh-webdav-server](https://github.com/weibaohui/dsh-webdav-server) | 1 | WebDAV server: turns a shared directory into a WebDAV service that Windows, macOS and Linux can mount as a local disk, with token authentication, optional read-only mode, configurable directory/port/token, and per-platform mounting guides built into the settings page. | `dsh plugin add @weibaohui/dsh-webdav-server` |
| [dsh-file-share](https://github.com/weibaohui/dsh-file-share) | 1 | Session workspace file manager: adds a \"Files\" tab to the conversation area to browse the current session workspace directory tree and manage it in place (upload, download, mkdir, rename, delete, search), with files mentionable into the composer for the agent to process. | `dsh plugin add @weibaohui/dsh-file-share` |
| [dsh-dashboard](https://github.com/weibaohui/dsh-dashboard) | 3 | Usage dashboard: offline-scans session logs to chart daily/weekly/monthly tokens, estimated costs, model/tool/skill/command leaderboards, output speed, working hours and quality metrics; gridstack+ECharts cards are drag-and-drop composable, with custom formulas and AI arrangement (prompt round-trip import). | `dsh plugin add @weibaohui/dsh-dashboard` |
| [dsh-favorites](https://github.com/weibaohui/dsh-favorites) | 2 | Session bookmarks with folders, notes, session resumption and fork relationships. | `dsh plugin --profile web add @weibaohui/dsh-favorites` |
| [dsh-model-priority](https://github.com/mengge237/dsh-model-priority) | 1 | Adjust model list priority and ordering. | `dsh plugin --profile web add github:mengge237/dsh-model-priority` |
| [dsh-atlas](https://github.com/jameswatt139240-crypto/dsh-ATLAS) |  | Composer mentions for file ranges, skills, plugins and repositories with token estimates. | `dsh plugin --profile web add github:jameswatt139240-crypto/dsh-ATLAS` |
| [artifact-space](https://github.com/majestyjun/artifact-space) |  | Centralized browsing and management of agent artifacts. | `dsh plugin add @xxjxx/artifact-space` |
| [dsh-cbm-autorefresh](https://github.com/xingbei437/dsh-cbm-autorefresh) |  | Automatic CBM refresh tool. |  |
| [gis-workbench](https://github.com/yinchuanqi/gis-workbench) | 4 | GIS workbench based on MapLibre GL JS. | `dsh plugin --profile web add @focus-daima/gis-workbench@0.9.14` |
| [dsh-session-delete](https://github.com/GTilor/dsh-session-delete) | 7 | DSH session deletion management. Session deletion can be permanent; back up first. |  |

</details>

<details>
<summary>🧩 Skills · 22</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-review-skills](https://github.com/ben7am1n/dsh-review-skills) | 1 | Engineering discipline skill pack: code-review/simplify/plan-then-execute/test-first/resolve-conflict | `dsh plugin add dsh-review-skills` |
| [dsh-skillport](https://github.com/Jesse-njx/dsh-skillport) | 7 | Bring your existing Agent Skills (SKILL.md) library to DSH: discover skills across Claude/Codex/Cursor/Gemini paths, inject a progressive-disclosure index, and load bodies on demand. | `dsh plugin add @dsh-skillport/bundle` |
| [dsh-find-skill](https://github.com/Moximxxx/dsh-find-skill) | 4 | Bridges vercel-labs/skills ecosystem: LLM-driven skill search/install/lifecycle management | `dsh plugin add dsh-find-skill` |
| [dsh-plugin-skills](https://github.com/omdsh-dev/dsh-plugin-skills) | 15 | Agent skills for building and testing DSH plugins (scaffolding to layered testing) |  |
| [dsh-book2skill](https://github.com/omdsh-dev/dsh-book2skill) | 3 | Five-stage book-to-skill pipeline (scrape→parse→understand→generate→install) with 3 human checkpoints | `dsh plugin add dsh-book2skill` |
| [dsh-superpowers](https://github.com/codeAnqiang-ma/dsh-superpowers) | 13 | Superpowers (obra/superpowers) as DSH plugin: methodology skills + session guidance | `dsh plugin add dsh-superpowers` |
| [dsh-plugin-code-review](https://github.com/YYTbit/dsh-plugin-code-review) | 3 | Structured code review skills (YYTbit series) | `dsh plugin add dsh-plugin-code-review` |
| [dsh-review-loop](https://github.com/wuxiangru915/dsh-review-loop) | 1 | Incremental diff review: checkpoint queue + web panel + review-feedback injection agent | `dsh plugin add @dsh-plugin/dsh-review-loop` |
| [dsh-plugin-claude-bridge](https://github.com/YYTbit/dsh-plugin-claude-bridge) | 10 | Bridges Claude Code memory/skills/config into DSH | `dsh plugin add dsh-plugin-claude-bridge` |
| [dsh-plugin-codex-bridge](https://github.com/YYTbit/dsh-plugin-codex-bridge) | 4 | Bridges Codex skills/config into DSH | `dsh plugin add dsh-plugin-codex-bridge` |
| [dsh-plugin-opencode-bridge](https://github.com/YYTbit/dsh-plugin-opencode-bridge) | 6 | Bridges OpenCode skills/config into DSH | `dsh plugin add dsh-plugin-opencode-bridge` |
| [dsh-plugin-pi-bridge](https://github.com/YYTbit/dsh-plugin-pi-bridge) | 4 | Bridges pi skills/config into DSH | `dsh plugin add dsh-plugin-pi-bridge` |
| [Code2Skill](https://github.com/leechen298/Code2Skill) | 13 | Generate Functions, MCP tools, workflow Skills, and offline test packages from user-authorized source code. | `dsh plugin add github:leechen298/Code2Skill#v1.1.3` |
| [dsh-reverse-skill](https://github.com/dhicoc/dsh-reverse-skill) | 686 | Complete reverse-skill pack (85 SKILL.md) as a DeepSeek Harness Cordis plugin: reverse engineering, authorized pentesting and security-research skill router. | `dsh plugin add github:dhicoc/dsh-reverse-skill` |
| [dsh-find-plugins](https://github.com/Nagi-ovo/dsh-find-plugins) | 183 | Skill that searches, installs, and verifies GitHub plugins for DSH | `dsh plugin add github:Nagi-ovo/dsh-find-plugins` |
| [forkprobe](https://github.com/Jayden-X-L/forkprobe) | 76 | Compare multiple skills on the same task and pick the winner. | `dsh plugin add github:Jayden-X-L/forkprobe` |
| [dsh-amphoreus](https://github.com/xi-kari/dsh-amphoreus) | 7 | Turns the 13 δ-me13 character skill cards into seat workspaces: per-seat theme and wallpaper, first-turn skill-card injection, chat emotes, per-seat memory and presets, Alt+number seat switching, and a dispatch/handover overview canvas; skill suites load from a local directory. | `dsh plugin add dsh-amphoreus` |
| [skills-management](https://github.com/weibaohui/skills-management) | 49 | Skill marketplace and manager: manage skills from all local coding agents (10+ executors, incl. Claude Code and Codex) in one page and import them into the DSH skill library; built-in market of 6600+ skills, per-skill token-overhead stats, and model visibility control. | `dsh plugin add @weibaohui/skills-management` |
| [omni-learning-anything](https://github.com/ShawnRen57/omni-learning-anything) | 3 | Agent Skill for personalized learning plans and illustrated daily lessons via DSH's native skill directory. |  |
| [dsh-skills-tools](https://github.com/hxlog/dsh-skills-tools) | 3 | DSH skill management tools. | `dsh plugin add dsh-skills-tools` |
| [dsh-skill-starter](https://github.com/ymck-x/dsh-skill-starter) | 2 | Starter skills and Chinese-language engineering workflow skill management. | `dsh plugin --profile desktop add dsh-skill-starter` |
| [dsh-mole (Mole)](https://github.com/tw93/Mole) | 79665 | Official DSH skill for Mole disk usage, cleanup previews and system health (stars belong to the whole Mole repository). Disk cleanup can delete files; review previews before approving. |  |

</details>

<details>
<summary>🔌 MCP · 11</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-mcp-proxy](https://github.com/ben7am1n/dsh-mcp-proxy) |  | Context-saving lazy MCP access | `dsh plugin add dsh-mcp-proxy` |
| [deepseek-harness-plugin-mcp](https://github.com/bobleer/deepseek-harness-plugin-mcp) | 3 | MCP server letting any agent discover/install/run DSH plugins | `dsh plugin add deepseek-harness-plugin-mcp` |
| [dsh-webfetch](https://github.com/withlovehub/dsh-webfetch) | 2 | Zero-dependency webfetch MCP server (clean text/markdown/HTML/JSON, robots.txt compliant, SSRF protection) |  |
| [dsh-search-mcp](https://github.com/gxpppp/dsh-search-mcp) | 10 | Replaces built-in search with search MCP (Tavily/Brave/Exa/Perplexity/DuckDuckGo) | `dsh plugin add dsh-search-mcp` |
| [dsh-oauth-mcp-client](https://github.com/springbrand-lab/dsh-oauth-mcp-client) | 8 | Connects to OAuth 2.1 Streamable HTTP MCP services |  |
| [shadow-vision](https://github.com/WardLu/shadow-vision) | 1 | Open-source MCP vision server giving text-only LLMs image understanding/OCR/UI inspection |  |
| [mcp-bridge](https://github.com/WongJingGitt/mcp-bridge) | 47 | MCP browser bridge enabling web AI to call MCP tools |  |
| [dsh-acp-for-bitfun](https://github.com/bobleer/dsh-acp-for-bitfun) | 10 | ACP bridge between BitFun and DSH. | `dsh plugin add dsh-acp-for-bitfun` |
| [dsh-mcp-skills-board](https://github.com/JasperPengC/dsh-mcp-skills-board) | 3 | Management board for DSH MCP servers and skills. | `dsh plugin --profile desktop add dsh-mcp-skills-board` |
| [callai-seo-mcp](https://github.com/hanshengcc/callai-seo-mcp) | 1 | MCP tools for search engine optimization. | `dsh plugin --profile web add @callaiapi/seo` |
| [dsh-mcp-station](https://github.com/WilShi/dsh-mcp-station) |  | Aggregated MCP marketplace and management entry. Review third-party plugin sources before installation. |  |

</details>

<details>
<summary>🎨 UI / Skins / Themes · 67</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-skins](https://github.com/Moeblack/dsh-skins) | 2 | Web UI skin collection (including the harbor sunset skin) | `dsh plugin add @dsh-external/dsh-web-skins` |
| [dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale) | 3240 | Whale-girl skin series for the DSH Web UI (maid-atelier). |  |
| [dsh-qq2006](https://github.com/LaplaceYoung/dsh-qq2006) | 36 | QQ2006 retro skin |  |
| [dsh-deepcel](https://github.com/Small-tailqwq/dsh-deepcel) | 17 | An Excel-style skin |  |
| [dsh-tonghuashun](https://github.com/AdamPlatin123/dsh-tonghuashun) | 3 | Tonghuashun market-terminal style skin + code-volume K-line panel |  |
| [dsh-plugin-colorscheme](https://github.com/Civitasv/dsh-plugin-colorscheme) | 1 | Color scheme plugin |  |
| [dsh-custom-css](https://github.com/AnacondaKC/dsh-custom-css) | 2 | Custom CSS | `dsh plugin add dsh-custom-css` |
| [dsh-web-background](https://github.com/BruceWu1126/dsh-web-background) | 1 | Web UI background customization |  |
| [dsh-plugin-background](https://github.com/gameswu/dsh-plugin-background) | 10 | Web UI wallpaper customization |  |
| [dsh-chat-width](https://github.com/chen-001/dsh-chat-width) | 6 | Adjusts reply width (terminal-width aware) |  |
| [deepseek-harness-skin](https://github.com/HeiGeAi/deepseek-harness-skin) | 63 | Skinning system with 21 built-in skins plus one-image color scheme generation |  |
| [dsh-homepage-skin](https://github.com/yushi-xxh/dsh-homepage-skin) | 5 | Puts the DeepSeek Harness homepage-style background on dsh web: WebGL fluid, dot grid and digital whale, in dark and light themes. | `dsh plugin --profile web add dsh-homepage-skin` |
| [DSH-better-sidebar](https://github.com/omdsh-dev/DSH-better-sidebar) | 5626 | Full sidebar workbench with file rendering and editing, terminal, Git, and subagents; third-party plugins can register new tabs. | `dsh plugin add dsh-better-sidebar` |
| [dsh-side-panel](https://github.com/ccq1/dsh-side-panel) | 16 | Side panel with file browser, terminal, and Git review for quick file previews. | `dsh plugin add @dsh-external/dsh-side-panel` |
| [ui-status-label](https://github.com/alingalingling/ui-status-label) | 51 | Customize the "deep diving" thinking status label to anything you like. | `dsh plugin add dsh-ui-status-label` |
| [dsh-web-archive](https://github.com/renat3u/dsh-web-archive) | 6 | Collapse noisy messages (Think, Bash, etc.) in conversations. | `dsh plugin add dsh-web-archive` |
| [dsh-milestone](https://github.com/SnowCrescenter-tech/dsh-milestone) | 25 | Right-side dot-timeline rail: jump between user messages. | `dsh plugin add dsh-milestone` |
| [dsh-spotlight](https://github.com/0xsline/dsh-spotlight) | 23 | Keyboard-first command palette for the DSH Web UI. | `dsh plugin add @dsh-external/dsh-spotlight` |
| [dsh-deeplink](https://github.com/qyw233/dsh-deeplink) | 4 | Deep links: open a specific session or workspace via `?session=` / `?workspace=`. | `dsh plugin add @dsh-community/dsh-deeplink` |
| [dsh-diff-viewer](https://github.com/lehhair/dsh-diff-viewer) | 24 | PiUI-style diff viewer replacing the stock DiffBlock for write/edit tool calls. | `dsh plugin add @dsh-external/dsh-diff-viewer` |
| [dsh-drag-and-drop](https://github.com/bill9109/dsh-drag-and-drop) | 20 | Cross-platform file drag-and-drop with raw path insertion, no file copying. | `dsh plugin add @bill9109/dsh-drag-and-drop` |
| [ex-setting](https://github.com/omdsh-dev/ex-setting) | 1 | Settings extensions for DSH. | `dsh plugin add @deepseek-ai/dsh-ex-setting` |
| [dsh-annotation](https://github.com/omdsh-dev/dsh-annotation) | 174 | Select text → annotate → send with your message; replies map back to each annotation. | `dsh plugin add @omdsh-dev/dsh-annotation` |
| [dsh-prompt-studio](https://github.com/Moeblack/dsh-prompt-studio) | 3 | Edit user and built-in system-prompt sections with live preview. | `dsh plugin add dsh-prompt-studio` |
| [dsh-prompt-persona](https://github.com/Xilin3/dsh-prompt-persona) | 16 | Edit the system prompt (deployment persona) from settings with live preview | `dsh plugin add @xilin3/dsh-prompt-persona` |
| [dsh-local-filetree](https://github.com/Mongfayi/dsh-local-filetree) |  | Show the current session workspace file tree in the right detail column (lazy-loaded, read-only) | `dsh plugin add dsh-local-filetree` |
| [dsh-sticky-disclosure](https://github.com/Han-1413141/dsh-sticky-disclosure) | 2 | One-click collapse of every expanded section (Think rows, tool cards) with a live-count pill and a customizable hotkey. | `dsh plugin add dsh-sticky-disclosure` |
| [dsh-token-usage](https://github.com/hashdiana/dsh-token-usage) | 2 | Prettier token usage bar: context, input/output, cache breakdown, time-to-first-token | `dsh plugin add dsh-token-usage` |
| [TokenLedger](https://github.com/zh667/TokenLedger) | 204 | Track local DSH token usage by relay site, project and model, and show account balance and subscription quota cycles. | `dsh plugin --profile web add github:zh667/TokenLedger` |
| [dsh-web-billing](https://github.com/bpc-oss/dsh-web-billing) | 11 | RMB/USD token billing: official peak/off-peak auto pricing, per-provider/source cost grouping, budget and balance views, CSV/JSON export. | `dsh plugin --profile web add github:bpc-oss/dsh-web-billing` |
| [dsh-plugin-usage-meter](https://github.com/fancr-code/dsh-plugin-usage-meter) | 6 | API usage/cost/balance dashboard: pill usage bar with peak/off-peak labels, per-model stacked bar chart by day / last 7 days, model distribution, budget alerts and a cross-session ledger. | `dsh plugin add dsh-plugin-usage-meter` |
| [dsh-model-config-sync](https://github.com/LiangYin233/dsh-provider-model-configurator) | 18 | Advanced model configurator applying pi-ai presets to custom providers in one click (Archived; under observation) |  |
| [dsh-web-ui](https://github.com/zhu1090093659/dsh-web-ui) | 10952 | DSH Web UI plugin and skin collection: task board, Git graph, right panel, mobile remote, skin center | `dsh plugin add dsh-web-ui` |
| [dsh-plugin-open-app](https://github.com/2nd1st/dsh-plugin-open-app) | 10 | Brings open-mcp-apps into DSH: one sidebar container per MCP app (own workspace, session and App mode), an agent status strip, inline chat rendering and an App Store. | `dsh plugin --profile web add @2nd1st/dsh-plugin-open-app` |
| [dsh-ui-hub](https://github.com/Han-1413141/dsh-ui-hub) | 4 | UI butler: fold and toggle official/plugin UI by section, drag to move and resize, with collision avoidance and one-click auto layout. | `dsh plugin --profile web add github:Han-1413141/dsh-ui-hub` |
| [dsh-easyrewrite](https://github.com/Renzic-Stone/DSH-EasyRewrite) | 147 | Inline edit & recall for user message bubbles in DSH Web: lazy commit, seamless replacement, version pager, auto draft backup, trilingual i18n. | `dsh plugin add dsh-easyrewrite` |
| [dsh-meow-smooth](https://github.com/Phant0Meow/dsh-meow-smooth) | 68 | Mobile-first UX polish for the DSH Web UI (composer auto-fold, phone enter-as-newline, compact sidebar/header, zoom lock) plus task/permission/question notifications (Web Push / Bark webhook) with zero dsh changes. | `dsh plugin add meow-smooth` |
| [dsh-visualize](https://github.com/Nagi-ovo/dsh-visualize) | 362 | In-conversation generative UI: the model renders interactive HTML cards into the chat stream, with streaming preview and sandboxed rendering. | `dsh plugin add @dsh-external/dsh-visualize` |
| [dsh-genui](https://github.com/omdsh-dev/dsh-genui) | 1215 | Interactive UI components rendered inline in replies: layout, charts, forms, quizzes, mermaid, 3D scenes, and an action event loop back to the model. | `dsh plugin add @omdsh-dev/dsh-genui` |
| [web-components](https://github.com/omdsh-dev/web-components) | 1 | Web Components support. | `dsh plugin add @deepseek-ai/dsh-client-web-component` |
| [dsh-openpencil](https://github.com/ZSeven-W/dsh-openpencil) | 277 | OpenPencil design preview and editing plugin. | `dsh plugin add @zseven-w/dsh-openpencil` |
| [dsh-approval-hotkeys](https://github.com/SiriLee/dsh-approval-hotkeys) | 3 | Keyboard shortcuts for the approval panel: Enter approves once, Esc rejects, Esc pauses — keyboard-driven review. | `dsh plugin add dsh-approval-hotkeys` |
| [dsh-billing-badge](https://github.com/devacc8/dsh-billing-badge) | 1 | A pill in the composer stats row after the native cache-hit reading: peak/off-peak dot with switch countdown; click for a panel with the balance split into total / granted / topped up and API availability, with the currency taken from the API response. | `dsh plugin --profile web add dsh-billing-badge` |
| [dsh-round-rightclick](https://github.com/hmr-BH/dsh-round-rightclick) |  | Radial right-click menu on conversation turns in the DSH Web GUI: fork a new session from a chosen turn, interrupt a running generation, copy the working-directory path, copy the session ID, reveal the working directory in the file manager, and export the session log as a ZIP. | `dsh plugin add dsh-round-rightclick` |
| [dsh-worktree](https://github.com/alpacachen/dsh-worktree) | 2 | Minimal Git worktree manager: one button and one dialog create a task-branch worktree and open it directly as a DSH workspace. | `dsh plugin --profile web add @alpacachen/dsh-simple-worktree` |
| [dsh-settings-ui](https://github.com/weibaohui/dsh-settings-ui) | 6 | Settings-window customisation: resize the native settings window (fullscreen / presets / custom size) and set its background opacity and background (theme / colour / image), adjustable on the fly from a floating ball. | `dsh plugin add @weibaohui/dsh-settings-ui` |
| [dsh-park-notes](https://github.com/kevin-zx/dsh-park-notes) |  | Jot down topics to come back to while waiting for the model: a persistent "talk later" note strip above the composer, zero interruption, saved with the session and insertable into the draft with one click. | `dsh plugin --profile web add github:kevin-zx/dsh-park-notes` |
| [dsh-tool-indent](https://github.com/Asheep233/dsh-tool-indent) | 1 | Indent tool calls and customize summary dimming and line spacing. | `dsh plugin --profile web add github:Asheep233/dsh-tool-indent` |
| [dsh-aide](https://github.com/PrismScopes/dsh-aide) | 2 | Integrated AI and IDE workbench for DSH. | `dsh plugin --profile web add dsh-aide` |
| [dsh-boot-sequence-NICE](https://github.com/gxz19940730-blip/dsh-boot-sequence-NICE) | 1 | Configurable DSH boot sequence using user-provided video and images. | `dsh plugin --profile desktop add github:gxz19940730-blip/dsh-boot-sequence-NICE` |
| [dsh-composer-ease](https://github.com/mengge237/dsh-composer-ease) | 2 | Composer auto-pairing, wrap-selection, and word/file completion. |  |
| [dsh-sidebar-tidy](https://github.com/weibaohui/dsh-sidebar-tidy) | 1 | Sidebar organization and decluttering. | `dsh plugin --profile web add @weibaohui/dsh-sidebar-tidy` |
| [dsh-usage-chart](https://github.com/Max-Samson/dsh-usage-chart) | 9 | Charts for model usage and consumption. | `dsh plugin --profile web add dsh-usage-chart` |
| [dsh-sidebar-density](https://github.com/LUgABeEEE/dsh-sidebar-density) | 1 | Adjust DSH sidebar density and layout. |  |
| [dsh-model-tidy](https://github.com/star-Cosmo/dsh-model-tidy) | 8 | Hide, rename and reorder models and providers. |  |
| [dsh-theme-un](https://github.com/muzapar00/united_nation_skin_deepseek_harness) | 1 | United Nations-inspired skin with a language picker. | `dsh plugin --profile web add github:muzapar00/united_nation_skin_deepseek_harness` |
| [dsh-quote-context](https://github.com/Yhx888/dsh-quote-context) |  | Quote selected conversation text, annotate it and jump back to the source. | `dsh plugin --profile web add github:Yhx888/dsh-quote-context` |
| [dsh-mindmap-live](https://github.com/SSShooter/dsh-mindmap-live) | 4 | Live mind maps in conversations. |  |
| [DeepSeek-Usage](https://github.com/sdiwenchen-lang/DeepSeek-Usage) | 3 | Official-account balances and billing alongside local session token analytics. Uses signed-in account session and usage data. |  |
| [dsh-whale-trail](https://github.com/ShawnRen57/dsh-whale-trail) | 3 | Whale Trail: local achievements, marine collectibles and a pixel aquarium. |  |
| [dsh-quote-reply](https://github.com/gf691271/dsh-quote-reply) | 1 | Quote replies to conversation messages. | `dsh plugin add dsh-quote-reply` |
| [dsh-artifacts](https://github.com/modusensus/dsh-artifacts) |  | Artifact display panel. |  |
| [dsh-prompt-optimizer](https://github.com/ViewWay/dsh-prompt-optimizer) | 4 | Multi-round prompt rewriting with role/skill awareness and previews. | `dsh plugin --profile web add @yimiliya/dsh-prompt-optimizer-bundle` |
| [dsh-zhuoer-theme](https://github.com/zuoyunlai/dsh-zhuoer-theme) | 57 | Theme presets and custom editor with AI-generated color schemes. |  |
| [dsh-fluent-korean](https://github.com/mubaid/dsh-fluent-korean) |  | Switchable Korean output style. |  |
| [dsh-prompt-hub](https://github.com/encoyang/dsh-prompt-hub) | 1 | Prompt template library with categories, favorites, search and variable filling. | `dsh plugin --profile web add dsh-prompt-hub` |
| [dsh-research-graph](https://github.com/benz-ai-x/dsh-research-graph) | 9 | Research conversation graph with branching, merging and knowledge cards. | `dsh plugin --profile web add @benz-ai-x/dsh-research-graph@0.2.2-rc.5` |

</details>

<details>
<summary>🖥️ Desktop / TUI / Mobile · 24</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | 10052 | Claude Code-style full-screen terminal UI: pixel-whale header, live status line, and streaming thought expansion. | `dsh plugin add dsh-cc-tui` |
| [dsh-tianshu-tui](https://github.com/huiliyi37/dsh-tianshu-tui) | 326 | A terminal UI (TUI) for DeepSeek Harness. | `dsh plugin add @huiliyi37/dsh-tianshu-tui` |
| [dsh-pi-tui](https://github.com/lqhl/dsh-pi-tui) | 2 | Pi TUI frontend: streaming markdown, thinking collapse, tool cards, slash commands |  |
| [deepseek-harness-tui](https://github.com/gxinxing/deepseek-harness-tui) | 13 | Native terminal TUI built with Ink/React | `dsh plugin add deepseek-harness-tui` |
| [dsh-tui](https://github.com/dsh-tui/dsh-tui) | 50 | Claude Code-style terminal UI (out-of-tree bundle) | `dsh plugin add @dsh-tui/dsh-tui` |
| [oh-dsh](https://github.com/hust-open-atom-club/oh-dsh) | 318 | Community distribution: TUI, desktop, and Web UI as one bundle with layered installation. | `dsh plugin add @oh-dsh/desktop` |
| [deepseek-harness-desktop](https://github.com/chyra-moon/deepseek-harness-desktop) | 19 | Native Windows desktop shell: 1:1 official Web UI, built-in server hosting, tray residency |  |
| [deepseek-harness-desktop](https://github.com/Easyhoov/deepseek-harness-desktop-windows) | 3 | Unofficial in-process Windows desktop app (tray, native notifications, IPC) |  |
| [dsh-desktop](https://github.com/bruc3van/dsh-desktop) | 126 | Community-maintained unofficial desktop client (reuse official instance or built-in runtime) |  |
| [dsh-desktop](https://github.com/zsyu9779/dsh-desktop) | 13 | Wails (Go) desktop shell, Codex-style native app |  |
| [dsh-desktop](https://github.com/mrbbbaixue/dsh-desktop) | 6 | .NET 10 WPF + WebView2 desktop launcher |  |
| [dsh-desktop](https://github.com/dataelement/dsh-desktop) | 19350 | Cross-platform desktop app |  |
| [dsh-desktop-electron](https://github.com/Void0312Aurora/dsh-desktop-electron) | 3 | Cross-platform Electron desktop shell (tray resident, no bundled Node) (Archived; reference only) |  |
| [deepseek-harness-desktop](https://github.com/anywhere-labs/deepseek-harness-desktop) | 38477 | Modern DeepSeek Harness desktop experience |  |
| [Deepseek-Harness-Desktop](https://github.com/ChisaAlter/Deepseek-Harness-Desktop) | 219 | Electron desktop shell with themes, wallpapers, and tray; chat stays on official dsh web | `dsh plugin add deepseek-harness-desktop` |
| [dsh-tray-launcher](https://github.com/fancr-code/dsh-tray-launcher) | 8 | Windows tray launcher: runs dsh web without a window, right-click tray to switch icons (Liangzu / whale-girl / DeepSeek / custom); quitting quits all. |  |
| [dsh-work](https://github.com/vibeinging/deepseek-harness-desktop-app) | 429 | Local AI workspace: unified Session, files, data analysis, MCP, and Office |  |
| [Cetus](https://github.com/william-jin-cmu/cetus) | 154 | Unified desktop client for multiple agent runtimes, including DeepSeek Harness, Claude Code and Codex. |  |
| [dsh-mobile](https://github.com/lehhair/dsh-mobile) | 26 | Mobile client (⚠️ dsh-external, public availability unverified) |  |
| [deepseek-harness-tui](https://github.com/openma-ai/deepseek-harness-tui) | 89 | A Rust/ratatui terminal client that speaks the DSH SDK JSON-RPC protocol directly and runs standalone or as a profile bundle. | `dsh plugin add github:openma-ai/deepseek-harness-tui` |
| [dsh-ssh-tui](https://github.com/cyjyyd/dsh-ssh-tui) | 3 | DSH terminal over jump hosts and high-latency SSH: plain ANSI with incremental repaint; the session survives an SSH disconnect and `--resume` reattaches. | `dsh plugin --profile tui add dsh-ssh-tui` |
| [dsh-adapt-packs](https://github.com/LUgABeEEE/dsh-adapt-packs) | 2 | Mobile adaptation packs and compatibility list. | `dsh plugin add dsh-adapt-packs` |
| [Rowel](https://github.com/0x5446/rowel) | 7 | Native iPhone client for DSH. Remote client: review device pairing and authorization. |  |
| [DSH-Mobile-Agent-Remote](https://github.com/GamePlayer-1001/DSH-Mobile-Agent-Remote) | 5 | Mobile remote access to DSH agents. Review authentication before enabling remote task and approval access. |  |

</details>

<details>
<summary>🤖 Agent Orchestration · 22</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-agent-teams](https://github.com/NanmiCoder/dsh-agent-teams) | 3551 | AgentTeams multi-agent teams. | `dsh plugin add dsh-agent-teams` |
| [dsh_workflow](https://github.com/icetomoyo/dsh_workflow) | 158 | UltraCode-style multi-agent orchestration: a generatable, savable, governable, observable, resumable workflow layer. | `dsh plugin add @dsh-external/workflow` |
| [dsh-meta-orchestrator](https://github.com/jiruidai/dsh-meta-orchestrator) | 8 | Model-native meta-agent synthesizing task-specific workflows at runtime and coordinating tools/subagents | `dsh plugin add dsh-meta-orchestrator` |
| [dsh-crosstalk](https://github.com/Jesse-njx/dsh-crosstalk) | 5 | Cross-session messaging for DSH: any session on the machine can list and message any other, Claude Code-style, via a local heartbeat registry and inbox. | `dsh plugin add @dsh-crosstalk/bundle` |
| [dsh-agent-messaging](https://github.com/happyren/dsh-agent-messaging) | 7 | Cross-session agent-to-agent message delivery (addressed by session name) | `dsh plugin add dsh-agent-messaging` |
| [dsh-interconnect](https://github.com/Chinesezjc/dsh-interconnect) | 46 | Cross-instance message and event handoff between DSH instances via an interconnect server. | `dsh plugin add dsh-interconnect` |
| [dsh-session-hub](https://github.com/Asaiuta/dsh-session-hub) | 7 | Aggregate and natively control DSH sessions across servers (hub gateway + official UI bridge) | `dsh plugin add dsh-session-hub` |
| [dsh-plugin-yet-another-subagent](https://github.com/HuanLinOTO/dsh-plugin-yet-another-subagent) | 18 | Configurable subagent profiles plus live tool-call/token display and sub-session jump | `dsh plugin add @huanlin/dsh-plugin-yet-another-subagent` |
| [dsh-a2a](https://github.com/dpskh/dsh-a2a) | 12 | Agent2Agent mesh interconnection ⚠️ dsh-external, public availability unverified |  |
| [dsh-devices](https://github.com/polaris-smart/dsh-devices) | 9 | Decentralized multi-device fleet: mDNS discovery + key pairing + SSH cross-network control + SFTP file transfer; auto-registers 6 fleet tools in dsh sessions (zero npm dependencies). | `dsh plugin add dsh-devices` |
| [dsh-wait-guard](https://github.com/dn4hjtcr9s-del/dsh-wait-guard) |  | Turn-exit gate for the main agent: the turn cannot stop while any descendant subagent is still running; it leaves as soon as the message arrives, and after a timeout injects one reminder and leaves anyway. | `dsh plugin add github:dn4hjtcr9s-del/dsh-wait-guard` |
| [lunheng-article-pipeline-dsh](https://github.com/zuoyunlai/lunheng-article-pipeline-dsh) | 30 | Lunheng: a deep long-form writing pipeline with a controller and 9 independent roles (literature / data / case retrieval, analysis, writing, critique, audit, final check, peer review) across 6 stages, with 4 human checkpoints, triangulation, 23 mechanical final checks and G0-G14 independent audits. | `dsh plugin add lunheng-article-pipeline` |
| [dsh-product-subagent-console](https://github.com/Jokasa7/dsh-product-subagent-console) | 2 | Conversation-level multi-agent workbench: edit the task plan, watch the real sub-session tree, compare the plan against actual runs, and generate an evidence-based recovery preview. |  |
| [dsh-smart-title](https://github.com/weibaohui/dsh-smart-title) | 9 | Smart session titles for DSH: after each conversation turn an independent auxiliary LLM call summarizes the full user+assistant transcript into a title that follows the session's real topic instead of echoing the first message; the first message is titled instantly, failed built-in titles auto-retry on later turns, manual renames are never overwritten, and subagent/fork sessions are skipped. | `dsh plugin add @weibaohui/dsh-smart-title` |
| [experts-management](https://github.com/weibaohui/experts-management) | 4 | Expert manager: manage ntd-format experts and expert teams (plugin.json + Agent MD + skill sets), browse and install from a built-in market of 50+ experts, and run tasks in an expert persona via `/expert-<name>` without consuming model directory tokens. | `dsh plugin add @weibaohui/experts-management` |
| [dsh-agent-mailbox](https://github.com/polaris-smart/dsh-agent-mailbox) | 1 | Project-scoped cross-agent mailbox and task board bridging agent-mailbox. |  |
| [dsh-agent-team](https://github.com/Contexera/dsh-agent-team) | 159 | Persistent agent teams with cross-session identities, memory, skills, channels and task threads. | `dsh plugin --profile web add @contexera/dsh-agent-team@0.2.9` |
| [dsh-orquestrator](https://github.com/frederico-kluser/dsh-orquestrator) | 1 | Configure subagent models, reasoning-effort ceilings and output-token caps. | `dsh plugin --profile web add github:frederico-kluser/dsh-orquestrator` |
| [dsh-subagent-watchdog](https://github.com/Lequait/dsh-subagent-watchdog) |  | Notify the parent agent when a subagent exits after an upstream failure. |  |
| [LMTAgent](https://github.com/ECCVIK/LMTAgent) | 2 | Multi-agent orchestration and collaboration. | `dsh plugin add github:ECCVIK/LMTAgent` |
| [dsh-mini-superagent](https://github.com/wychmod/dsh-mini-superagent) | 6 | Dispatch tasks to independent background subagents and return their reports to the main session. |  |
| [dsh-science-plugin](https://github.com/SPYfighting/dsh-science-plugin) |  | Research workbench for DSH. | `dsh plugin --profile web add dsh-science-plugin@latest` |

</details>

<details>
<summary>🧠 Context / Memory · 47</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-memory-evolve](https://github.com/csyangwen/dsh-memory-evolve) | 1075 | Cross-session long-term memory plus background self-evolution (five-track memory, git branch awareness, skill evolution) |  |
| [billion-context-dsh](https://github.com/Tyan66666/billion-context-dsh) | 171 | Model-driven context compression (ACP) where the model decides when to compress (ported from billion-context-pi) |  |
| [dsh-memory](https://github.com/Jesse-njx/dsh-memory) | 1 | Cited memory over DSH's lossless session log: distilled facts carry `(sessionId, eventRange)` citations that expand back to the exact original log excerpt. | `dsh plugin add @dsh-memory/bundle` |
| [dsh-memory](https://github.com/ben7am1n/dsh-memory) |  | Cross-session SQLite persistent memory | `dsh plugin add dsh-memory` |
| [dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) | 1403 | Deep Mnemon integration: local three-tier memory (Runtime Memory, retrievable Documents, supervised Memory Spaces). | `dsh plugin add dsh-mnemon` |
| [nowledge-mem-deepseek-harness](https://github.com/nowledge-co/nowledge-mem-deepseek-harness) | 10 | One memory layer for every AI tool and agent: Context Bundle injection, prompt-time recall, MCP tools, and turn-end DSH thread capture. | `dsh plugin add nowledge-mem-deepseek-harness` |
| [dsh-plugin-meta-memory](https://github.com/YYTbit/dsh-plugin-meta-memory) | 9 | Structured long-term memory system | `dsh plugin add dsh-plugin-meta-memory` |
| [dsh-kb-sieve](https://github.com/omdsh-dev/dsh-kb-sieve) | 4 | Build auditable KB packs (SQLite FTS5) from md/txt/docx/pdf with deterministic retrieval and original-text reading. | `dsh plugin add @dsh-external/dsh-kb-sieve` |
| [dsh-llm-wiki](https://github.com/detpecca/dsh-llm-wiki) | 4 | Manage the LLM-Wiki knowledge base from an agent (wiki_search/read/stats/ingest, etc.) | `dsh plugin add @detpecca/dsh-llm-wiki` |
| [dsh-continual-evolve](https://github.com/ZK-Andy/dsh-continual-evolve) | 23 | Continual self-evolution: versioned, auditable, rollback-safe harness state (prompts, memory, skills, subagent specs) refined from session trajectories, with review gates and hot-reloaded skills. | `dsh plugin add dsh-continual-evolve` |
| [dsh-meow-memory](https://github.com/Phant0Meow/dsh-meow-memory) | 447 | Cross-session project memory: layered SQLite storage with keyword/semantic retrieval, per-message hit injection and windowed consolidation. | `dsh plugin add github:Phant0Meow/dsh-meow-memory` |
| [dsh-context-doctor](https://github.com/Zhenyu98/dsh-context-doctor) | 83 | Context injection audit: token costs of instruction chains / skill catalogs / tool schemas, duplicate and conflict detection. | `dsh plugin add dsh-context-doctor` |
| [context-vista](https://github.com/GooodWei/context-vista) | 12 | A right-side floating panel and /context command for DeepSeek Harness — a live donut chart of context token usage, allocation, and estimated cost. | `dsh plugin add context-vista` |
| [distill](https://github.com/LoserFox/distill) | 27 | Automatic conversation distillation: background subagent reflection + skill create/update. | `dsh plugin add @loserfox/distill` |
| [dsh-context](https://github.com/bowenliang123/dsh-context) | 5881 | Context insight panel: see what the model's context window is made of and how it evolves — composition vs. window size, per-request history, compression/injection events, and per-message token stats. | `dsh plugin add dsh-context` |
| [dsh-turn-rewind](https://github.com/Anionex/dsh-turn-rewind) | 162 | Rewind conversation and workspace state, powered by a persistent Change Ledger. | `dsh plugin add @dsh-external/turn-rewind` |
| [dsh-undo](https://github.com/LingLambda/dsh-undo) | 4 | Context undo/redo: roll back to the previous completed step and restore | `dsh plugin add dsh-undo` |
| [dsh-recall](https://github.com/Mongfayi/dsh-recall) | 3 | Message recall: an undo button per user message deleting that turn and everything after (no code changes) | `dsh plugin add dsh-recall` |
| [dsh-sidechain](https://github.com/omdsh-dev/dsh-sidechain) | 15 | `/side` persistent side sessions and `/btw` one-off side questions running in temporary forks | `dsh plugin add @dsh-external/dsh-sidechain` |
| [dsh-message-edit](https://github.com/Moeblack/dsh-message-edit) | 57 | Branch-based message editing, reroll, retry, and a version timeline. | `dsh plugin add dsh-message-edit` |
| [dsh-session-search](https://github.com/Tieboyh/dsh-session-search) | 1 | Index-free full-text search across dsh/Codex/Claude/pi/OpenCode sessions |  |
| [dsh-chat-import](https://github.com/Nwflower/dsh-chat-import) | 356 | Import full-fidelity chat histories from 13 coding agents (Claude Code, Codex, ChatGPT, Cursor, Gemini, opencode, and more) as resumable DeepSeek Harness sessions, with reverse export back to Claude Code. | `dsh plugin add dsh-chat-import` |
| [dsh-claude-move](https://github.com/PerryLink/dsh-claude-move) | 38 | Migrate Claude Code sessions/memory/skills/CLAUDE.md to DSH | `dsh plugin add dsh-claude-move` |
| [taskfold](https://github.com/yindf/taskfold) | 12 | Fold finished agent work into one titled summary so long sessions stay readable and requests stay cheap; the original content of every fold can be read back verbatim on demand. | `dsh plugin add dsh-taskfold` |
| [dsh-rewind](https://github.com/SiriLee/dsh-rewind) | 390 | In-place rewind (Claude Code /rewind semantics): a button next to each user message truncates the model context back to any message, with optional Claude Code-style file rollback. | `dsh plugin add dsh-rewind-plugin` |
| [dsh-memory_rollout](https://github.com/Bionic-forest/dsh-memory_rollout) | 2 | Codex-style durable session memory for DSH: one draft per session, layered disclosure, restrained and passive, idempotent consolidation — remembers facts, preferences and decisions across sessions with verifiable citations. | `dsh plugin add dsh-memory_rollout` |
| [dsh-squeeze-command](https://github.com/hardes11/dsh-squeeze-command) | 1 | Manual budget-targeted context compression: the conversation model picks the ranges to summarize and a cheap flash-tier model route writes the checkpoint summaries; install with `dsh plugin add dsh-squeeze-command`. | `dsh plugin add dsh-squeeze-command` |
| [dsh-kb](https://github.com/weibaohui/dsh-kb) | 16 | Team knowledge base for offline knowledge sharing (FDE box scenario): browse, full-text search and refinement entry points; raw material is queued automatically and distilled into wiki pages by a serial bot session (Karpathy LLM Wiki pattern: immutable raw, two-step refinement, log stream, monthly lint). | `dsh plugin add @weibaohui/dsh-kb` |
| [dsh-memento](https://github.com/PerryLink/dsh-memento) | 150 | Bounded, layered, approval-gated, auditable cross-session memory: a typed `ctx.memory` seam with a zero-dependency SQLite provider, a `memory` tool, and frozen snapshot injection; every write passes the approval gate and stays reconstructable from the session log. | `dsh plugin add dsh-memento` |
| [hermes-loop](https://github.com/weibaohui/hermes-loop) | 17 | Automatic retrospective: when a conversation wraps up, valuable lessons are distilled into reusable skills in the skill library, with an approval mode and library governance (archive/restore, never hard delete). | `dsh plugin add @weibaohui/hermes-loop` |
| [dsh-session-manager](https://github.com/SunshineR04/dsh-session-manager) | 3 | Archived-session management: list, restore or permanently delete archived sessions from the settings page (physical delete, no backup layer), with a red delete item in the session menu; an already-open session can be deleted immediately (tombstoned, cleaned up after restart). | `dsh plugin add github:SunshineR04/dsh-session-manager` |
| [context-razor](https://github.com/weibaohui/context-razor) | 3 | Context trimmer: lists the current session's context entries with role, preview and ≈token estimate (cl100k), highlights over-threshold items, and removes selected entries exactly without LLM summarization. | `dsh plugin add @weibaohui/context-razor` |
| [dsh-tool-user-memory](https://github.com/IAMLieutenant/dsh-tool-user-memory) | 4 | Local Markdown user and project memory with history, archiving and migration rollback. |  |
| [dsh-ctx-budget](https://github.com/LUgABeEEE/dsh-ctx-budget) | 1 | Context budget auditing and compaction assistance. |  |
| [dsh-context-rescue](https://github.com/Lequait/dsh-context-rescue) | 2 | Context overflow recovery and model-free compaction. |  |
| [dsh-study-mode](https://github.com/waspqj/dsh-study-mode) | 1 | Study mode with an agent preset and knowledge-base sidebar. | `dsh plugin --profile web add dsh-study-mode` |
| [solopup-memory](https://github.com/OakcoderX/solopup-memory) | 6 | Long-term memory tooling for DSH. | `dsh plugin --profile desktop add solopup-memory` |
| [ai-context-doctor](https://github.com/WJDdidi-1/ai-context-doctor) | 1 | Finds files that may be sensitive or unnecessary for AI coding-agent context. |  |
| [task-passport](https://github.com/dongsheng123132/task-passport) | 10 | Task context and handoff information management. | `dsh plugin --profile web add task-passport@0.3.2` |
| [dsh-docsmint](https://github.com/HiAi-gg/dsh-docsmint) | 1 | Document and knowledge workspace. | `dsh plugin --profile web add @hiai-gg/dsh-docsmint` |
| [dsh-sidecar](https://github.com/jam2h/dsh-sidecar) | 2 | Side chats grounded in a compressed main-thread catalog. | `dsh plugin --profile desktop add @jam2h/dsh-sidecar` |
| [dsh-evolution](https://github.com/veritaswiki/dsh-evolution) | 3 | Post-turn skill review, approval gates and version rollback. | `dsh plugin --profile web add github:veritaswiki/dsh-evolution` |
| [dsh-auto-context](https://github.com/ASD-2233996/dsh-auto-context) |  | Automatic AI context management. | `dsh plugin --profile web add @asd2233996/dsh-auto-context` |
| [dsh-memory-domains](https://github.com/lmx494/dsh-memory-domains) | 1 | Domain-scoped AI-drafted, human-approved memory cards with sources and review history. | `dsh plugin --profile desktop add dsh-memory-domains` |
| [dsh-session-continuity](https://github.com/ymck-x/dsh-session-continuity) | 4 | Injects a compact continuity pointer from the previous session into a new one. |  |
| [dsh-sieve](https://github.com/Sev7eEn7/dsh-sieve) | 102 | Filters tool output, trims stale context and progressively discloses skills. | `dsh plugin --profile web add dsh-sieve@0.4.1` |
| [qing-self](https://github.com/malabananclauss-rgb/qing-self) |  | Cross-model continuity through layered memory, decision cards and handoff bundles. |  |

</details>

<details>
<summary>👁️ Multimodal / Vision · 20</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [modlens](https://github.com/liustack/modlens) | 5263 | Vision bridge for text-only models: paste an image, get structured JSON evidence (OCR, layout, semantics). | `dsh plugin add @liustack/modlens` |
| [dsh-vision-toolkit](https://github.com/Anionex/dsh-vision-toolkit) | 962 | Vision tasks for text-only models: intent-aware image Q&A, long-screenshot OCR, UI reproduction, grounding, and pixel diff. | `dsh plugin add @dsh-external/dsh-vision-toolkit` |
| [agent-vision-toolkit](https://github.com/Anionex/agent-vision-toolkit) | 1272 | General agent vision toolkit and skills (multi-image understanding and GUI automation) |  |
| [dsh-vision](https://github.com/william-jin-cmu/dsh-vision) | 32 | view_image tool bridging any OpenAI-compatible VLM (defaults to Zhipu's free tier) |  |
| [dsh-vision-LMstudio](https://github.com/TiankunDai/dsh-vision-LMstudio) |  | Call local vision models via LM Studio |  |
| [dsh-vision-proxy](https://github.com/Flyvhidbwo/dsh-vision-proxy) | 16 | DeepSeek brain + automatic image transcription: attach images in the GUI and each one is transcribed to text via any OpenAI-compatible VLM before reaching the text-only DeepSeek — a keyed fast path (default qwen3.7-flash; DashScope/Zhipu/OpenRouter or any OpenAI-compatible endpoint) with your own key, or local Ollama auto-detected with zero config. | `dsh plugin add dsh-vision-proxy` |
| [dsh-plugin-deepeye](https://github.com/Favio8/dsh-plugin-deepeye) | 3 | DeepEye vision plugin: image description, OCR, VQA, UI layout, and clipboard analysis | `dsh plugin add dsh-plugin-deepeye` |
| [deepseek-omnimodal](https://github.com/good-boy4069/Deepseek-omnimodal) | 4 | Open-source multimodal MCP plugin recognizing/generating images, video, and audio via Qwen/DashScope (compatible with Codex/Claude Code/DSH) |  |
| [sidesight](https://github.com/ZhuXinAI/sidesight) | 2 | CLI-first vision sidecar analyzing screenshots, charts, UI diffs, and video (OpenAI-compatible multimodal models) | `dsh plugin add sidesight` |
| [dsh-paddle-ocr](https://github.com/omdsh-dev/dsh-paddle-ocr) | 3 | Baidu PaddleOCR-VL document layout parsing (OCR tool plus settings card and task panel) | `dsh plugin add dsh-paddle-ocr` |
| [dsh-screenshot-diff](https://github.com/PangYiMing/dsh-screenshot-diff) |  | Pixel-compare two screenshots to generate diff.png plus a three-panel image (pixelmatch) | `dsh plugin add dsh-screenshot-diff` |
| [Qwen-MM-Plugins](https://github.com/omdsh-dev/Qwen-MM-Plugins) |  | Qwen multi-modal plugin support. | `dsh plugin add @deepseek-ai/dsh-qwen-mm` |
| [dsh-computer-use](https://github.com/Anionex/dsh-computer-use) | 126 | Accessibility-first macOS computer use: fresh observations, stale-state rejection, scoped permissions, and safe input. | `dsh plugin add @dsh-external/dsh-computer-use` |
| [dsh-mobile-control](https://github.com/PangYiMing/dsh-mobile-control) | 3 | Control phones (ADB/iOS) | `dsh plugin add dsh-mobile-control` |
| [dsh-hdc-bridge](https://github.com/1na-ko/dsh-hdc-bridge) | 22 | HarmonyOS device bridge: hdc screenshot/install/log/crash/UI automation loop with read_image, official-first versioned API knowledge (SDK .d.ts + offline bundled docs), and a DevEco CLI build/sign/lint lane. | `dsh plugin add dsh-hdc-bridge` |
| [dsh-plugin-aigc-canvas](https://github.com/HuanLinOTO/dsh-plugin-aigc-canvas) | 18 | Provider-agnostic AIGC HTTP bridge plus freeform canvas and ffmpeg post-processing | `dsh plugin add @huanlin/dsh-plugin-aigc-canvas` |
| [dsh-vision-router](https://github.com/ysr666/dsh-vision-router) | 1344 | Free vision for text-only agents: built-in keyless vision chain plus pixel tools (Q&A, grounding, crop, pixel diff, colors, OCR, SVG trace, cutout, screenshots); paste an image to use it. | `dsh plugin add dsh-vision-router` |
| [dsh-labnana](https://github.com/exoticknight/dsh-labnana) | 3 | Labnana image generation plugin: text-to-image / image-to-image / precise editing for NanoBanana Pro, GPT-Image-2, Wan2.7 and Seedream, with in-chat image cards and credit estimate. | `dsh plugin add github:exoticknight/dsh-labnana` |
| [dsh-agnes-image](https://github.com/SZTMBABY/dsh-agnes-image) | 11 | Image and video generation plugin. |  |
| [dsh-lovideo](https://github.com/oceanz0312/dsh-lovideo) | 13 | Video generation and processing plugin. | `dsh plugin --profile web add dsh-lovideo` |

</details>

<details>
<summary>🔁 Workflow / Automation · 36</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-deep-research](https://github.com/omdsh-dev/dsh-deep-research) | 36 | Adaptive deep-research orchestrator built on the official workflow engine. | `dsh plugin add @dsh-external/dsh-deep-research` |
| [dsh-deepresearch](https://github.com/havingautism/dsh-deepresearch) | 16 | Evidence-first autonomous research workflow (persistent state plus standalone web view) | `dsh plugin add @deepseek-ai/dsh-deepresearch` |
| [dsh-loop](https://github.com/vlln/dsh-loop) | 8 | Recurring loops: `/loop` command + loop tool + activity status bar. | `dsh plugin add @dsh-external/dsh-loop` |
| [dsh-sentinel](https://github.com/fuhefei/dsh-sentinel) | 25 | Condition-driven wakeup: durable file/command/http/process/webhook watches that wake the agent. | `dsh plugin add @dsh-external/dsh-sentinel` |
| [dsh-automation](https://github.com/titanwings/dsh-automation) | 102 | Scheduled coding runs in fresh agent sessions with auditable history. | `dsh plugin add @dsh-external/dsh-automation` |
| [dsh-routines](https://github.com/Jesse-njx/dsh-routines) |  | Scheduled agents on a cron: run a prompt on a schedule and get the digest where you already are, with overlap/missed-run/timeout safety defaults. | `dsh plugin add @dsh-routines/bundle` |
| [dsh-plannotator](https://github.com/titanwings/dsh-plannotator) | 16 | Plan review with anchored annotations and structured feedback back to the agent. | `dsh plugin add @dsh-external/dsh-plannotator` |
| [dsh-inspect](https://github.com/omdsh-dev/dsh-inspect) | 7 | Adversarial checkup → fix → review loop toolset. | `dsh plugin add @dsh-external/dsh-inspect` |
| [dsh-advisor](https://github.com/omdsh-dev/dsh-advisor) | 48 | A secondary model passively reviews each turn and injects insights | `dsh plugin add dsh-advisor` |
| [mstar-harness](https://github.com/btspoony/mstar-harness) | 76 | Skill-driven harness/loop engineering workflow agent plugin. |  |
| [dsh-llm-fallbacks](https://github.com/omdsh-dev/dsh-llm-fallbacks) | 33 | Role-based model retry/fallback strategies | `dsh plugin add dsh-llm-fallbacks` |
| [dsh-polyglot](https://github.com/Jesse-njx/dsh-polyglot) | 3 | The model switch for DSH: point it at any OpenAI-compatible endpoint, with curated free/cheap DeepSeek provider presets and automatic fallback when a free tier rate-limits you. | `dsh plugin add @dsh-polyglot/bundle` |
| [dsh-track](https://github.com/fakechris/dsh-track) | 5 | Embedded task management engine: decision-point protocol, idea capture wall, Linear-style issue store. | `dsh plugin add @deepseek-ai/dsh-track` |
| [dsh-record-replay](https://github.com/humblebanana/dsh-record-replay) | 13 | Record macOS desktop workflow demos and convert them into agent skills (orr_* tools) | `dsh plugin add dsh-record-replay` |
| [dsh-daily-progress](https://github.com/omdsh-dev/dsh-daily-progress) | 2 | Daily progress: tonight's plan for tomorrow plus today's checklist and completion thermometer | `dsh plugin add dsh-daily-progress` |
| [dsh-goal-mode](https://github.com/KarlOfLaw/dsh-goal-mode-enhance) | 4 | Visualize goal mode: goal bar, settings page, multi-session overview, and goal_overview tool | `dsh plugin add dsh-goal-mode` |
| [dsh-tool-approval](https://github.com/ilharp/dsh-tool-approval) | 1 | Manual approval mode ("Manual Mode" / "Ask Mode"). | `dsh plugin add dsh-tool-approval` |
| [dsh-tiered-approval](https://github.com/Elaina-real/dsh-tiered-approval) |  | Tiered auto-review: static rules plus LLM review plus human fallback | `dsh plugin add dsh-tiered-approval` |
| [dsh-event-auditor](https://github.com/qing3a/dsh-event-auditor) |  | Event-stream audit panel observing event types, dispatch patterns, and counts, helping plugin authors understand internals | `dsh plugin add @dsh-external/dsh-event-auditor` |
| [dsh-auto-continue](https://github.com/HsiangNianian/dsh-auto-continue) | 232 | Auto-resumes interrupted DSH Web requests: sends a queued 「Continue」 after network, timeout or host-crash failures, with error classification, adaptive backoff, templated continue text and browser notifications. | `dsh plugin add github:HsiangNianian/dsh-auto-continue` |
| [dsh-oh-my-claude](https://github.com/lcestou/dsh-oh-my-claude) | 67 | Use your locally logged-in Claude Code CLI as a dsh model provider: pick Claude models directly in the model selector, no API key; session resume, permission modes and a usage panel, bilingual UI. | `dsh plugin add dsh-oh-my-claude` |
| [dsh-edit-approval](https://github.com/SiriLee/dsh-edit-approval) | 7 | Per-edit approval gate before file writes and tool calls: write/edit/stream actions show a red/green line-level diff before being allowed through, plus optional bash command approval. | `dsh plugin add dsh-edit-approval` |
| [dsh-process](https://github.com/weibaohui/dsh-process) | 2 | Process management: brings ntd-style processes (multi-stage, multi-step agent workflow templates) into the dsh web UI — browse, edit, validate, import/export and AI-generate processes; the built-in library is read-only while the personal library is writable with live file sync, and agents read the library through process_* tools and advance work stage by stage. | `dsh plugin add @weibaohui/dsh-process` |
| [dsh-flow](https://github.com/weibaohui/dsh-flow) | 1 | Execution flow chart: renders the current session execution as a vertical node flow (turns, user, assistant, tools, approvals, retries, compaction), appended in real time over SSE with auto-follow scrolling. | `dsh plugin add @weibaohui/dsh-flow` |
| [dsh-auto-review](https://github.com/PerryLink/dsh-auto-review) | 265 | Second-model review on the approval chain: an independent model reviews each pending action before you approve it. | `dsh plugin add dsh-auto-review` |
| [dsh-continue](https://github.com/weibaohui/dsh-continue) | 8 | Auto-continue: after an interrupted agent session it picks up again, routing by failure type (rate limit / quota / auth / context overflow / orphaned crash) to backoff retry, a model switch, context compaction before continuing, or a stop-loss notice; the rules are editable in the UI. | `dsh plugin add @weibaohui/dsh-continue` |
| [dsh-tasks](https://github.com/weibaohui/dsh-tasks) | 12 | Scheduled tasks: run a prompt on cron schedules, each run opens a new agent session to do the work, with workspace binding, manual run, session auto-naming, and a fullscreen task management page. | `dsh plugin add @weibaohui/dsh-tasks` |
| [dsh-thinktank](https://github.com/weibaohui/dsh-thinktank) | 4 | Think tank: analyzes a question with multiple mental models and synthesizes consensus, disagreements, blind spots and actions. | `dsh plugin add @weibaohui/dsh-thinktank` |
| [dsh-advisor](https://github.com/wweir/dsh-advisor) | 1 | Second-opinion review via a restricted read-only child session with severity-ranked advice. |  |
| [dsh-global-todo](https://github.com/LUgABeEEE/dsh-global-todo) | 14 | Global to-do list across sessions. | `dsh plugin add dsh-global-todo` |
| [dsh-agent-compare](https://github.com/lijiaqi-AI-Product-Manager/dsh-agent-compare) | 764 | Compare two to four answers, files or pages with synchronized context and recorded selection reasons. | `dsh plugin --profile web add dsh-agent-compare` |
| [dsh-execution-bus](https://github.com/f-e-n-g-0531/dsh-execution-bus) | 1 | Xiao He: dependency scheduling, checkpoints and recovery records for multi-step tool tasks. |  |
| [dsh-plugin-routerai](https://github.com/router-ai/dsh-plugin-routerai) | 1 | RouterAI model provider. | `dsh plugin --profile desktop add @router-ai/dsh-plugin-routerai` |
| [dsh-science-review](https://github.com/SPYfighting/dsh-science-review) | 1 | Independent review of research responses. | `dsh plugin --profile web add dsh-science-review@latest` |
| [dsh-expert-panel](https://github.com/veritaswiki/dsh-expert-panel) |  | Multi-expert agent analysis panel. | `dsh plugin --profile web add dsh-expert-panel` |
| [dsh-ai-review](https://github.com/lmx494/dsh-ai-review) | 1 | Independent model-family review of code, documents and plans with structured evidence. | `dsh plugin --profile web add dsh-ai-review` |

</details>

<details>
<summary>📡 Notifications / Channels · 24</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [telegram](https://github.com/LoserFox/telegram) | 7 | Bridge to the Telegram Bot API: long polling, per-chat sessions, HTML formatting. | `dsh plugin add @loserfox/telegram` |
| [dsh-telegram](https://github.com/ben7am1n/dsh-telegram) | 4 | Telegram runtime adapter (per-chat sessions, allowlist authentication) | `dsh plugin add dsh-telegram` |
| [DSH-Telegram-Relay](https://github.com/congchuanling-dot/DSH-Telegram-Relay) | 5 | Chat remotely and receive notifications via Telegram | `dsh plugin add dsh-telegram-relay` |
| [dsh-chatnode-wechat](https://github.com/Jesse-njx/dsh-chatnode-wechat) | 7 | Chat with, monitor, and approve your DSH agents from WeChat via the iLink gateway: text both ways, session targeting, digest heartbeats, and numbered approval prompts. | `dsh plugin add @dsh-cowork/chatnode-wechat` |
| [dsh-lark-bridge](https://github.com/imetn/dsh-lark-bridge) | 6 | Bidirectional Lark/Feishu controller for DeepSeek Harness with project and session routing, interactive cards, approvals, attachments, and task controls. | `dsh plugin add dsh-lark-bridge` |
| [dsh-onlyne](https://github.com/dbydd/dsh-onlyne) | 1 | IM gateway sending/receiving QQ, WeChat, Feishu, and Telegram messages from dsh sessions |  |
| [dsh-im](https://github.com/xmanrui/dsh-im) | 4281 | One settings entry to connect Feishu/WeChat/DingTalk/WeCom/QQ/Slack/Telegram/Discord/WhatsApp bots via QR scan, App Manifest or credentials. |  |
| [dsh-notification](https://github.com/omdsh-dev/dsh-notification) | 95 | Desktop notifications for turn completions, with per-outcome controls and keyword rules. | `dsh plugin add dsh-notification` |
| [dsh-notify-windows](https://github.com/SeverusZh/dsh-notify-windows) | 12 | Windows notifications (zero dependencies) |  |
| [dsh-win-notify](https://github.com/MuziIsabel/dsh-win-notify) | 3 | Windows toast notifications (sound on task completion) | `dsh plugin add dsh-win-notify` |
| [dsh-web-ui-notify](https://github.com/bill9109/dsh-web-ui-notify) | 33 | Desktop notification reminders. | `dsh plugin add @bill9109/dsh-web-ui-notify` |
| [dsh-session-notification](https://github.com/dingyi222666/dsh-session-notification) | 39 | Notifications for four session states, with browser alerts and prompts. | `dsh plugin add @dingyi222666/dsh-session-notification` |
| [dsh-bell-notify](https://github.com/Laplace-bit/dsh-bell-notify) | 5 | Rings bells and shows a breathing status dot for Agent lifecycle events; Web Audio synthesized (zero audio files), custom sounds uploadable per event. | `dsh plugin add github:Laplace-bit/dsh-bell-notify` |
| [task-chime](https://github.com/Abel-86/task-chime) |  | DSH task chime: plays local sounds for approval/permission requests and task completion, with configurable volume and cooldown from the web GUI. | `dsh plugin add task-chime` |
| [dsh-ssh](https://github.com/UynajGI/dsh-ssh) | 20 | SSH remote execution (ProxyJump chains, SFTP filesystem, PTY) |  |
| [dsh-webhook-bridge](https://github.com/ben7am1n/dsh-webhook-bridge) |  | Generic webhook receiver: POST /hook/:channel wakes per-channel agents | `dsh plugin add dsh-webhook-bridge` |
| [dsh-open-in-vscode](https://github.com/omdsh-dev/dsh-open-in-vscode) | 53 | Open DSH workspace directories in VS Code directly from the web GUI. | `dsh plugin add dsh-open-in-vscode` |
| [dsh-share](https://github.com/hellodigua/dsh-share) | 48 | Share your conversations with one click. | `dsh plugin add @dsh-external/dsh-share` |
| [dsh-conversation-share](https://github.com/bill9109/dsh-conversation-share) | 3 | Share any excerpt of a conversation. | `dsh plugin add @bill9109/dsh-conversation-share` |
| [dsh-remote-dsh](https://github.com/hutao562/dsh-remote-dsh) | 2 | Adds a row at the top of the sidebar that switches the whole Web GUI to another DSH host reached over a loopback port, with that host's session state on the row (running, unread activity, or waiting for your answer). | `dsh plugin --profile web add dsh-remote-dsh` |
| [dsh-my-phone](https://github.com/ssy-in/dsh-my-phone) |  | Remote interaction with DSH sessions from a phone. Review authentication and network exposure before remote access. |  |
| [dsh-mishu](https://github.com/AIcivilization/dsh-mishu) | 2 | Secretary for GitHub notification triage and dated reminders. Review credentials and issue-closing permissions for automated GitHub handling. |  |
| [dsh-deepcanary](https://github.com/Oscar-Williams/dsh-deepcanary) | 152 | Monitoring and notifications for DSH. | `dsh plugin --profile web add dsh-deepcanary@0.2.0-rc.3` |
| [dsh-phone](https://github.com/opentandem/dsh-phone) | 3 | Send DSH tasks from a phone. Remote connection and background runner involve permissions. |  |

</details>

<details>
<summary>🌐 Browser / Search · 21</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-browser](https://github.com/Lum1104/dsh-browser) | 1293 | Chrome sidebar extension that lets DSH operate your browser directly, no vision capabilities required. |  |
| [dsh-browser-control](https://github.com/PangYiMing/dsh-browser-control) |  | Control browsers via CDP/Playwright | `dsh plugin add dsh-browser-control` |
| [ego-browser](https://github.com/Fisfzy/ego-browser) | 685 | Connect ego-lite (Chromium for AI agents) to DSH with 13 structured ego_* tools |  |
| [dsh-better-browser](https://github.com/titanwings/dsh-better-browser) | 12 | Let agents control the user's logged-in browser via Kimi WebBridge (13 tools) | `dsh plugin add @dsh-external/dsh-better-browser` |
| [dsh-webbridge](https://github.com/bill9109/dsh-webbridge) | 3 | DSH meets Kimi WebBridge. | `dsh plugin add @bill9109/dsh-webbridge` |
| [dsh-browser](https://github.com/ben7am1n/dsh-browser) | 7 | Playwright-driven browser automation | `dsh plugin add dsh-browser` |
| [DSH-Chrome-devtools](https://github.com/yuzi-ska/DSH-Chrome-devtools) | 10 | Real Chrome control via Chrome DevTools MCP | `dsh plugin add dsh-chrome-devtools` |
| [dsh-playwright-cli](https://github.com/mitao-su/dsh-playwright-cli) | 2 | Wrap Playwright CLI: install browsers, run tests, and open HTML reports from the agent loop | `dsh plugin add dsh-playwright-cli` |
| [deepseek-pp](https://github.com/zhu1090093659/deepseek-pp) | 1813 | Browser-extension AI agent workspace with built-in MCP and memory (Archived; under observation) |  |
| [dsh-web-search-firecrawl](https://github.com/yangzhe1003/dsh-web-search-firecrawl) | 1 | Firecrawl search provider for built-in web_search | `dsh plugin add @yangzhe1003/dsh-web-search-firecrawl` |
| [dsh-web-search-tavily](https://github.com/crayonlu/dsh-web-search-tavily) | 3 | Tavily search provider (no DeepSeek key needed) |  |
| [dsh-tavily-search](https://github.com/zhouzhencheng07/dsh-tavily-search) | 5 | Key-free Tavily search tool | `dsh plugin add dsh-tavily-search` |
| [dsh-web-search-pro](https://github.com/anweat/dsh-web-search-pro) | 100 | Persistent enhanced web search: multi-engine routing (DeepSeek/Exa/DDG/Bing/Jina + GitHub/Bilibili/YouTube/V2EX/Xiaohongshu/Twitter/Reddit/RSS), SQLite+LRU cache, userscript-style extraction, Playwright rendering. | `dsh plugin add dsh-web-search-pro` |
| [modsearch](https://github.com/liustack/modsearch) | 1133 | Web search bridge for text-only agents: ask the web or X, get structured JSON evidence (search, fetch, citations). | `dsh plugin add @liustack/modsearch` |
| [argo](https://github.com/taxueseek/argo) | 316 | Search built for agents: multilingual coverage across web, academic, code, shopping, finance, news, and encyclopedias. | `dsh plugin add github:taxueseek/argo` |
| [dsh-web-search-anysearch](https://github.com/sheen945/dsh-web-search-anysearch) |  | AnySearch web search provider and settings switch. |  |
| [dsh-bug-gps](https://github.com/lijiaqi-AI-Product-Manager/dsh-bug-gps) | 1 | Record browser bugs, capture expectations and verify fixes. | `dsh plugin --profile web add dsh-bug-gps@1.0.0` |
| [better-ego-browser](https://github.com/cyrus-xc/better-ego-browser) | 6 | Ego Lite browser integration for DSH. Browser control may access signed-in pages; review permissions. |  |
| [dsh-qwen-websearch](https://github.com/Archerkattri/dsh-qwen-websearch) |  | Qwen web search integration. |  |
| [google-trends-for-agent](https://github.com/meka-im/google-trends-for-agent) | 1108 | Google Trends queries for agents. | `dsh plugin --profile web add google-trends-for-agent` |
| [deepseek-harness-connector](https://github.com/CorsenAI/deepseek-harness-connector) |  | Browser extension and local companion connecting DSH to user-authorized tabs. Review permissions before granting access to signed-in browser tabs. |  |

</details>

<details>
<summary>🏗️ Infra / Plugin Mgmt · 59</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [plugin-registry](https://github.com/vlln/plugin-registry) | 60 | Ecosystem infrastructure: a thin browser console for managing official repository plugins (zero patches) plus a make-dsh-plugin skill for guided plugin development. |  |
| [dsh-plugin-manager-registry](https://github.com/Jesse-njx/dsh-plugin-manager-registry) |  | Offline-tolerant registry discovering and deduplicating DSH plugins from awesome lists, GitHub topics, and npm |  |
| [dsh-hub](https://github.com/omdsh-dev/dsh-hub) | 3 | OMDSH community extension hub (built on official contracts) | `dsh plugin add @omdsh/dsh-hub` |
| [dsh-plugin-installer](https://github.com/Toukaiteio/dsh-plugin-installer) | 5 | Marketplace plugin connecting DSH to the GitHub plugin ecosystem. | `dsh plugin add dsh-plugin-installer` |
| [dsh-super-injector](https://github.com/yjh051108/dsh-super-injector) | 166 | Super module injector: inject local plugin packages at runtime (junction + loader.create, hot reload). | `dsh plugin add @dsh-external/dsh-super-injector` |
| [oh-my-dsh](https://github.com/LaplaceYoung/oh-my-dsh) | 59 | Plugin ecosystem for DSH: 700+ plugins with extension seams registered without touching the agent loop. |  |
| [dsh-plugin-hub](https://github.com/Noob-stupid/dsh-plugin-hub) | 139 | A plugin management panel: one-click enable/disable for installed plugins plus a GitHub dsh-plugin marketplace with details and one-click installs. | `dsh plugin add dsh-plugin-hub` |
| [dsh-plugin-check](https://github.com/omdsh-dev/dsh-plugin-check) | 25 | Plugin health checks: manifest protocol / patch format / build traps, zero-dependency and read-only. | `dsh plugin add @deepseek-ai/dsh-plugin-check` |
| [dsh-plugin-doctor](https://github.com/lin-cheng-lab/dsh-plugin-doctor) |  | Plugin health check: verify peer version compatibility before install. | `dsh plugin add dsh-plugin-doctor` |
| [dsh-doctor](https://github.com/asdf17128/dsh-doctor) | 1 | Profile health check: find configs broken by patches, dead patches, and tool name conflicts. |  |
| [dsh-capability-inspector](https://github.com/tree201/dsh-capability-inspector) | 2 | DSH Doctor plus runtime diagnostics (tools/models/skills/workspace/session/plugins/MCP troubleshooting). | `dsh plugin add dsh-capability-inspector` |
| [dsh-security-audit](https://github.com/omdsh-dev/dsh-security-audit) | 17 | Local security audit: config, plugin origins, sessions, network exposure — read-only redacted risk report. | `dsh plugin add @deepseek-ai/dsh-security-audit` |
| [dsh-session-health](https://github.com/omdsh-dev/dsh-session-health) | 9 | Frame-level scan diagnostics for session files (torn/corrupt/empty detection). | `dsh plugin add @deepseek-ai/dsh-session-health` |
| [dsh-passwords](https://github.com/slywalker2006/dsh-passwords) | 101 | Login gateway for the DSH web UI: password door with first-run setup, bcrypt + at-rest encryption (AES-256-GCM/HMAC), brute-force lockout, audit log, TLS 1.2+ with 80→443 redirect, CSRF, anti-framing. | `dsh plugin add github:slywalker2006/dsh-passwords` |
| [dsh-evolve](https://github.com/william-jin-cmu/dsh-evolve) | 13 | Self-evolution: the agent hot-mounts/removes persistent plugins on itself mid-session. | `dsh plugin add @dsh-external/dsh-evolve` |
| [dsh-trace](https://github.com/vibeinging/dsh-trace) | 1 | Telemetry backend exporting turns, model steps, and tool calls to yiTrace. | `dsh plugin add @deepseek-ai/dsh-trace` |
| [fabric](https://github.com/omdsh-dev/fabric) | 18 | An MC-Fabric-style hook processor. | `dsh plugin add cordis-fabric-bundle` |
| [sandbox-micro](https://github.com/omdsh-dev/sandbox-micro) | 4 | Support for the microsandbox backend. | `dsh plugin add @deepseek-ai/dsh-sandbox-microsandbox` |
| [sandbox-mxc](https://github.com/omdsh-dev/sandbox-mxc) | 2 | Microsoft cross-platform sandbox support. | `dsh plugin add @deepseek-ai/dsh-sandbox-mxc` |
| [sandbox-nono](https://github.com/omdsh-dev/sandbox-nono) | 2 | Support for the nono sandbox backend. | `dsh plugin add @deepseek-ai/dsh-sandbox-nono` |
| [dsh-stream-rules](https://github.com/jiesou/dsh-stream-rules) | 4 | Inject rules on demand without wasting context. | `dsh plugin add dsh-stream-rules` |
| [dsh-git-identity](https://github.com/LoserFox/dsh-git-identity) | 6 | Pin Git commits to the environment's own author identity; env-var injection overrides all `git config` settings. | `dsh plugin add @loserfox/git-identity` |
| [dsh-plugin-graph](https://github.com/erduotong/dsh-plugin-graph) | 2 | Visualize plugin relationship graphs. | `dsh plugin add dsh-plugin-graph` |
| [dsh-dev-actions](https://github.com/skitse/dsh-dev-actions) | 2 | Turn reusable dev commands proposed by the agent into sidebar actions. | `dsh plugin add dsh-dev-actions` |
| [dsh-tool-policy](https://github.com/Drifter-yh/dsh-tool-policy) | 3 | Declarative default-deny tool policy. | `dsh plugin add dsh-tool-policy` |
| [dsh-openai-codex-auth](https://github.com/yoke233/dsh-openai-codex-auth) | 15 | OpenAI Codex OAuth login and usage card. | `dsh plugin add dsh-openai-codex-auth` |
| [deepseek-harness-docker](https://github.com/runzhliu/deepseek-harness-docker) | 241 | Community Docker/K8s packaging (hardened image + Compose + Helm). |  |
| [dsh-harness-ops](https://github.com/fakechris/dsh-harness-ops) | 16 | Ops toolkit: A/B dual-slot snapshot upgrades, auto-recovery, rollback, and self-healing diagnostics. |  |
| [dsh-multica-runtime](https://github.com/multica-ai/dsh-multica-runtime) | 97 | Multica DSH runtime bridge (stdio JSONL protocol). | `dsh plugin add @multica-ai/dsh-runtime` |
| [session-teleport](https://github.com/omdsh-dev/session-teleport) | 2 | PostgreSQL single-writer session handoff service. | `dsh plugin add @mattheliu/session-teleport` |
| [session-persistence-rdb](https://github.com/morlay/session-persistence-rdb) | 3 | Relational database persistence for sessions. (Archived; reference only) |  |
| [dsh-market](https://github.com/dsh-market/dsh-market) | 15926 | The plugin market inside DSH: a Settings page to browse and search the full community catalog by category, with confirmed one-click installs and an installed-plugins view. | `dsh plugin add github:dsh-market/dsh-market` |
| [dsh-webui-market-plugin](https://github.com/Sanqi-normal/dsh-webui-market-plugin) | 105 | In-harness plugin market for the dsh web GUI: browse the awesome-dsh-plugin.com catalog and install/uninstall plugins into a profile from Settings → Plugins → Plugin Market. | `dsh plugin add github:Sanqi-normal/dsh-webui-market-plugin` |
| [dsh-config-manager](https://github.com/xiajiajun516/dsh-config-manager) | 477 | Back up, restore, export, import, migrate and sync DSH configuration: dry-run preview, per-conflict decisions, automatic rollback on failure, cross-machine path remapping and an optional encrypted credential payload. | `dsh plugin add dsh-config-manager` |
| [sofagent](https://github.com/KongFangXun/sofagent) | 1 | Open-source FDE Harness governance layer: 24 git-diff audit rules, 80 MCP tools and 9 cordis-plugin integrations that intercept agent violations on the spot. |  |
| [dsh-backup](https://github.com/xiaoyuyu6420/dsh-backup) | 58 | One-command backup of DSH user data: /backup, scheduled auto-backup, sha256 checksums and rotation. | `dsh plugin add @xiaoyuyu6420/dsh-backup` |
| [dsh-git-server](https://github.com/weibaohui/dsh-git-server) | 1 | Git server: embeds ts-gogs (a TypeScript reimplementation of Gogs) and serves a full Git service on its own port — HTTP clone/push, web UI, issues/PRs/wiki — reusing user-management credentials, start/stop from the settings page. | `dsh plugin add @weibaohui/dsh-git-server` |
| [dsh-fde-tools](https://github.com/weibaohui/dsh-fde-tools) | 5 | FDE toolbox bundle: installing this one plugin pulls in a curated set of common dsh plugins (git server, WebDAV mount, knowledge base, scheduled tasks, auto-resume, UI tweaks, auto-retrospection, file manager, smart titles, task board, plugin market, context trimmer, IM bridge, sidebar enhancements), with a panel showing install status and one-click gap-filling. | `dsh plugin add @weibaohui/dsh-fde-tools` |
| [dsh-sync](https://github.com/weibaohui/dsh-sync) | 25 | Multi-machine sync: keeps multiple dsh replicas consistent through one private GitCode repository — skills, sessions, settings and plugin manifests each with an independent switch; changes go through branch, PR and merge, remote-only additions are pulled back before every push so nothing is deleted, and an AI smart-align step semantically merges files both sides changed (plus one-click conflict resolution); private repos enforced, pull never overwrites local edits. | `dsh plugin add @weibaohui/dsh-sync` |
| [dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules) | 142 | Declarative permission rules for DSH tool calls: state what is always allowed, always denied, or must always be asked, in one rule file. | `dsh plugin add dsh-permission-rules` |
| [user-management](https://github.com/weibaohui/user-management) | 2 | Login gate for the dsh web UI: unauthenticated visitors get a login/register page and the first registrant becomes admin; includes user and role management plus login and access audit logs. | `dsh plugin add @weibaohui/user-management` |
| [dsh-privacy-guard](https://github.com/amwangfan/dsh-privacy-guard) |  | Privacy protection: credential masking and streaming restore at the local gateway, an exemption allowlist, encryption-key management, a credential-protected model entry, plus a built-in Qwen2.5-0.5B local model probe, a leak-detection sandbox and deployment controls. | `dsh plugin add github:amwangfan/dsh-privacy-guard` |
| [dsh-maze](https://github.com/lamost423/dsh-maze) | 98 | Execution maze with agent timelines, tool and token data, deterministic analysis and session comparisons. | `dsh plugin --profile web add dsh-maze` |
| [dsh-version-guard](https://github.com/skyjjgw/dsh-version-guard) | 2 | Plugin version and profile snapshots with a recovery page for rollback after startup failures. | `dsh plugin --profile web add github:skyjjgw/dsh-version-guard` |
| [dsh-remote-bridge](https://github.com/westanke/dsh-remote-bridge) | 7 | Remote connection bridge and deployment tooling for DSH. Remote file/device access and authentication require deployment review. |  |
| [dsh-plugin-example](https://github.com/WJDdidi-1/dsh-plugin-example) |  | Example project for DSH plugin development. | `dsh plugin add dsh-plugin-example` |
| [dsh-plugin-toolkit](https://github.com/WJDdidi-1/dsh-plugin-toolkit) | 6 | Toolkit for DSH plugin development. | `dsh plugin add dsh-plugin-toolkit` |
| [dsh-plugin-upgrader](https://github.com/zuwenyin/dsh-plugin-upgrader) | 5 | Plugin upgrade management. Back up and review changes before upgrades. |  |
| [dsh-server-resources](https://github.com/brungcm/dsh-server-resources) |  | Read-only CPU, memory, disk and process resource panel. |  |
| [dsh-code-report](https://github.com/f-e-n-g-0531/dsh-code-report) |  | Generate multi-repository Git/SVN release reports. | `dsh plugin --profile desktop add @feng0531/dsh-code-report@1.10.3` |
| [dsh-ruleset](https://github.com/cengcengcai-creator/dsh-ruleset) |  | Verify agent compliance with AGENTS.md-style project rules. | `dsh plugin --profile web add dsh-ruleset` |
| [dsh-restart-wake](https://github.com/zgq0106/dsh-restart-wake) |  | DSH restart wake-up and core failure recovery. Save work before restart operations. |  |
| [dsh-service-check](https://github.com/cndoin/dsh-service-check) |  | Check DSH host-service injection and method calls, scaffold plugins and audit repository links. |  |
| [dsh-plugin-index](https://github.com/ymck-x/dsh-plugin-index) | 5 | DSH plugin index and installation interface. |  |
| [dsh-workspace](https://github.com/gabrielbav/dsh-workspace) | 1 | DSH plugin collection covering session deletion, MCP connectors, plugin scanning, code sandboxing and AWS MCP. Review each component's installation and security boundaries individually. |  |
| [undohaven](https://github.com/Antipas/undohaven) |  | Encrypted snapshots and restoration of the DSH home directory. Review keys and recovery procedures before backup/restore. |  |
| [dsh-oauth](https://github.com/DSHJJJ/dsh-oauth) |  | Third-party OAuth/OIDC login and account allowlists for DSH Web. Authentication requires independent security review before production deployment. |  |
| [beforewrite](https://github.com/caishengshuo/beforewrite) | 1 | Save file versions before writes, with diffs and rollback. |  |
| [dsh-plugins-hub](https://github.com/maryasov/dsh-plugins-hub) |  | Marketplace sidebar with agent search, details and installation tools. MIT declared in package.json; standalone license file not found; review third-party install sources. |  |

</details>

<details>
<summary>🎮 Fun / Other · 40</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [dsh-gomoku](https://github.com/omdsh-dev/dsh-gomoku) | 30 | Play Gomoku against the AI, or let two AIs battle it out. | `dsh plugin add @deepseek-ai/dsh-gomoku` |
| [dsh-minigames](https://github.com/lhh010/dsh-minigames) | 37 | Side-panel arcade: 18 offline mini-games to play while the model thinks. | `dsh plugin add @dsh-external/dsh-minigames` |
| [dsh-auto-chess](https://github.com/omdsh-dev/dsh-auto-chess) | 2 | Auto chess: human vs AI, or AI vs AI. | `dsh plugin add @deepseek-ai/dsh-auto-chess` |
| [dsh-plugin-d399](https://github.com/HuanLinOTO/dsh-plugin-d399) | 9 | Pops up a mini-game menu (wordle, match-3, extensible) while the model generates. | `dsh plugin add @huanlin/dsh-plugin-d399` |
| [dsh-ui-whale](https://github.com/lhh010/dsh-ui-whale) | 53 | Fully hand-drawn pixel whale companion (blinking, tail-wagging, water-spouting, hearts). |  |
| [whale-girl](https://github.com/vlln/whale-girl) | 427 | Desktop pet (QQ-pet style): floats in the corner, draggable, feedable, playable. | `dsh plugin add whale-girl` |
| [dsh-pixel-whale](https://github.com/yoke233/dsh-pixel-whale) | 1 | Lively pixel whale runtime status companion. | `dsh plugin add dsh-pixel-whale` |
| [dsh-blue-whale-maid](https://github.com/yuxino/dsh-blue-whale-maid) | 9 | Blue whale maid desktop pixel pet. | `dsh plugin add dsh-blue-whale-maid` |
| [deepseek-pet](https://github.com/keleus/deepseek-pet) | 61 | Keep a big blue whale pet in DSH. (Archived; under observation) |  |
| [dsh-stickers](https://github.com/william-jin-cmu/dsh-stickers) | 26 | Bidirectional sticker reactions between user and agent. | `dsh plugin add @dsh-external/dsh-stickers` |
| [dsh-emoji](https://github.com/hellodigua/dsh-emoji) | 62 | Automatically add emojis to AI replies. | `dsh plugin add @dsh-external/dsh-emoji` |
| [dsh-ads](https://github.com/Nagi-ovo/dsh-ads) | 754 | Parody ads in 2005-Chinese-web style: sidebar banners, in-chat feeds, corner popups, and a close button whose hit area is smaller than it looks. All fictional. | `dsh plugin add @dsh-external/dsh-ads` |
| [dsh-stock-market](https://github.com/AnacondaKC/dsh-stock-market) | 20 | Fixes the bug where your account can't lose money while you code. | `dsh plugin add dsh-stock-market` |
| [dsh-douyin](https://github.com/AnacondaKC/dsh-douyin) | 5 | Short-video sidebar: native player, series navigation, precise history replay. | `dsh plugin add dsh-douyin` |
| [deepseek-manners](https://github.com/Moeblack/deepseek-manners) | 14 | Append a thank-you note after every message. Mind your manners. | `dsh plugin add deepseek-manners` |
| [dsh-fun-typewriter](https://github.com/omdsh-dev/dsh-fun-typewriter) | 2 | WebAudio typewriter ambience with zero audio assets. | `dsh plugin add @deepseek-ai/dsh-fun-typewriter` |
| [dsh-daily-fortune](https://github.com/omdsh-dev/dsh-daily-fortune) | 3 | Daily fortune: Guanyin lots, tarot, and a daily quote. | `dsh plugin add @deepseek-ai/dsh-daily-fortune` |
| [dsh-plugin-spur](https://github.com/HuanLinOTO/dsh-plugin-spur) | 5 | A braid in the chat stream; tug it to send the agent "get to work". | `dsh plugin add @huanlin/dsh-plugin-spur` |
| [dsh-toy](https://github.com/c3ll256/dsh-toy) | 84 | Connect small toys to DSH (Toy Control Protocol). | `dsh plugin add dsh-toy` |
| [dsh-learn-everything](https://github.com/cendaifeng/dsh-learn-everything) | 7 | Feynman learning loop: teach, explain back, judge, re-explain, rendered as rich HTML course cards. | `dsh plugin add dsh-learn-everything` |
| [dsh-openmaic](https://github.com/THU-MAIC/dsh-openmaic) | 182 | OpenMAIC: classrooms, slides, interactive widgets, and Socratic teaching. | `dsh plugin add @openmaic/dsh-openmaic` |
| [dsh-scholar](https://github.com/lzszq/dsh-scholar) | 66 | Academic assistant plugin. | `dsh plugin add @dsh-scholar/research-plugin` |
| [dsh-101](https://github.com/bill9109/dsh-101) | 6 | Document reading mode for DSH. | `dsh plugin add @dsh-external/dsh-101` |
| [dsh-reasoning-translator](https://github.com/pinkllo/dsh-reasoning-translator) | 1 | Make the model's chain-of-thought output in your language. | `dsh plugin add dsh-reasoning-translator` |
| [dsh-director-toolkit](https://github.com/lhmd/dsh-director-toolkit) | 10 | Direction pack for 3D/technical artists: Blender, Three.js, Houdini, and C4D guidance. | `dsh plugin add @lhmd/dsh-director-toolkit` |
| [dsh-apple-mode](https://github.com/jihongboo/dsh-apple-mode) | 4 | Xcode AI integration for DSH: 26 Xcode MCP tools (mcpbridge) + Apple platform skills + Xcode Intelligence-style persona (agent preset or global bundle). | `dsh plugin add dsh-apple-mode` |
| [notes](https://github.com/zhaoolee/notes) | 365 | Export DSH conversations as Smartisan Notes-style PNGs, or create and update Markdown notes in a configured account-scoped workspace. |  |
| [dsh-cost-meter](https://github.com/Han-1413141/dsh-cost-meter) | 897 | Per-session and daily API cost, budget with usage %, official balance, history dashboard, and one-click official price sync with peak/off-peak pricing. | `dsh plugin add github:Han-1413141/dsh-cost-meter` |
| [dsh-user-experience](https://github.com/DietCokewithSugar/dsh-user-experience) | 22 | Finds potential UX issues in your project: automatically reviews React/TypeScript code, pinpoints each problem, and gives concrete suggestions. | `dsh plugin add github:DietCokewithSugar/dsh-user-experience` |
| [dsh-balance-meter](https://github.com/Ghost011118/dsh-balance-meter) | 15 | DeepSeek account balance and session cost in the composer dock, with auto-fetched official pricing and peak/off-peak support. | `dsh plugin add github:Ghost011118/dsh-balance-meter` |
| [dsh-novel-writer](https://github.com/siweina/dsh-novel-writer) | 32 | Chinese novel writing assistant: sentence-pattern/emotion/imagery analysis, six-dimension prose baseline band, 12-axis atmosphere spectrum, style profile, local semantic retrieval (0 token) and foreshadowing management; 15 tools. | `dsh plugin add dsh-novel-writer` |
| [dsh-gaokao](https://github.com/weibaohui/dsh-gaokao) | 4 | Gaokao countdown blackboard: desktop blackboard widget counting down days to the gaokao (double-click to collapse into a slim bar), with random knowledge-card quizzes while the agent works; open Markdown knowledge-card framework. | `dsh plugin add @weibaohui/dsh-gaokao` |
| [dsh-fireworks](https://github.com/weibaohui/dsh-fireworks) | 2 | Fireworks celebration engine: floats fireworks above the chat window while the agent codes; welcome, per-turn, tool-spark, milestone, finish and failure events each draw from their own card group with random variants, and token usage decides firework size and splendour. | `dsh plugin add @weibaohui/dsh-fireworks` |
| [dsh-matrix](https://github.com/weibaohui/dsh-matrix) |  | Matrix digital rain: drapes the chat window in the classic green character rain — cascading columns with incandescent white heads and green tails, streaming the tokens the agent is generating into the rain in real time; opacity, speed, density, font size and colors are all adjustable, and rain intensity follows agent activity. | `dsh plugin add @weibaohui/dsh-matrix` |
| [dsh-kite](https://github.com/weibaohui/dsh-kite) |  | Kite-flying engine: while the agent codes, an animated kite drifts and sways in the wind on screen, tethered to the bottom edge of the window — the busier the agent, the denser the events and the higher it flies; ships a Weifang-style framework card deck (sand-swallow, goldfish, butterfly, bagua, dragon-head and more, hard-wing / soft-wing / flat / dimensional frames), with shape x pattern x colors all swappable data configs, and supports pasting user images onto the kite face with real-time affine transforms as the kite banks. | `dsh plugin add @weibaohui/dsh-kite` |
| [dsh-whale-musume](https://github.com/Sutera-Diffusus/dsh-whale-musume) | 244 | Genki whale-girl desktop pet: head-pat bonding, work-posture linkage, 90+ illustrations, 39 achievements and its own settings panel; desktop (DSH 0.2.0-rc.2) and legacy Web builds. | `dsh plugin add github:Sutera-Diffusus/dsh-whale-musume` |
| [dsh-ambient](https://github.com/weibaohui/dsh-ambient) |  | Ambient white-noise player with multiple soundscapes, playback modes and a sleep timer. | `dsh plugin --profile web add @weibaohui/dsh-ambient` |
| [蓝毛小女仆 (cute-fat-fish-pet)](https://github.com/12we21/cute-fat-fish-pet) | 48 | Animated blue-haired desktop pet with chat and optional screen interaction. Optional screen interaction has privacy implications; review permissions. |  |
| [ui-muyu](https://github.com/TongY1n/ui-muyu) | 2 | Draggable interactive cyber wooden fish with a merit counter. | `dsh plugin --profile web add github:TongY1n/ui-muyu` |
| [dsh-game-market](https://github.com/heswy/dsh-game-market) | 1 | Game marketplace and entertainment extension for DSH. | `dsh plugin add dsh-game-market` |

</details>

<details>
<summary>🏛️ Official & Meta · 10</summary>

| Plugin | ⭐ | Description | Install |
|---|---|---|---|
| [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | 304140 | Official core repo: "everything is a plugin", driven by Cordis. |  |
| [deepseek-ai/awesome-deepseek-agent](https://github.com/deepseek-ai/awesome-deepseek-agent) | 6577 | Official curated list of DeepSeek agents. |  |
| [awesome-dsh-plugin/awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) | 27408 | Community curated list (105 plugins + sites + badges). |  |
| [bruc3van/awesome-dsh-plugin](https://github.com/bruc3van/awesome-dsh-plugin) | 554 | "Find your plugin in 30 seconds", with scenario descriptions and a 505-plugin snapshot. |  |
| [0xsline/awesome-deepseek-harness](https://github.com/0xsline/awesome-deepseek-harness) | 1464 | Curated DSH ecosystem: plugins, tools, and infrastructure. |  |
| [AdamPlatin123/awesome-dsh-plugins](https://github.com/AdamPlatin123/awesome-dsh-plugins) | 1511 | Catalog plus a daily compatibility radar (four-dimension checks + live tests). |  |
| [Alex-Yanggg/awesome-DSH-plugin](https://github.com/Alex-Yanggg/awesome-DSH-plugin) | 105 | Categorized catalog covering productivity, extensions, debugging, and custom development. |  |
| [HenryZ838978/deepseek-harness](https://github.com/HenryZ838978/deepseek-harness) | 48 | Third-party harness: Python library + dsh CLI + MCP server + SKILL.md. |  |
| [vvlife/whalehub-dsh](https://github.com/vvlife/whalehub-dsh) | 6 | Third-party plugin store/hub. |  |
| [plugin-template](https://github.com/omdsh-dev/plugin-template) | 13 | Plugin template repo (based on the official turtle-ui repo). | `dsh plugin add @your-scope/dsh-plugin-template` |

</details>

<!-- categories:end -->

[Community backlog review and contribution credits (2026-12-06)](docs/maintenance/backlog-2026-12-06.md). Listing and documented installation do not imply runtime testing or security certification.

[Archived and replaced projects / link cleanup history](ARCHIVED.md). Archived entries are retained for reference and are not recommended for installation.

## 📦 Install a Plugin

```bash
# Install a plugin (forwards to pnpm; npm / git / tarball all supported)
dsh plugin --profile <name> add <pkg>

# Example
dsh plugin add dsh-cc-tui
```

Entries with a verified documented command show it, e.g. `` `dsh plugin add <npm-package>` ``.

## 🛠️ For plugin developers

Want to build your own plugin? A minimal DSH plugin is just a module exporting `name` + `apply`:

```ts
import type { Context } from '@deepseek-ai/cordis'
export const name = 'hello-plugin'
export function apply(ctx: Context) {
  // register a tool, a command, a UI node, ...
}
```

- 📖 Official docs: [first plugin](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/index.zh.md) · [Cordis primer](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/cordis-primer.zh.md)
- 📦 Publish: declare `dsh.bundle` in `package.json`, then `dsh plugin add <your-package>`
- 🔍 Get discovered: add the [`dsh-plugin`](https://github.com/topics/dsh-plugin) topic, then submit it here (see [CONTRIBUTING](CONTRIBUTING.md))

## 💾 Data

Machine-readable data lives in [`web/data.js`](web/data.js) (generated by `scripts/gen-web-data.mjs` from the 14 category files). Category definitions in [`docs/taxonomy.md`](docs/taxonomy.md). For AI agents / LLMs, see [llms.txt](llms.txt).

## 🤝 Contributing

Contributions welcome — add your plugin, fix a category or a description. See [CONTRIBUTING.md](CONTRIBUTING.md).

Please add the [`dsh-plugin`](https://github.com/topics/dsh-plugin) topic to your plugin repo so others can find it.

## ⚠️ Disclaimer

This is a community-maintained index. **Listing does not imply safety, quality, or compatibility endorsement.** Plugins are developed and maintained by their authors; installing a plugin means running third-party code on your machine — review the source and proceed at your own risk. This repository is not affiliated with DeepSeek.

## 📄 License

Code [MIT](LICENSE) · Content [CC-BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

---

<div align="center">
<sub>Made with 💙 for the DSH community · Not affiliated with DeepSeek</sub>
</div>
