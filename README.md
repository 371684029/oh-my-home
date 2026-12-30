# oh-my-home

个人展示页。当前仓库先放这份说明，页面本身随后再做。

展示重点是下面四个项目：人机协同工作台、本机编码 Agent 壳、Vue 低代码出码，以及 OpenAI 兼容的 LLM 代理。

## 四个项目

| 项目 | 一句话 | 仓库 |
|------|--------|------|
| [oh-my-co-work](https://github.com/371684029/oh-my-co-work) | 把人、Agent、脚本和 TUI 放进同一条 Workflow | 私有 |
| [oh-my-cursor](https://github.com/371684029/oh-my-cursor) | 本机自托管的中文编码 Agent 壳 | 公开 |
| [oh-my-decode-vue](https://github.com/371684029/oh-my-decode-vue) | 拖拽搭页面，导出可运行的 Vue / HTML | 公开 |
| [oh-my-llm](https://github.com/371684029/oh-my-llm) | 多后端 LLM 代理，统一 OpenAI 兼容接口 | 私有 |

私有仓库的链接对未授权访问者不可用。展示页会写清项目做什么、怎么用，不依赖访客能打开源码。

### oh-my-co-work

人机协同工作台。一个工作流就是一个群聊：脚本、CLI、TUI 或 Agent 是成员，关键步骤留给人确认、拒绝或改参数。

- 本地优先：SQLite、Markdown 台账、附件和日志都留在本机。
- 内嵌真实终端：交互式 CLI 走 PTY 和 xterm，过程不跳出工作台。
- 熔炉：点桌宠进入本机 `grok` 对话，计划、炼化和建群都在这一层完成。
- 文档中心：群报告、会话索引和节点台账可搜、可编、可导出。
- 当前形态：Windows 桌面版优先，Web 版同步维护。源码与发布包版本见该仓库 README。

仓库：[https://github.com/371684029/oh-my-co-work](https://github.com/371684029/oh-my-co-work)

### oh-my-cursor

本机桌面端自托管的 AI 编码 Agent 轻量控制面。浏览器里是深色对话页，没有在线代码编辑器；网关默认只听回环地址。

- 编码内核走 Agent Client Protocol，可接 Cursor、grok build、OpenCode、Claude、Codex 等本机代理。
- 对话、计划、Diff、终端、日志分页面打开，同一会话可以回看改动和运行记录。
- 数据落在本机目录，密钥只显示末四位。
- 定位是单仓库本地研发闭环，不做远程访问和公网暴露。

仓库：[https://github.com/371684029/oh-my-cursor](https://github.com/371684029/oh-my-cursor)

### oh-my-decode-vue

低代码前端可视化平台。页面在设计器里是一份 JSON Schema，表格、表单和按钮都由这份 Schema 渲染。

- 网格画布上拖入、缩放、对齐，改配置而不是改业务代码。
- 同一份 Schema 导出 Vue 单文件组件、Web Component 和独立 HTML，并生成语料库。
- 导出物自描述，可以再被平台导入，形成物料循环。
- 黑盒物料带 inputs / outputs 契约和版本：锁定、升级、回滚、差异对比。
- 平台只做前端可视化与出码，不生成后端业务代码。当前对外版本见该仓库 README。

仓库：[https://github.com/371684029/oh-my-decode-vue](https://github.com/371684029/oh-my-decode-vue)

### oh-my-llm

OpenAI 兼容的 HTTP 代理。本地 Cursor CLI、Cursor Cloud Agents、OpenAI、OpenCode 共用同一套 `/v1/chat/completions`。

- 按模型前缀选择后端，客户端无感知。
- 支持流式与非流式聊天，以及模型列表、健康检查和日志页。
- 默认只监听本机回环地址；并发满了排队，超时再返回繁忙。
- Node.js 服务，运行时不依赖额外 npm 包。当前版本见该仓库 README。

仓库：[https://github.com/371684029/oh-my-llm](https://github.com/371684029/oh-my-llm)

## 展示页要呈现什么

页面按这四个项目组织，每个项目一块：

1. 名称、一句话定位、公开或私有。
2. 解决什么问题、给谁用。
3. 三到五条已经落地的能力，不写未做完的规划当现状。
4. 技术形态：桌面 / Web / 本机服务，以及主要技术栈。
5. 仓库链接；私有项目注明需要权限。

首页先给出四个项目的入口，再展开各自说明。后续若加个人介绍或其它仓库，放在这四个项目之后。

## 当前进度

- [x] 仓库与 README
- [ ] 展示页实现
- [ ] 本地预览与发布
