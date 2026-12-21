# 🏗️ 基础设施 / 插件管理 / 开发工具

> **基建与开发**：插件管理器/注册表、健康检查、沙箱、遥测、hook、Docker、运维、自进化。返回 [目录](../README.md#分类目录)

## 插件管理 / 注册表 / 市场

- [plugin-registry](https://github.com/vlln/plugin-registry) — 插件管理控制台：浏览器面板管理官方 repository 插件 + 开发引导 ⭐60
- [dsh-plugin-manager-registry](https://github.com/Jesse-njx/dsh-plugin-manager-registry) — 离线容忍的注册表：从 awesome 列表/GitHub topics/npm 发现并去重 DSH 插件
- [dsh-hub](https://github.com/omdsh-dev/dsh-hub) — OMDSH 社区扩展 hub（基于官方 contracts） ⭐3 · `dsh plugin add @omdsh/dsh-hub`
- [dsh-plugin-installer](https://github.com/Toukaiteio/dsh-plugin-installer) — 把 DSH 快速接入 GitHub 插件生态的市场插件 ⭐5 · `dsh plugin add dsh-plugin-installer`
- [dsh-super-injector](https://github.com/yjh051108/dsh-super-injector) — 超级模组注入器：运行时注入本地插件包（junction + loader.create，热重载） ⭐166 · `dsh plugin add @dsh-external/dsh-super-injector`
- [oh-my-dsh](https://github.com/LaplaceYoung/oh-my-dsh) — 面向 DSH 的插件生态：700+ 插件，扩展接缝注册不改 agent-loop ⭐59
- [dsh-plugin-hub](https://github.com/Noob-stupid/dsh-plugin-hub) — 插件管理面板 + 多源市场：一键启停（HMR 生效）、GitHub/Gitee/自定义源并行搜索、静态索引市场（500+ 插件 / 300 技能）、技能安装/停用/删除、套装一键装配、框架一键升级 ⭐139 · `dsh plugin add dsh-plugin-hub`

## 健康检查 / 诊断 / 审计

- [dsh-plugin-check](https://github.com/omdsh-dev/dsh-plugin-check) — 插件健康检查：扫描清单协议/patch 格式/构建陷阱/hub 状态 ⭐25 · `dsh plugin add @deepseek-ai/dsh-plugin-check`
- [dsh-plugin-doctor](https://github.com/lin-cheng-lab/dsh-plugin-doctor) — 插件体检：安装前检查 peer 版本兼容性 · `dsh plugin add dsh-plugin-doctor`
- [dsh-doctor](https://github.com/asdf17128/dsh-doctor) — profile 健康检查：找 patch 静默破坏的配置/死 patch/工具名冲突 ⭐1
- [dsh-capability-inspector](https://github.com/tree201/dsh-capability-inspector) — DSH Doctor + 运行时诊断（工具/模型/技能/工作区/会话/插件/MCP 排障） ⭐2 · `dsh plugin add dsh-capability-inspector`
- [dsh-security-audit](https://github.com/omdsh-dev/dsh-security-audit) — 本机安全审计：配置/插件来源/会话/网络暴露面，只读脱敏报告 ⭐17 · `dsh plugin add @deepseek-ai/dsh-security-audit`
- [dsh-session-health](https://github.com/omdsh-dev/dsh-session-health) — 会话文件帧级扫描诊断（torn/损坏/空会话检测） ⭐9 · `dsh plugin add @deepseek-ai/dsh-session-health`
- [dsh-passwords](https://github.com/slywalker2006/dsh-passwords) — dsh 登录网关（密码门）：远程访问鉴权 + 多用户账号管理，HTTPS/防爆破/审计日志 ⭐98 · `dsh plugin add github:slywalker2006/dsh-passwords`

## 运行时 / 沙箱 / 遥测 / hook

- [dsh-evolve](https://github.com/william-jin-cmu/dsh-evolve) — 自进化：agent 会话内给自己热挂载/卸载持久化插件 ⭐13 · `dsh plugin add @dsh-external/dsh-evolve`
- [dsh-trace](https://github.com/vibeinging/dsh-trace) — 遥测后端：导出 turns/model steps/tool calls 到 yiTrace ⭐1 · `dsh plugin add @deepseek-ai/dsh-trace`
- [fabric](https://github.com/omdsh-dev/fabric) — 类似 MC Fabric 的 hook 处理器 ⭐18 · `dsh plugin add cordis-fabric-bundle`
- [sandbox-micro](https://github.com/omdsh-dev/sandbox-micro) — microsandbox 沙箱支持 ⭐4 · `dsh plugin add @deepseek-ai/dsh-sandbox-microsandbox`
- [sandbox-mxc](https://github.com/omdsh-dev/sandbox-mxc) — 微软跨平台沙盒支持 ⭐2 · `dsh plugin add @deepseek-ai/dsh-sandbox-mxc`
- [sandbox-nono](https://github.com/omdsh-dev/sandbox-nono) — nono 沙盒支持 ⭐2 · `dsh plugin add @deepseek-ai/dsh-sandbox-nono`
- [dsh-stream-rules](https://github.com/jiesou/dsh-stream-rules) — 按需注入规则、不浪费上下文 ⭐4 · `dsh plugin add dsh-stream-rules`
- [dsh-git-identity](https://github.com/LoserFox/dsh-git-identity) — git 提交固定使用环境自身作者身份 ⭐6 · `dsh plugin add @loserfox/git-identity`
- [dsh-plugin-graph](https://github.com/erduotong/dsh-plugin-graph) — 插件关系图谱可视化 ⭐2 · `dsh plugin add dsh-plugin-graph`
- [dsh-dev-actions](https://github.com/skitse/dsh-dev-actions) — Agent 提议的可复用开发命令，转为侧栏动作 ⭐1 · `dsh plugin add dsh-dev-actions`
- [dsh-tool-policy](https://github.com/Drifter-yh/dsh-tool-policy) — 声明式默认拒绝的工具策略 ⭐3 · `dsh plugin add dsh-tool-policy`
- [dsh-openai-codex-auth](https://github.com/yoke233/dsh-openai-codex-auth) — OpenAI Codex OAuth 登录与用量卡 ⭐15 · `dsh plugin add dsh-openai-codex-auth`

## 分发 / 运维 / 迁移

- [deepseek-harness-docker](https://github.com/runzhliu/deepseek-harness-docker) — 社区 Docker/K8s 打包（加固镜像 + Compose + Helm） ⭐223
- [dsh-harness-ops](https://github.com/fakechris/dsh-harness-ops) — 运维工具箱：A/B 双槽快照升级、自动恢复、回滚、诊断自愈 ⭐16
- [dsh-multica-runtime](https://github.com/multica-ai/dsh-multica-runtime) — Multica 的 DSH runtime 桥接（stdio JSONL 协议） ⭐94 · `dsh plugin add @multica-ai/dsh-runtime`
- [session-teleport](https://github.com/omdsh-dev/session-teleport) — PostgreSQL 单写者会话交接服务 ⭐2 · `dsh plugin add @mattheliu/session-teleport`
- [session-persistence-rdb](https://github.com/morlay/session-persistence-rdb) — session 关系型数据库持久化（已归档，仅供参考） ⭐3
- [dsh-market](https://github.com/dsh-market/dsh-market) — DSH 可视化插件市场：浏览/搜索/一键安装 ⭐15226 · `dsh plugin add github:dsh-market/dsh-market`
- [dsh-webui-market-plugin](https://github.com/Sanqi-normal/dsh-webui-market-plugin) — dsh Web GUI 社区插件市场：浏览 awesome-dsh-plugin 目录/安装/卸载 ⭐105 · `dsh plugin add github:Sanqi-normal/dsh-webui-market-plugin`

- [dsh-config-manager](https://github.com/xiajiajun516/dsh-config-manager) — DSH 配置备份 / 恢复 / 导出 / 导入 / 迁移与同步：dry-run 预览、冲突逐项决策、失败自动回滚、跨机路径重映射、可选加密凭据载荷 ⭐456 · `dsh plugin add dsh-config-manager`
- [sofagent](https://github.com/KongFangXun/sofagent) — 开源 FDE Harness 约束层：24 条 git diff 审计规则 + 80 个 MCP 工具 + 9 款 cordis-plugin 深度集成，Agent 违规当场拦截 ⭐57
- [dsh-backup](https://github.com/xiaoyuyu6420/dsh-backup) — 备份/恢复 DSH 用户数据：定时备份与分级保留、sha256 校验、升级前自动快照与迁移预检（预测哪些会话升完打不开）、会话日志体检（doctor）与定点修复、宿主起不来也能用的救援控制台 ⭐56 · `dsh plugin add @xiaoyuyu6420/dsh-backup`
- [dsh-git-server](https://github.com/weibaohui/dsh-git-server) — Git 服务器：内嵌 ts-gogs（Gogs 的 TypeScript 平替），独立端口跑完整 Git 服务（HTTP clone/push、网页端、issue/PR/wiki），可复用 user-management 的用户名密码，设置页一键启停 ⭐1 · `dsh plugin add @weibaohui/dsh-git-server`
- [dsh-fde-tools](https://github.com/weibaohui/dsh-fde-tools) — FDE 工具箱全家桶：安装一个插件带上一批常用 dsh 插件（代码仓库 / 挂载盘 / 知识库 / 定时任务 / 自动续跑 / 界面微调 / 自动复盘 / 文件管理 / 智能标题 / 任务看板 / 插件市场 / 上下文 / IM 接入 / 侧栏增强），面板看状态、一键补装 ⭐5 · `dsh plugin add @weibaohui/dsh-fde-tools`
- [dsh-sync](https://github.com/weibaohui/dsh-sync) — 多机同步：让多台机器上的 dsh 通过一个私有 GitCode 仓库保持一致——技能、会话、设置、插件清单四类内容各有独立开关；变更走分支 → PR → 合并，推送前自动回填远端新增防误删，支持 AI 智能对齐（语义合并双方改动）与一键解决冲突；强制私有仓库，pull 不覆盖本地改动 ⭐20 · `dsh plugin add @weibaohui/dsh-sync`
- [dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules) — Claude Code 风格声明式权限规则：按序 allow/deny/ask YAML 规则在 tools/pre-execute 瀑布匹配工具名/参数/工作区路径/agent 身份，会话日志审计 + 干跑 + 热重载 ⭐139 · `dsh plugin add dsh-permission-rules`

- [user-management](https://github.com/weibaohui/user-management) — 用户管理：给 dsh web 加登录门禁，未登录访问弹登录/注册页，首个注册者自动成为管理员；管理员可管理用户/角色，带登录与访问审计 ⭐2 · `dsh plugin add @weibaohui/user-management`
- [dsh-privacy-guard](https://github.com/amwangfan/dsh-privacy-guard) — 隐私保护：本地网关凭据脱敏与流式还原、豁免白名单、加密密钥管理、凭据保护模型入口，内置 Qwen2.5-0.5B 本地模型探针与泄密探测沙箱及部署控制 · `dsh plugin add github:amwangfan/dsh-privacy-guard`

## 社区投稿 / Community additions (2026-12)

- [dsh-maze](https://github.com/lamost423/dsh-maze) — 执行迷宫：可视化 Agent 执行轨迹、工具与 Token 数据，支持多会话对比。 ⭐98 · `dsh plugin --profile web add dsh-maze`
- [dsh-version-guard](https://github.com/skyjjgw/dsh-version-guard) — 记录插件版本与 profile 快照，启动失败时可通过独立恢复页回退。 ⭐2 · `dsh plugin --profile web add github:skyjjgw/dsh-version-guard`
- [dsh-remote-bridge](https://github.com/westanke/dsh-remote-bridge) — DSH 远程连接桥接与部署运维。 远程访问涉及文件、设备与鉴权，部署前审查。 ⭐6
- [dsh-plugin-example](https://github.com/WJDdidi-1/dsh-plugin-example) — DSH 插件开发示例。 · `dsh plugin add dsh-plugin-example`
- [dsh-plugin-toolkit](https://github.com/WJDdidi-1/dsh-plugin-toolkit) — DSH 插件开发工具包。 ⭐6 · `dsh plugin add dsh-plugin-toolkit`
- [dsh-plugin-upgrader](https://github.com/zuwenyin/dsh-plugin-upgrader) — 插件升级管理。 升级前备份并核查变更。 ⭐4
- [dsh-server-resources](https://github.com/brungcm/dsh-server-resources) — 只读查看 CPU、内存、磁盘及进程资源。
- [dsh-code-report](https://github.com/f-e-n-g-0531/dsh-code-report) — 生成多仓库 Git/SVN 发布报告。 · `dsh plugin --profile desktop add @feng0531/dsh-code-report@1.10.3`
- [dsh-ruleset](https://github.com/cengcengcai-creator/dsh-ruleset) — 验证 Agent 是否遵循 AGENTS.md 等项目规则。 · `dsh plugin --profile web add dsh-ruleset`
- [dsh-restart-wake](https://github.com/zgq0106/dsh-restart-wake) — DSH 重启唤醒与核心故障恢复。 重启会影响会话，先保存工作。
- [dsh-service-check](https://github.com/cndoin/dsh-service-check) — 检查 DSH Host Service 注入与方法调用，并生成插件脚手架、巡检仓库链接。
- [dsh-plugin-index](https://github.com/ymck-x/dsh-plugin-index) — DSH 插件索引与安装入口。 ⭐4
- [dsh-workspace](https://github.com/gabrielbav/dsh-workspace) — DSH 插件合集：会话删除、MCP 连接器、插件扫描、代码沙箱及 AWS MCP。 各子包安装及安全边界不同，按独立文档核查。 ⭐1
- [undohaven](https://github.com/Antipas/undohaven) — DSH 家目录加密快照与恢复。 备份和恢复前核查密钥与恢复流程。
- [dsh-oauth](https://github.com/DSHJJJ/dsh-oauth) — DSH Web 第三方 OAuth/OIDC 登录与账号白名单。 涉及登录认证，生产部署前需独立安全审查。
- [beforewrite](https://github.com/caishengshuo/beforewrite) — 写盘前保存文件版本，支持差异查看和回滚。 ⭐1
- [dsh-plugins-hub](https://github.com/maryasov/dsh-plugins-hub) — 插件市场侧栏与 Agent 搜索、详情、安装工具。 package.json 声明 MIT，独立许可证文件待补；第三方安装来源需核查。
- [dsh-publish-helper](https://github.com/fubai-fenzhi/dsh-publish-helper) — DSH 插件发布助手：按 topic 发现插件、上架就绪检查、生成提交材料、preflight、发布与撤回 · `dsh plugin --profile web add dsh-publish-helper`
- [dsh-gate](https://github.com/fubai-fenzhi/dsh-gate) — 确定性门禁：gates.json 配置驱动 PASS/FAIL 与失败码，用于发布/对齐检查，随包带 gate 与 grill-me 技能
- [dsh-capability-index](https://github.com/fubai-fenzhi/dsh-capability-index) — 能力索引：一个工具加一个按需技能，列出已装插件的工具与技能，先查已有能力再决定要不要造 · `dsh plugin --profile web add dsh-capability-index`

<!-- nav:start -->
---
← [上一类: 🌐 浏览器 / 搜索](browser-search.md) · [返回目录](../README.md) · [下一类: 🎮 娱乐 / 其他](fun-other.md) →
<!-- nav:end -->
