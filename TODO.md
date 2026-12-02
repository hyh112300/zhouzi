# TODO

## 1. 主页全面重做（Landing Redesign）— 已完成
- **背景**：当前 `apps/landing` 的 Three.js 场景与页面视觉偏模板化，整体质感一般。
- **目标**：重新设计并重构 `zhouzi.icu` 主页视觉与交互体验，使其更贴合「AI 应用与前端工程」个人定位。
- **已完成范围**：
  - [x] 移除重型 Three.js 场景与冗余哲学模块，落地轻量化 WebGL 2 光学透视交互装置（`PortalLensConsole`）与全局滚动协调
  - [x] 优化作品集展示形式：支持项目架构节点图解、交互式深挖抽屉（`ProjectDetailDrawer`）与三段经历横向滚动时间线
  - [x] 统一主站与知识库（`/blog`）的设计语言、深浅色自适应主题与导航衔接（含桌面端三列知识库网格与独立联系收口区）

## 2. 个人工具链 & 一年 AI 使用经验沉淀专栏
- **背景**：近一年深度在业务开发、二开重构与日常工程中重度使用 AI 工具链（AI Coding、Agent 工作流、Skills / MCP 定制等），需要系统梳理并输出成可复用的个人方法论。
- **目标**：在 `apps/blog` 中持续沉淀以下内容：
  - [x] **个人工具链清单（Uses 2026）**：已在 `apps/blog/docs/posts/uses-2026.mdx` 整理编辑器/IDE、终端、Agent CLI、调试代理与效率工具工作流
  - [x] **一年 AI Coding 实战复盘**：已在 `apps/blog/docs/posts/ai-coding-retrospective.mdx` 复盘 Claude Code 终端工作流、设计稿 MCP 视觉还原、方案优先策略与 Rewind 纠偏习惯
  - [x] **从传统前端到 AI 应用前端的工程踩坑**：已在 `apps/blog/docs/interview/` 沉淀流式输出与防闪烁（`ai-streaming.mdx`）、`iframe` 宿主认证与同域部署（`iframe-host-auth.mdx`）、客户端 DOM 截图导出（`client-export.mdx`）
  - [ ] **前端八股与手写题持续补完**：已在 `apps/blog/docs/interview/` 建立核心篇与 `coding/0001`–`0002`，继续补充高频原理与手写实现

## 3. 在线简历 PDF 替换 — 已完成
- [x] 将更新为 `hyh112300@163.com` 邮箱后的最新简历导出为 PDF，放置到 `apps/landing/assets/resume.pdf`
- [x] 已将本地 `apps/landing/assets/resume.pdf` 同步覆盖到服务器挂载路径 `/var/www/resume/resume.pdf`（SHA-256 校验一致）
