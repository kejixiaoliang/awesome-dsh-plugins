# 📡 通知 / 渠道 / 远程

> **对外通讯**：Telegram/微信/QQ/飞书机器人、桌面通知、webhook、SSH 远程、对话分享。返回 [目录](../README.md#分类目录)

## IM 机器人 / 渠道

- [telegram](https://github.com/LoserFox/telegram) — Telegram Bot API 桥接：长轮询、per-chat 会话、HTML 格式化 ⭐7 · `dsh plugin add @loserfox/telegram`
- [dsh-telegram](https://github.com/ben7am1n/dsh-telegram) — Telegram 运行时适配器（per-chat 会话、allowlist 认证） ⭐4 · `dsh plugin add dsh-telegram`
- [DSH-Telegram-Relay](https://github.com/congchuanling-dot/DSH-Telegram-Relay) — 通过 Telegram 远程对话并接收通知 ⭐5 · `dsh plugin add dsh-telegram-relay`
- [dsh-chatnode-wechat](https://github.com/Jesse-njx/dsh-chatnode-wechat) — 通过 iLink 网关在微信里与 DSH agent 聊天/监控/审批 ⭐8 · `dsh plugin add @dsh-cowork/chatnode-wechat`
- [dsh-lark-bridge](https://github.com/imetn/dsh-lark-bridge) — 双向飞书控制器 ⭐6 · `dsh plugin add dsh-lark-bridge`
- [dsh-onlyne](https://github.com/dbydd/dsh-onlyne) — IM 网关：从 dsh 会话收发 QQ/微信/飞书/Telegram 消息 ⭐1
- [dsh-im](https://github.com/xmanrui/dsh-im) — 一个设置入口统一接入飞书/微信/钉钉/企业微信/QQ/Slack/Telegram/Discord/WhatsApp 机器人，支持扫码、Manifest 或凭据绑定 · `npx -y github:xmanrui/dsh-im install` ⭐4193

## 通知

- [dsh-notification](https://github.com/omdsh-dev/dsh-notification) — 回合完成桌面通知，按结果分控 + 关键词过滤 ⭐95 · `dsh plugin add dsh-notification`
- [dsh-notify-windows](https://github.com/SeverusZh/dsh-notify-windows) — Windows 通知（零依赖） ⭐12
- [dsh-win-notify](https://github.com/MuziIsabel/dsh-win-notify) — Windows toast 通知（任务完成带声音） ⭐3 · `dsh plugin add dsh-win-notify`
- [dsh-web-ui-notify](https://github.com/bill9109/dsh-web-ui-notify) — 桌面通知提醒 ⭐33 · `dsh plugin add @bill9109/dsh-web-ui-notify`
- [dsh-session-notification](https://github.com/dingyi222666/dsh-session-notification) — 会话完成等四种状态通知，支持浏览器提示 ⭐39 · `dsh plugin add @dingyi222666/dsh-session-notification`

- [dsh-bell-notify](https://github.com/Laplace-bit/dsh-bell-notify) — 生命周期事件铃声 + 右下角呼吸状态点（Web Audio 合成，零音频文件，可上传自定义音） ⭐5 · `dsh plugin add github:Laplace-bit/dsh-bell-notify`
- [task-chime](https://github.com/Abel-86/task-chime) — 审批/权限请求与任务完成提示音，GUI 设置中可自定义声音、音量与冷却 · `dsh plugin add task-chime`
- [dsh-reminder-macos-ios](https://github.com/nuoiosa/dsh-reminder-macos-ios) — 会话回合结束而你不在 DSH 时,通过 macOS Reminders(经 iCloud 同步到 iPhone)提醒你;合并提醒、已读取消、到期自动删除 · `dsh plugin --profile web add github:nuoiosa/dsh-reminder-macos-ios`

## 远程 / 集成 / 分享

- [dsh-ssh](https://github.com/UynajGI/dsh-ssh) — SSH 远程执行（ProxyJump 链、SFTP 文件系统、PTY） ⭐20
- [dsh-webhook-bridge](https://github.com/ben7am1n/dsh-webhook-bridge) — 通用 webhook 接收器：POST /hook/:channel 唤醒 per-channel agent · `dsh plugin add dsh-webhook-bridge`
- [dsh-open-in-vscode](https://github.com/omdsh-dev/dsh-open-in-vscode) — 从 Web GUI 一键在 VS Code 中打开工作区目录 ⭐54 · `dsh plugin add dsh-open-in-vscode`
- [dsh-share](https://github.com/hellodigua/dsh-share) — 一键分享你的对话 ⭐47 · `dsh plugin add @dsh-external/dsh-share`
- [dsh-conversation-share](https://github.com/bill9109/dsh-conversation-share) — 分享任意段落的对话 ⭐3 · `dsh plugin add @bill9109/dsh-conversation-share`

- [dsh-remote-dsh](https://github.com/hutao562/dsh-remote-dsh) — 在侧边栏顶部加一行，点击后整页切换成另一台 DSH 主机的 Web GUI（通过回环端口访问），并在该行显示那台主机的会话状态（运行中、有新活动、正等你回答） ⭐2 · `dsh plugin --profile web add dsh-remote-dsh`

## 社区投稿 / Community additions (2026-12)

- [dsh-my-phone](https://github.com/ssy-in/dsh-my-phone) — 手机端与 DSH 会话的远程交互。 远程访问，部署前核查鉴权及网络暴露。
- [dsh-mishu](https://github.com/AIcivilization/dsh-mishu) — 小秘书：GitHub 通知分诊与到期事项提醒。 自动处理 GitHub 通知与事项，需核查凭据和关闭权限。 ⭐2
- [dsh-deepcanary](https://github.com/Oscar-Williams/dsh-deepcanary) — DSH 监测和通知插件。 ⭐152 · `dsh plugin --profile web add dsh-deepcanary@0.2.0-rc.3`
- [dsh-phone](https://github.com/opentandem/dsh-phone) — 通过手机向 DSH 发送任务。 远程连接与后台 Runner 涉及权限。 ⭐2

<!-- nav:start -->
---
← [上一类: 🔁 工作流 / 自动化](workflow-automation.md) · [返回目录](../README.md) · [下一类: 🌐 浏览器 / 搜索](browser-search.md) →
<!-- nav:end -->
