# 🔁 工作流 / 自动化

> **流程编排**：深度研究、定时任务/cron、条件唤醒、计划批注、审查闭环、模型路由、审批。返回 [目录](../README.md#分类目录)

- [dsh-deep-research](https://github.com/omdsh-dev/dsh-deep-research) — 自适应深度研究编排器（基于官方 workflow 引擎） ⭐35 · `dsh plugin add @dsh-external/dsh-deep-research`
- [dsh-deepresearch](https://github.com/havingautism/dsh-deepresearch) — 证据优先的独立研究工作流（持久状态 + 独立 Web 视图） ⭐16 · `dsh plugin add @deepseek-ai/dsh-deepresearch`
- [dsh-loop](https://github.com/vlln/dsh-loop) — 定时循环：`/loop` 命令 + loop 工具 + 活动状态条 ⭐8 · `dsh plugin add @dsh-external/dsh-loop`
- [dsh-sentinel](https://github.com/fuhefei/dsh-sentinel) — 条件驱动唤醒：file/command/http/process/webhook 持久监视触发 agent ⭐25 · `dsh plugin add @dsh-external/dsh-sentinel`
- [dsh-automation](https://github.com/titanwings/dsh-automation) — 定时任务：Coding 任务按计划在全新 Agent Session 中运行 ⭐103 · `dsh plugin add @dsh-external/dsh-automation`
- [dsh-routines](https://github.com/Jesse-njx/dsh-routines) — cron 定时 Agent：按计划跑 prompt 并把摘要送到你所在处 · `dsh plugin add @dsh-routines/bundle`
- [dsh-plannotator](https://github.com/titanwings/dsh-plannotator) — 计划批注：选中计划原文逐条批注并回送结构化反馈 ⭐16 · `dsh plugin add @dsh-external/dsh-plannotator`
- [dsh-inspect](https://github.com/omdsh-dev/dsh-inspect) — 发现问题→修复→复查的对抗式闭环（基于官方 workflow 引擎） ⭐7 · `dsh plugin add @dsh-external/dsh-inspect`
- [dsh-advisor](https://github.com/omdsh-dev/dsh-advisor) — 副模型每轮被动审查并注入见解 ⭐46 · `dsh plugin add dsh-advisor`
- [mstar-harness](https://github.com/btspoony/mstar-harness) — Skill 驱动的 Harness/Loop 工程工作流 Agent 插件 ⭐74
- [dsh-llm-fallbacks](https://github.com/omdsh-dev/dsh-llm-fallbacks) — 基于角色的模型重试/备用策略 ⭐29 · `dsh plugin add dsh-llm-fallbacks`
- [dsh-polyglot](https://github.com/Jesse-njx/dsh-polyglot) — 模型切换器：任意 OpenAI 兼容端点 + 免费/低价 DeepSeek 预设 + 限流自动回退 ⭐3 · `dsh plugin add @dsh-polyglot/bundle`
- [dsh-track](https://github.com/fakechris/dsh-track) — 嵌入式任务管理引擎：决策点协议、念头捕获墙、Linear 形 issue 存储 ⭐5 · `dsh plugin add @deepseek-ai/dsh-track`
- [dsh-record-replay](https://github.com/humblebanana/dsh-record-replay) — 录制 macOS 桌面工作流演示并转成 agent 技能（orr_* 工具） ⭐13 · `dsh plugin add dsh-record-replay`
- [dsh-daily-progress](https://github.com/omdsh-dev/dsh-daily-progress) — 每日进度：今晚定明日计划 + 今日清单 + 完成度温度计 ⭐2 · `dsh plugin add dsh-daily-progress`
- [dsh-goal-mode](https://github.com/KarlOfLaw/dsh-goal-mode-enhance) — 可视化 goal 模式：Goal 栏/设置页/多会话总览/goal_overview 工具 ⭐4 · `dsh plugin add dsh-goal-mode`
- [dsh-tool-approval](https://github.com/ilharp/dsh-tool-approval) — 手动审批模式（Manual/Ask Mode） ⭐1 · `dsh plugin add dsh-tool-approval`
- [dsh-tiered-approval](https://github.com/Elaina-real/dsh-tiered-approval) — 分层自动审查：静态规则 + LLM 审查 + 人工兜底 · `dsh plugin add dsh-tiered-approval`
- [dsh-event-auditor](https://github.com/qing3a/dsh-event-auditor) — 事件流审计面板：观察事件类型/分发模式/计数，帮插件作者理解内部 · `dsh plugin add @dsh-external/dsh-event-auditor`
- [dsh-auto-continue](https://github.com/HsiangNianian/dsh-auto-continue) — 自动续传：网络中断后自动发「继续」恢复请求 ⭐226 · `dsh plugin add github:HsiangNianian/dsh-auto-continue`

- [dsh-oh-my-claude](https://github.com/lcestou/dsh-oh-my-claude) — 把本机已登录的 Claude Code CLI 接成 dsh 的模型提供方：在 dsh 的模型选择器里直接选 Claude 模型，不需要 API Key；带会话恢复、权限模式和用量面板，中英双语 ⭐63 · `dsh plugin add dsh-oh-my-claude`
- [dsh-edit-approval](https://github.com/SiriLee/dsh-edit-approval) — 写文件/工具调用前的逐处审批门：write/edit/stream 操作显示红绿行级 diff 后再放行，bash 命令审批（默认关） ⭐7 · `dsh plugin add dsh-edit-approval`
- [dsh-process](https://github.com/weibaohui/dsh-process) — 工艺管理：把 ntd 的「工艺」（多阶段·多环节 agent 工作流模板）接进 dsh web——浏览/编辑/校验/导入导出/AI 生成工艺，内置库只读、我的库可写，文件改动实时同步；agent 可通过 process_* 工具读工艺库、按工艺分阶段推进 ⭐2 · `dsh plugin add @weibaohui/dsh-process`
- [dsh-flow](https://github.com/weibaohui/dsh-flow) — 执行流程图：把会话执行过程画成纵向节点流（回合/用户/助手/工具/审批/重试/压缩），SSE 实时追加、自动跟随滚动 ⭐1 · `dsh plugin add @weibaohui/dsh-flow`
- [dsh-auto-review](https://github.com/PerryLink/dsh-auto-review) — 审批链上的第二模型自动审查：只读审查子代理给出带理由的 allow/deny 裁决，默认失败即拒绝、全程可审计 ⭐262 · `dsh plugin add dsh-auto-review`

- [dsh-continue](https://github.com/weibaohui/dsh-continue) — 自动续跑：agent 会话中断后自动续上，按失败类型（限流/额度/鉴权/上下文超限/崩溃孤儿）路由到退避重试、换模型、压缩上下文后继续或止损通知，规则可视化编辑 ⭐8 · `dsh plugin add @weibaohui/dsh-continue`
- [dsh-tasks](https://github.com/weibaohui/dsh-tasks) — 定时任务：用 cron 表达式定时执行提示词，到点自动开一个新 agent 会话替你干活，支持绑定工作区、手动立即执行与会话自动命名 ⭐12 · `dsh plugin add @weibaohui/dsh-tasks`

## 社区投稿 / Community additions (2026-12)

- [dsh-thinktank](https://github.com/weibaohui/dsh-thinktank) — 智囊团：多种经典思维模型并行分析问题，综合形成共识、分歧、盲区和行动清单。 ⭐4 · `dsh plugin add @weibaohui/dsh-thinktank`
- [dsh-advisor](https://github.com/wweir/dsh-advisor) — 以受限的只读子会话复核执行结果并给出分级建议。 ⭐1
- [dsh-global-todo](https://github.com/LUgABeEEE/dsh-global-todo) — 跨会话全局待办清单。 ⭐12 · `dsh plugin add dsh-global-todo`
- [dsh-agent-compare](https://github.com/lijiaqi-AI-Product-Manager/dsh-agent-compare) — 同步上下文对比 2–4 版回答、文件或网页，记录选择理由。 ⭐585 · `dsh plugin --profile web add dsh-agent-compare`
- [dsh-execution-bus](https://github.com/f-e-n-g-0531/dsh-execution-bus) — 萧何：声明式多步骤工具任务依赖调度、检查点与恢复记录。 ⭐1
- [dsh-plugin-routerai](https://github.com/router-ai/dsh-plugin-routerai) — RouterAI 模型提供方。 ⭐1 · `dsh plugin --profile desktop add @router-ai/dsh-plugin-routerai`
- [dsh-science-review](https://github.com/SPYfighting/dsh-science-review) — 独立科研回答审查。 ⭐1 · `dsh plugin --profile web add dsh-science-review@latest`
- [dsh-expert-panel](https://github.com/veritaswiki/dsh-expert-panel) — 多专家 Agent 分析面板。 · `dsh plugin --profile web add dsh-expert-panel`
- [dsh-ai-review](https://github.com/lmx494/dsh-ai-review) — 用异源模型审查代码、文档和方案，输出带证据的结构化结论。 ⭐1 · `dsh plugin --profile web add dsh-ai-review`

<!-- nav:start -->
---
← [上一类: 👁️ 多模态 / 视觉](multimodal.md) · [返回目录](../README.md) · [下一类: 📡 通知 / 渠道 / 远程](notifications-channels.md) →
<!-- nav:end -->
- [dsh-workflow](https://github.com/DDNdles/dsh-workflow) — 基于 SQLite 的强类型持久化多智能体动态工作流引擎，支持依赖图调度、审批检查点与断点续跑 · `dsh plugin add @ddnoodles/dsh-workflow`
- [dsh-grill-me](https://github.com/DDNdles/dsh-grill-me) — 交互式 /grill-me 需求访谈工作流，通过结构化选择题在编码前逐项对齐设计决策 · `dsh plugin add @ddnoodles/dsh-grill-me`
