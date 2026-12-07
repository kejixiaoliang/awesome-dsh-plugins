# 🌐 浏览器 / 搜索

> **浏览器与搜索**：浏览器操控（CDP/Playwright/WebBridge）、网页抓取、搜索提供方（Tavily/Firecrawl 等）。返回 [目录](../README.md#分类目录)

## 浏览器操控

- [dsh-browser](https://github.com/Lum1104/dsh-browser) — Chrome 侧边栏扩展，让 DSH 直接操作你的浏览器（无需视觉能力） ⭐1196
- [dsh-browser-control](https://github.com/PangYiMing/dsh-browser-control) — CDP/Playwright 操控浏览器 · `dsh plugin add dsh-browser-control`
- [ego-browser](https://github.com/Fisfzy/ego-browser) — 把 ego-lite（给 AI Agent 的 Chromium）接入 DSH，13 个结构化 ego_* 工具 ⭐612
- [dsh-better-browser](https://github.com/titanwings/dsh-better-browser) — 通过 Kimi WebBridge 让 Agent 操作用户已登录浏览器（13 个工具） ⭐12 · `dsh plugin add @dsh-external/dsh-better-browser`
- [dsh-webbridge](https://github.com/bill9109/dsh-webbridge) — DSH 结合 Kimi WebBridge ⭐3 · `dsh plugin add @bill9109/dsh-webbridge`
- [dsh-browser](https://github.com/ben7am1n/dsh-browser) — Playwright 驱动的浏览器自动化 ⭐7 · `dsh plugin add dsh-browser`
- [DSH-Chrome-devtools](https://github.com/yuzi-ska/DSH-Chrome-devtools) — 基于 Chrome DevTools MCP 的真��� Chrome 控制 ⭐9 · `dsh plugin add dsh-chrome-devtools`
- [dsh-playwright-cli](https://github.com/mitao-su/dsh-playwright-cli) — 包装 Playwright CLI：装浏览器、跑测试、从 agent 循环打开 HTML 报告 ⭐2 · `dsh plugin add dsh-playwright-cli`
- [deepseek-pp](https://github.com/zhu1090093659/deepseek-pp) — 浏览器扩展 AI Agent 工作区，内置 MCP 与记忆（已归档，保留观察） ⭐1830

## 搜索 / 抓取

- [dsh-web-search-firecrawl](https://github.com/yangzhe1003/dsh-web-search-firecrawl) — Firecrawl 搜索提供方接入内置 web_search ⭐1 · `dsh plugin add @yangzhe1003/dsh-web-search-firecrawl`
- [dsh-web-search-tavily](https://github.com/crayonlu/dsh-web-search-tavily) — Tavily 搜索提供方（免 DeepSeek key） ⭐3
- [dsh-tavily-search](https://github.com/zhouzhencheng07/dsh-tavily-search) — 免 key Tavily 搜索工具 ⭐5 · `dsh plugin add dsh-tavily-search`
- [dsh-web-search-pro](https://github.com/anweat/dsh-web-search-pro) — 增强持久搜索（多引擎 + SQLite/LRU 缓存 + Playwright 渲染） ⭐93 · `dsh plugin add dsh-web-search-pro`
- [modsearch](https://github.com/liustack/modsearch) — CLI 搜索工具：把搜索查询转结构化 web 证据 JSON ⭐1084 · `dsh plugin add @liustack/modsearch`
- [argo](https://github.com/taxueseek/argo) — 为 agent 打造的多语言搜索工具（中文/英文/学术/代码/购物/金融/新闻/百科） ⭐291 · `dsh plugin add github:taxueseek/argo`

## 社区投稿 / Community additions (2026-12)

- [dsh-web-search-anysearch](https://github.com/sheen945/dsh-web-search-anysearch) — AnySearch 搜索提供方与设置切换卡片。
- [dsh-bug-gps](https://github.com/lijiaqi-AI-Product-Manager/dsh-bug-gps) — 录制浏览器问题、固定预期并复核修复。 ⭐1 · `dsh plugin --profile web add dsh-bug-gps@1.0.0`
- [better-ego-browser](https://github.com/cyrus-xc/better-ego-browser) — DSH 的 ego lite 浏览器集成。 浏览器控制涉及已登录页面，请核查权限。 ⭐3
- [dsh-qwen-websearch](https://github.com/Archerkattri/dsh-qwen-websearch) — 接入千问网页搜索。
- [google-trends-for-agent](https://github.com/meka-im/google-trends-for-agent) — Agent 使用 Google Trends 趋势查询。 ⭐322 · `dsh plugin --profile web add google-trends-for-agent`
- [deepseek-harness-connector](https://github.com/CorsenAI/deepseek-harness-connector) — 浏览器扩展与本地 companion，连接 DSH 到经用户授权的标签页。 浏览器操作涉及已登录标签页，请核查权限。
- [dsh-session-search](https://github.com/lmx494/dsh-session-search) — 跨会话正文全文搜索：对所有会话日志做字面子串匹配（支持中文单字），命中显示会话标题+角色+上下文片段，一键跳转并高亮该行 ⭐0 · `dsh plugin add @lmxzsa/dsh-session-search`

<!-- nav:start -->
---
← [上一类: 📡 通知 / 渠道 / 远程](notifications-channels.md) · [返回目录](../README.md) · [下一类: 🏗️ 基础设施 / 插件管理 / 开发工具](infrastructure-dev.md) →
<!-- nav:end -->
