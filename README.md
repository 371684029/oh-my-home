# oh-my-home

个人项目与方法论展示页（个人官网定位）。

> **第一目的**：用最简单、最低阅读成本的方式，把我的项目、工程方法论与认知**直接呈现在访客眼前——不靠点击切换、不放静态堆图，而是用自动循环视频、动态幻灯片和同步认知字幕直观喂懂。**

页面采用**单一清爽亮色画廊风**，集中呈现四个面向本地研发、人机协同与确定性出码的工程项目，并通过架构取舍与方法论侧面展现工程认知。

---

## 一、四个项目总览

| 项目 | 一句话定位 | 可见性 | 当前展示素材状态 |
| --- | --- | --- | --- |
| [oh-my-co-work](https://github.com/371684029/oh-my-co-work) | 把人、Agent、脚本和 TUI 放进同一条 Workflow | 私有 | 已内置脱敏三栏工作台案例（待补充 README 与打码实拍图） |
| [oh-my-cursor](https://github.com/371684029/oh-my-cursor) | 本机自托管的中文编码 Agent 壳 | 公开 | **已完成同步**：README 要点 + 4 张真实仓库截图 |
| [oh-my-decode-vue](https://github.com/371684029/oh-my-decode-vue) | 拖拽搭页面，导出可运行的 Vue / HTML | 公开 | **已完成同步**：README 要点（v2.16.0）+ 4 张真实仓库截图 |
| [oh-my-llm](https://github.com/371684029/oh-my-llm) | 多后端 LLM 代理，统一 OpenAI 兼容接口 | 私有 | 已内置架构路由案例（待补充 README 与脱敏截图） |

私有仓库链接对未授权访问者不可用；展示页通过脱敏案例、架构取舍与边界说明讲清项目价值，不依赖访客能打开私有源码。

---

## 二、已同步的两个公开仓库

### oh-my-cursor（公开）

本机桌面端自托管的 AI 编码 Agent 轻量控制面。浏览器端为深色中文对话页，不内置在线代码编辑器，网关默认仅监听回环地址 `127.0.0.1:38787`。

- **六种模式 + ACP 多代理**：智能体、计划、提问、审查、目标、调试六模式（`Shift + Tab` 循环切换），基于 Agent Client Protocol 接入 `grok build`、Cursor 等本机代理。
- **独立外置路由回看**：`/diff`、`/plans`、`/terminal`、`/logs`、`/grok-config`、`/quotas`、`/settings` 各自独立成页，会话 ID 直连，支持分支/会话 Diff 逐行红绿对比与「引用到对话」返工。
- **多密钥轮换与脱敏**：`keys.json`（权限 `0600`）支持多条密钥在鉴权/额度失败时自动故障切换，页面、接口与日志仅显示末四位；支持第三方推理并自动同步 `~/.grok/config.toml`。
- **本地边界克制**：默认仅听 `127.0.0.1:38787`，不信任请求自带的 `X-Forwarded-*`，支持 `@` 文件引用与粘贴图片（单文件 ≤ 5 MB，最多 8 个）。
- **已内置动态视频与实拍图**（`src/assets/real/`）：`cursor_demo.webm`（558 KB 循环演示视频）、`cursor_welcome.png`、`cursor_diff.png`、`cursor_terminal.png`、`cursor_logs.png`。

仓库：[https://github.com/371684029/oh-my-cursor](https://github.com/371684029/oh-my-cursor)

### oh-my-decode-vue（公开）

低代码前端可视化平台（`v2.16.0`）。核心命题：**把可视化搭出来的页面，变成结构清晰、可运行、可再次被平台消化的前端代码。**

- **12 列栅格画布与真组件搭建**：支持高端表格（`ProTable`）、高端表单（`ProForm`）、嵌套弹性容器与 Element Plus 组件拖拽缩放，支持 `W± / H±` 改跨格尺寸与撤销/重做。
- **多目标出码 + 语料库**：同一份 JSON Schema 导出 Vue 3 单文件组件（`.vue`）、Web Component（`.js`）、独立 CDN HTML（`.html`）、接口文档（`api.md`）与语料库（`corpus.jsonl`）。
- **自我循环与黑盒物料治理**：导出物内嵌 `@lowcode-material` 自描述元数据可重新导入；黑盒物料带 `inputs / outputs` 契约与不可变版本（锁定、升级、回滚、差异对比、fork）。
- **接口绑定与默认安全**：支持 `apiBinding` 浏览器 `fetch` 取数，无接口时自动生成 `/api/mock/` 与文档；表达式走受限解释器（绝不使用 `eval` / `new Function`），结合 `DOMPurify`、`Zod` 与原子写落盘。
- **已内置实拍图**（`src/assets/real/`）：`decode_designer.png`、`decode_export.png`、`decode_preview.png`、`decode_apidoc.png`。

仓库：[https://github.com/371684029/oh-my-decode-vue](https://github.com/371684029/oh-my-decode-vue)

---

## 三、待补充详情的两个私有仓库

### oh-my-co-work（私有）

人机协同工作台。一个工作流就是一个群聊：脚本、CLI、TUI 或 Agent 是成员，关键步骤留给人确认、拒绝或改参数。

- **本地优先**：SQLite、Markdown 台账、附件与日志留在本机。
- **内嵌真实终端**：交互式 CLI 走 PTY 与 xterm，过程不跳出工作台。
- **熔炉**：点桌宠进入本机 `grok` 对话，计划、炼化与建群在这一层完成。
- **文档中心**：群报告、会话索引与节点台账可搜、可编、可导出。
- **形态**：Windows 桌面版优先，Web 版同步维护。
- **待办（脱敏提示）**：如需替换为实拍图，请先遮挡原图中的内网 GitLab 地址、测试环境域名与本机路径。

仓库：[https://github.com/371684029/oh-my-co-work](https://github.com/371684029/oh-my-co-work)

### oh-my-llm（私有）

OpenAI 兼容的本机 HTTP 代理。本地 Cursor CLI、Cursor Cloud Agents、OpenAI、OpenCode 共用同一套 `/v1/chat/completions`。

- **按模型前缀路由**：客户端无感知切换目标后端。
- **完整基础接口**：流式与非流式聊天、模型列表、健康检查与请求日志页。
- **回环监听与排队保护**：默认只听本机回环地址；并发满排队，超时返繁忙。
- **零额外运行时依赖**：基于 Node.js 原生能力构建。

仓库：[https://github.com/371684029/oh-my-llm](https://github.com/371684029/oh-my-llm)

---

## 四、v0.1.0 规划文档

### 1. 对标参考
- **[openbot.run/#demo](https://openbot.run/#demo)**：直给真实场景案例与工作流，强调本地优先、多代理协作与人工确认。
- **[pachat.ai/zh](https://pachat.ai/zh)**：简洁大白话中文叙事，用清晰的工作台/群聊画面让价值一目了然。
- **核心原则**：快速、低成本向访客直接展示产品、认知与方法论，**不要等用户去点击**。
- **antfu.me / leerob.io**：克制排版、高信息信噪比与持续构建感。
- **架构师作品集模式**：通过「问题约束 → 架构取舍 → 数据/网络边界」让私有项目同样具备可读性。

### 2. 视觉风格决策
- **定调：单一「轻快亮色画廊风」**（暂不做双主题切换，集中打磨内容表达）。
  - 画布 `#F6F6F3` · 卡片 `#FFFFFF` · 辅底 `#EFEFEA` · 发丝线 `#E2E2DC` · 主文字 `#141413` · 点睛色 `#1D4ED8`。
  - 放弃机甲风（噪音重）与赛博风（廉价模板感），明亮画布能同时稳稳托住深色控制台截图（`oh-my-cursor`）与浅色设计器截图（`oh-my-decode-vue`）。
- **字体**：`Plus Jakarta Sans` + `Noto Sans SC` + `IBM Plex Mono`（仅用于仓库名、路由与编号）。

### 3. 页面结构（无需点击，下滑直接看）
1. **极简三段顶栏**：`oh-my-home` ｜ `案例实拍 / 项目详情 / 形态对照 / 方法论` ｜ `GitHub`。
2. **首屏与 4 列项目速览**：一句话说明整体方向，下方满宽 4 列入口直达各项目。
3. **案例与实拍画廊（`#showcase`）**：零点击平铺直出——公开仓库直接展示 4 张仓库真实截图（支持点击放大原图）；私有仓库直接展示脱敏三栏工作台与统一代理路由场景。
4. **工具链关系脉络图（`#ecosystem`）**：串联 `oh-my-llm → oh-my-cursor → oh-my-co-work` 本机 AI 闭环线与 `oh-my-decode-vue` 前端出码线。
5. **项目详情与架构取舍（`#projects`）**：支持 `全部 / 公开 / 私有` 筛选，每项含定位、痛点与人群、已落地能力、架构取舍卡与仓库入口。
6. **横向对照表（`#comparison`）** + **工程方法论（`#methodology`，4 条原则反向链接回具体项目取舍卡）** + **建设进度与页脚**。
7. **快捷跳转面板（`⌘K` / `Ctrl+K`）**：全局检索项目、案例与方法论。

### 4. 工程方法论四条主线
1. **本地优先与边界克制**（`oh-my-co-work` / `oh-my-cursor` / `oh-my-llm`）
2. **把人留在关键回路里**（`oh-my-co-work` / `oh-my-cursor`）
3. **协议统一而非绑死厂商**（`oh-my-llm` / `oh-my-cursor`）
4. **自描述产物与可追溯台账**（`oh-my-decode-vue` / `oh-my-co-work`）

---

## 五、本地开发与 GitHub Pages 静态部署

本项目是纯前端静态站点（Vite + React + TypeScript + Tailwind CSS v4），**可直接部署到 GitHub Pages**。

### 本地运行
```bash
npm install
npm run dev      # http://127.0.0.1:3000
npm run lint     # tsc --noEmit
npm run build    # 生成 ./dist 静态产物
```

### GitHub Pages 自动部署
- `vite.config.ts` 已配置 `base: './'`，兼容根域名与 `/oh-my-home/` 子路径。
- 仓库已内置 `.github/workflows/deploy.yml`：推送至 `main` 分支后，在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions** 即可自动发布。
- 官方资源限制：单站构建产物 **≤ 1 GB**、月带宽 **100 GB（软上限）**；当前 8 张公开仓库实拍图合计约 **755 KB**，后续如接入较大视频建议压缩或外链托管。

---

## 六、当前进度

- [x] 仓库结构与 `v0.1.0` 规划文档（已合并进本 `README.md`）
- [x] 视觉定调（单一轻快亮色画廊风）与 GitHub Pages 部署配置
- [x] 拉取并同步两个公开仓库（`oh-my-cursor`、`oh-my-decode-vue`）的 README 与 8 张真实截图
- [x] 实现无需点击切换的平铺案例画廊、关系脉络图、架构取舍卡、方法论溯源与 `⌘K` 快捷跳转
- [ ] 补充两个私有仓库（`oh-my-co-work`、`oh-my-llm`）的 README 正文与脱敏实拍截图
- [ ] 推送 `main` 并开启 GitHub Pages 线上预览
