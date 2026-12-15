# 🖥️ 桌面端 / TUI / 移动端

> **运行外壳**：桌面壳（Electron/WPF/Wails/Tauri）、终端 TUI、移动端、常驻桌面助手。返回 [目录](../README.md#分类目录)

> 注意：`deepseek-harness-desktop`、`dsh-desktop` 有多个作者各自的实现，请按 owner/repo 区分。

## 终端 TUI

- [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) — Claude Code 风格全屏交互终端：像素鲸鱼顶栏、流式思考展开、双击 Esc 回滚、上下文/TPS 仪表 ⭐8997 · `dsh plugin add dsh-cc-tui`
- [dsh-tianshu-tui](https://github.com/huiliyi37/dsh-tianshu-tui) — DSH 终端 TUI（天枢） ⭐323 · `dsh plugin add @huiliyi37/dsh-tianshu-tui`
- [dsh-pi-tui](https://github.com/lqhl/dsh-pi-tui) — Pi TUI 前端：流式 markdown、思考折叠、工具卡、斜杠命令 ⭐2
- [deepseek-harness-tui](https://github.com/gxinxing/deepseek-harness-tui) — Ink/React 终端原生 TUI ⭐13 · `dsh plugin add deepseek-harness-tui`
- [dsh-tui](https://github.com/dsh-tui/dsh-tui) — Claude Code 风格终端 UI（out-of-tree bundle） ⭐48 · `dsh plugin add @dsh-tui/dsh-tui`

## 社区发行版

- [oh-dsh](https://github.com/hust-open-atom-club/oh-dsh) — 一站式社区发行版：TUI、桌面端与 Web UI 三种形态统一体验 ⭐324 · `dsh plugin add @oh-dsh/desktop`

## 桌面壳（多作者）

- [deepseek-harness-desktop](https://github.com/chyra-moon/deepseek-harness-desktop) — Windows 原生桌面壳：1:1 官方 Web UI + 内置服务器托管 + 托盘驻留 ⭐19
- [deepseek-harness-desktop](https://github.com/Easyhoov/deepseek-harness-desktop-windows) — 非官方进程内 Windows 桌面应用（托盘 + 原生通知 + IPC） ⭐3
- [dsh-desktop](https://github.com/bruc3van/dsh-desktop) — 社区维护的非官方桌面客户端（复用官方实例或内置运行时） ⭐112
- [dsh-desktop](https://github.com/zsyu9779/dsh-desktop) — Wails(Go) 桌面壳，Codex 风格原生应用 ⭐13
- [dsh-desktop](https://github.com/mrbbbaixue/dsh-desktop) — .NET 10 WPF + WebView2 桌面启动器 ⭐6
- [dsh-desktop](https://github.com/dataelement/dsh-desktop) — 跨平台桌面应用 ⭐20734
- [dsh-desktop-electron](https://github.com/Void0312Aurora/dsh-desktop-electron) — 跨平台 Electron 桌面壳（托盘驻留、无内置 Node）（已归档，仅供参考） ⭐3
- [deepseek-harness-desktop](https://github.com/anywhere-labs/deepseek-harness-desktop) — 现代化 DeepSeek Harness 桌面端体验 ⭐37688
- [Deepseek-Harness-Desktop](https://github.com/ChisaAlter/Deepseek-Harness-Desktop) — Electron 桌面壳：主题/背景图/托盘，对话仍走官方 dsh web ⭐218 · `dsh plugin add deepseek-harness-desktop`
- [dsh-tray-launcher](https://github.com/fancr-code/dsh-tray-launcher) — Windows 桌面托盘启动器：无窗口运行 dsh web，托盘右键切换图标（梁祖/鲸鱼娘/DeepSeek/自定义），退出即全退 · `npm i -g dsh-tray-launcher && dsh-tray-install` ⭐7

## 本地工作台

- [dsh-work](https://github.com/vibeinging/deepseek-harness-desktop-app) — 本地 AI 工作桌面：Session/文件/数据分析/MCP/Office 一体化 ⭐501

## 移动端 / 常驻助手

- [Cetus](https://github.com/william-jin-cmu/cetus) — 统一桌面 Agent 客户端，支持 DeepSeek Harness、Claude Code、Codex 等多种运行时 ⭐153
- [dsh-mobile](https://github.com/lehhair/dsh-mobile) — 移动端客户端（⚠️ dsh-external，公开性待核实） ⭐26
- [deepseek-harness-tui](https://github.com/openma-ai/deepseek-harness-tui) — Rust/ratatui 编写的 DSH 终端 TUI ⭐87 · `dsh plugin add github:openma-ai/deepseek-harness-tui`

- [dsh-ssh-tui](https://github.com/cyjyyd/dsh-ssh-tui) — 跳板机/高延迟 SSH 上的 DSH 终端：纯 ANSI、增量重绘；SSH 掉线后会话不丢，`--resume` 接回 ⭐3 · `dsh plugin --profile tui add dsh-ssh-tui`

## 社区投稿 / Community additions (2026-12)

- [dsh-adapt-packs](https://github.com/LUgABeEEE/dsh-adapt-packs) — 移动端适配包与兼容列表。 ⭐2 · `dsh plugin add dsh-adapt-packs`
- [Rowel](https://github.com/0x5446/rowel) — DSH 原生 iPhone 客户端。 远程客户端，核查设备配对与授权。 ⭐6
- [DSH-Mobile-Agent-Remote](https://github.com/GamePlayer-1001/DSH-Mobile-Agent-Remote) — 手机端远程连接 DSH Agent。 远程任务与审批，部署前核查鉴权。 ⭐2
- [dsh-zen-remote](https://github.com/KyoMio/dsh-zen-remote) — 远程访问与端到端加密多机对等组网：通过手机 PWA 远程操控和审批 DSH 会话，支持锁屏 Web Push，可在配对电脑之间共享会话，机器无需公网 IP。

<!-- nav:start -->
---
← [上一类: 🎨 Web UI / 皮肤 / 主题](ui-themes.md) · [返回目录](../README.md) · [下一类: 🤖 Agent 编排 / 多 Agent](agent-orchestration.md) →
<!-- nav:end -->
