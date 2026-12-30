import heroStudioImg from '../assets/images/hero_ohmy_studio_1798617929737.jpg';
import coworkPlateImg from '../assets/images/project_cowork_plate_1798617930961.jpg';
import llmProxyPlateImg from '../assets/images/project_llm_proxy_plate_1798617930718.jpg';

// Real screenshots pulled directly from the user's public GitHub repositories
import cursorWelcomeImg from '../assets/real/cursor_welcome.png';
import cursorDiffImg from '../assets/real/cursor_diff.png';
import cursorTerminalImg from '../assets/real/cursor_terminal.png';
import cursorLogsImg from '../assets/real/cursor_logs.png';
import decodeDesignerImg from '../assets/real/decode_designer.png';
import decodeExportImg from '../assets/real/decode_export.png';
import decodePreviewImg from '../assets/real/decode_preview.png';
import decodeApidocImg from '../assets/real/decode_apidoc.png';
import cursorDemoVideo from '../assets/real/cursor_demo.webm';

export type RepoVisibility = 'public' | 'private';

export interface GalleryShot {
  src: string;
  alt: string;
  title: string;
  caption: string;
  insight: string;
  tone: 'light' | 'dark';
}

export interface TradeOffItem {
  topic: string;
  choice: string;
  reason: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  visibility: RepoVisibility;
  visibilityLabel: string;
  category: string;
  versionNote?: string;
  repoUrl: string;
  accessNote: string;
  summary: string;
  problemAndAudience: {
    problem: string;
    audience: string;
  };
  capabilities: string[];
  techForm: string;
  stackHighlights: string[];
  dataBoundary: string;
  image: string;
  imageAlt: string;
  plateTone: 'light' | 'dark';
  ecosystemRole: string;
  ecosystemNote: string;
  tradeOffs: TradeOffItem[];
  demoVideo?: string;
  galleryShots?: GalleryShot[];
  sourceBadge: string;
}

export interface MethodologyItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  practice: string;
  relatedProjectIds: string[];
}

export interface ProgressItem {
  label: string;
  detail: string;
  done: boolean;
}

export const HERO_IMAGE = {
  src: heroStudioImg,
  alt: '简约混凝土工作台上的深色笔记本电脑、网格草稿纸与钢笔',
};

export const HOME_REPO_URL = 'https://github.com/371684029/oh-my-home';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'oh-my-co-work',
    index: '01',
    name: 'oh-my-co-work',
    tagline: '把人、Agent、脚本和 TUI 放进同一条 Workflow',
    visibility: 'private',
    visibilityLabel: '私有仓库',
    category: '人机协同工作台',
    repoUrl: 'https://github.com/371684029/oh-my-co-work',
    accessNote:
      '私有仓库，链接对未授权访问者不可用，需获得仓库权限后查看源码与发布包说明。',
    summary:
      '一个工作流就是一个群聊：脚本、CLI、TUI 或 Agent 是群成员，关键步骤始终留给人来确认、拒绝或修改参数。',
    problemAndAudience: {
      problem:
        '将原本割裂的命令行脚本、交互式 TUI 工具与 AI Agent 串入同一套可视化协作流，并保留关键节点的人工把关能力。',
      audience:
        '需要在本机编排多步骤自动化任务、同时希望保留人工干预与完整台账记录的研发与效率工程用户。',
    },
    capabilities: [
      '本地优先存储：SQLite 数据库、Markdown 台账、附件与运行日志均留在本机。',
      '内嵌真实终端：交互式 CLI 走 PTY 与 xterm，执行过程无需跳出工作台。',
      '熔炉对话层：点击桌宠即可进入本机 grok 对话，计划制定、内容炼化与建群均在这一层完成。',
      '文档中心：群报告、会话索引与节点台账支持检索、编辑与导出。',
    ],
    techForm: 'Windows 桌面版优先，Web 版同步维护',
    stackHighlights: ['SQLite', 'Markdown', 'PTY', 'xterm', 'grok'],
    dataBoundary: '全本机留存（数据库、台账、附件与日志）',
    image: coworkPlateImg,
    imageAlt: '等距视角的工作流节点与中央终端模块架构示意',
    plateTone: 'light',
    ecosystemRole: '协作编排层',
    ecosystemNote:
      '处于本机研发闭环的顶层，将脚本、终端与代理组织为群聊工作流，关键步骤交由人确认并沉淀台账。',
    sourceBadge: '基于实拍截图结构脱敏还原（已隐藏内网域名与本机路径）',
    tradeOffs: [
      {
        topic: '交互载体',
        choice: '用“群聊 + 时间线”承载工作流，而非纯 DAG 节点连线画布',
        reason:
          '研发日常排障更像群内协同对话与逐步回放；遇到挂起节点时，直接阅读上下文并在台账里“从这里继续”心智负担更低。',
      },
      {
        topic: '终端集成',
        choice: '内嵌真实 PTY + xterm，而非只抓 stdout 静态日志',
        reason:
          '真实构建/发布脚本常含交互提示（如 [Y/n] 确认），不跳出工作台就能完成响应与回看。',
      },
      {
        topic: '数据边界',
        choice: 'SQLite 与 Markdown 台账全留本机',
        reason:
          '自动化流常涉及仓库路径、环境配置与内部通知，本地优先既快又安全，且 Markdown 天然便于检索与迁移。',
      },
    ],
  },
  {
    id: 'oh-my-cursor',
    index: '02',
    name: 'oh-my-cursor',
    tagline: '本机自托管的中文编码 Agent 壳',
    visibility: 'public',
    visibilityLabel: '公开仓库',
    category: '编码 Agent 控制面',
    versionNote: '实拍截图取自公开仓库 main 分支（v1.2）',
    repoUrl: 'https://github.com/371684029/oh-my-cursor',
    accessNote: '公开仓库，可直接访问查看源码与使用说明。',
    summary:
      '本机桌面端自托管的 AI 编码 Agent 轻量控制面。浏览器里是深色中文对话页，没有在线代码编辑器，网关默认只听回环地址 127.0.0.1:38787。',
    problemAndAudience: {
      problem:
        '为多种本机编码 Agent 提供统一的中文轻量化对话与回看界面，集中检视计划、差异、终端与日志而不暴露公网。',
      audience:
        '习惯在单仓库内使用 Cursor、grok build、OpenCode、Claude、Codex 等本机编码代理进行本地研发闭环的开发者。',
    },
    capabilities: [
      '六种工作模式 + ACP 多代理：内置智能体、计划、提问、审查、目标、调试六模式（Shift + Tab 切换），底层通过 Agent Client Protocol 接入 grok build、Cursor 等本机代理。',
      '独立外置回看路由：/diff、/plans、/terminal、/logs、/grok-config、/quotas、/settings 各自独立成页，会话 id 直连，不用抽屉堆砌在对话主区。',
      '多密钥轮换与脱敏：keys.json（权限 0600）支持多条密钥自动故障切换，页面、接口与日志仅展示末四位；同时支持配置第三方推理并自动同步 ~/.grok/config.toml。',
      '严格本地闭环：网关默认只听回环地址 127.0.0.1:38787，不信任请求自带 X-Forwarded-*，支持 @ 文件引用与粘贴图片（单文件 ≤ 5MB，最多 8 个）。',
    ],
    techForm: 'TypeScript · 本机桌面端自托管服务 + 浏览器深色控制面',
    stackHighlights: ['TypeScript', 'Agent Client Protocol', '127.0.0.1:38787'],
    dataBoundary: '仅监听本机回环地址，keys.json (0600) 末四位脱敏',
    image: cursorWelcomeImg,
    imageAlt: 'oh-my-cursor 深色主界面与四张起步任务卡片实拍截图',
    plateTone: 'dark',
    ecosystemRole: '单仓执行控制面',
    ecosystemNote:
      '承接多模型入口，通过 Agent Client Protocol 调度本机各类编码代理，专注单仓库对话、Diff、计划、终端与日志回看。',
    sourceBadge: '公开仓库实拍视频与截图（来自 github.com/371684029/oh-my-cursor）',
    demoVideo: cursorDemoVideo,
    galleryShots: [
      {
        src: cursorWelcomeImg,
        alt: 'oh-my-cursor 欢迎与四张起步卡片截图',
        title: '深色对话主页与起步卡片',
        caption: '左侧常驻会话与 Ctrl/Cmd + K 命令面板，中央提供四张直达场景卡片。',
        insight: '不重做浏览器 IDE，只把中文对话与任务起步做到足够轻快。',
        tone: 'dark',
      },
      {
        src: cursorDiffImg,
        alt: 'oh-my-cursor Diff 逐行改动对比截图',
        title: '逐行 Diff 回看 (/diff)',
        caption: '按 ACP 返回内容或编辑工具参数逐行标红绿，独立路由审查本轮改动。',
        insight: '把改动评审拆成独立页面，避免关键 Diff 被长对话淹没。',
        tone: 'dark',
      },
      {
        src: cursorTerminalImg,
        alt: 'oh-my-cursor 多终端并行截图',
        title: '同仓库多终端 (/terminal)',
        caption: '支持同时开启多个独立终端，互不阻塞并各自保留完整输出。',
        insight: '一个任务跑构建时，另一个终端依然随时可敲命令排查。',
        tone: 'dark',
      },
      {
        src: cursorLogsImg,
        alt: 'oh-my-cursor 运行日志与会话 id 截图',
        title: '运行日志与导出 (/logs)',
        caption: '完整会话 id 索引每次运行记录，支持复制对话或导出 JSON 复盘。',
        insight: '所有 Agent 行为都必须留痕可导出，方便复盘与回溯。',
        tone: 'dark',
      },
    ],
    tradeOffs: [
      {
        topic: '编辑器边界',
        choice: '明确不内置在线代码编辑器',
        reason:
          '开发者已有顺手的本地 IDE；控制面专注把对话、计划、Diff、终端与日志五个外置路由做好就足够轻快。',
      },
      {
        topic: '接入协议',
        choice: '统一走 Agent Client Protocol（ACP）',
        reason:
          '同一套 UI 可在 grok build、Cursor、OpenCode、Claude、Codex 之间切换，避免被单一厂商体验绑死。',
      },
      {
        topic: '网络安全',
        choice: '默认仅听 127.0.0.1:38787，密钥 0600 末四位脱敏',
        reason:
          '不做远程暴露且不盲信 X-Forwarded-*，同时支持多条 API Key 在鉴权/额度失败时无感切换。',
      },
    ],
  },
  {
    id: 'oh-my-decode-vue',
    index: '03',
    name: 'oh-my-decode-vue',
    tagline: '拖拽搭页面，导出可运行的 Vue / HTML',
    visibility: 'public',
    visibilityLabel: '公开仓库',
    category: '低代码可视化与出码',
    versionNote: '实拍截图取自公开仓库 main 分支（v2.16.0）',
    repoUrl: 'https://github.com/371684029/oh-my-decode-vue',
    accessNote: '公开仓库，可直接访问查看当前对外版本说明与源码。',
    summary:
      '低代码前端可视化平台（v2.16.0）。核心命题：把可视化搭出来的页面，变成结构清晰、可运行、且可再次被平台消化的前端代码。',
    problemAndAudience: {
      problem:
        '降低常规中后台表格、表单界面的重复手工编码成本，通过自描述物料与契约化版本管理建立可复用的前端出码闭环。',
      audience:
        '需要快速构建、沉淀并导出可独立维护 Vue 3 / Web Component / HTML 代码的前端开发与内部工具团队。',
    },
    capabilities: [
      '12 列栅格画布与真组件搭建：支持高端表格（ProTable）、高端表单（ProForm）、嵌套弹性容器与 Element Plus 组件拖拽缩放，选中不挡画布并支持撤销/重做。',
      '多目标出码 + 语料库：同一份 JSON Schema 导出 Vue 3 单文件组件、Web Component 与独立 CDN HTML，并生成包含 Vue/HTML 双记录的 corpus.jsonl。',
      '自我循环与黑盒物料版本治理：导出物内嵌 @lowcode-material 自描述元数据可重新导入；黑盒物料带 inputs/outputs 契约与不可变版本（锁定、升级、回滚、差异对比、fork）。',
      '接口绑定与安全防线：支持 apiBinding 浏览器 fetch 取数，无接口时自动生成 /api/mock/ 与接口文档；表达式走受限解释器（绝不 eval），结合 DOMPurify 与 Zod 校验。',
    ],
    techForm: 'TypeScript · Vue 3 可视化设计器 + 多目标前端出码引擎',
    stackHighlights: ['JSON Schema', 'Vue 3 SFC', 'Web Component', 'HTML', 'Zod'],
    dataBoundary: '只做前端可视化与出码，不生成后端业务代码',
    image: decodeDesignerImg,
    imageAlt: 'oh-my-decode-vue v2.16.0 12列栅格设计器实拍截图',
    plateTone: 'light',
    ecosystemRole: '前端出码与物料线',
    ecosystemNote:
      '独立于 Agent 运行时之外，以 JSON Schema 为单一事实源，沉淀可自描述、带契约与版本控制的低代码物料与多格式出码。',
    sourceBadge: '公开仓库实拍截图（来自 github.com/371684029/oh-my-decode-vue）',
    galleryShots: [
      {
        src: decodeDesignerImg,
        alt: 'oh-my-decode-vue v2.16.0 12列网格设计器界面',
        title: '12 列栅格画布 (v2.16.0)',
        caption: '可视网格上直接拖入 ProTable 与 ProForm，选中节点可用 W± / H± 调整跨格尺寸。',
        insight: '画布与属性都收敛到唯一 JSON Schema，杜绝两套状态漂移。',
        tone: 'light',
      },
      {
        src: decodeExportImg,
        alt: 'oh-my-decode-vue 导出 Vue 单文件组件代码',
        title: '多目标出码 (Vue / WC / HTML)',
        caption: '同一份 JSON Schema 派生 Vue 3 SFC、Web Component 与独立 HTML，支持重新导入。',
        insight: '导出物自带 @lowcode-material 描述，脱离平台也能运行且能再导回。',
        tone: 'light',
      },
      {
        src: decodePreviewImg,
        alt: 'oh-my-decode-vue 纯预览模式截图',
        title: '纯预览模式',
        caption: '一键隐藏物料栏、网格线与搭建控件，所见即所得校验真实渲染效果。',
        insight: '把编辑态与渲染态彻底分离，所见即最终导出结果。',
        tone: 'light',
      },
      {
        src: decodeApidocImg,
        alt: 'oh-my-decode-vue Mock 与前端接口文档截图',
        title: 'Mock 与接口文档 (/api/mock/)',
        caption: '未绑定真实 apiBinding 时自动生成模拟地址、请求参数与响应示例。',
        insight: '只做前端可视化与出码，绝不越界去生成黑盒后端业务逻辑。',
        tone: 'light',
      },
    ],
    tradeOffs: [
      {
        topic: '单一事实源',
        choice: 'JSON Schema 是连接画布、属性、事件与出码的唯一桥梁',
        reason:
          '避免画布态与导出态两套逻辑漂移；同一份 Schema 能稳定派生 Vue SFC、Web Component、独立 HTML 与 corpus.jsonl。',
      },
      {
        topic: '安全与容错',
        choice: '受限表达式白名单 + DOMPurify + Zod 校验，绝不使用 eval',
        reason:
          '导入导出与动态配置必须默认安全，悬空引用安全跳过、原子写落盘防止页面崩溃或损坏配置。',
      },
      {
        topic: '物料演进',
        choice: '黑盒物料带 inputs / outputs 契约与不可变版本',
        reason:
          '支持锁定、升级、回滚、差异对比与 fork，把工程化版本治理引入低代码体系，同时严守不写后端业务代码的红线。',
      },
    ],
  },
  {
    id: 'oh-my-llm',
    index: '04',
    name: 'oh-my-llm',
    tagline: '多后端 LLM 代理，统一 OpenAI 兼容接口',
    visibility: 'private',
    visibilityLabel: '私有仓库',
    category: '本机 LLM HTTP 代理',
    repoUrl: 'https://github.com/371684029/oh-my-llm',
    accessNote:
      '私有仓库，链接对未授权访问者不可用，需获得仓库权限后查看源码与版本说明。',
    summary:
      'OpenAI 兼容的本机 HTTP 代理服务，让本地 Cursor CLI、Cursor Cloud Agents、OpenAI 与 OpenCode 共用同一套 /v1/chat/completions 接口。',
    problemAndAudience: {
      problem:
        '屏蔽不同本地 CLI 与云端模型后端的调用差异，让上层客户端以统一协议无感知地切换后端并控制本机并发。',
      audience:
        '同时使用多种本机与云端 LLM 后端、需要统一接口网关与基础排队保护的个人开发者。',
    },
    capabilities: [
      '按模型前缀路由：自动依据模型前缀选择目标后端，调用客户端无需感知底层差异。',
      '完整基础接口：支持流式与非流式聊天，提供模型列表、健康检查与请求日志页。',
      '回环监听与排队保护：默认只监听本机回环地址；并发满时自动排队，超时再返回繁忙状态。',
      '零额外运行时依赖：基于 Node.js 原生能力构建，运行时不依赖额外 npm 包。',
    ],
    techForm: '本机 Node.js HTTP 代理服务（零额外运行时依赖）',
    stackHighlights: ['Node.js', '/v1/chat/completions', 'SSE 流式响应'],
    dataBoundary: '默认仅监听本机回环地址，内置并发排队',
    image: llmProxyPlateImg,
    imageAlt: '四条金属导管汇入石墨圆柱分流器并合并为单束光路的工业设计渲染',
    plateTone: 'dark',
    ecosystemRole: '统一模型接入层',
    ecosystemNote:
      '位于本机 AI 研发闭环底层，对外暴露标准 OpenAI 兼容端点，屏蔽多个本机 CLI 与云端后端的差异。',
    sourceBadge: '私有仓库 · 基于 README 架构说明构建的可视化案例',
    tradeOffs: [
      {
        topic: '运行时依赖',
        choice: '零额外 npm 包，纯 Node.js 原生实现',
        reason:
          '本机常驻代理追求极低启动开销与长期零供应链维护成本，原生 http/stream 已足够胜任转发与 SSE。',
      },
      {
        topic: '后端解耦',
        choice: '统一暴露 /v1/chat/completions，按模型前缀自动路由',
        reason:
          '上层所有工具只需要配置一个本地地址，切换 Cursor CLI、Cloud Agents、OpenAI 或 OpenCode 零改动。',
      },
      {
        topic: '过载策略',
        choice: '并发满时先排队，超时再返回繁忙',
        reason:
          '相比直接抛错或无限堆积压垮本机 CLI，有界排队兼顾成功率与本机资源稳定性。',
      },
    ],
  },
];

export const METHODOLOGY_ITEMS: MethodologyItem[] = [
  {
    id: 'local-first',
    index: '01',
    title: '本地优先与边界克制',
    summary:
      '凡是能在本机回环与本地目录解决的问题，不急着抬上公网或塞进重型后端。',
    practice:
      '数据留本机 SQLite / Markdown、网关默认只听回环地址（127.0.0.1:38787）、不内置不必要的 Web IDE 或后端代码生成，用克制换取安全与长期可维护性。',
    relatedProjectIds: ['oh-my-co-work', 'oh-my-cursor', 'oh-my-llm'],
  },
  {
    id: 'human-in-the-loop',
    index: '02',
    title: '把人留在关键回路里',
    summary:
      '自动化的意义不是剥夺人的控制权，而是替人做完重复步骤并在决策点停下来。',
    practice:
      '无论是在工作台内嵌 PTY 等待 [Y/n] 确认、挂起 pending 节点等待审批，还是先产出计划再逐行看 Diff，始终确保关键变更可理解、可否决、可续跑。',
    relatedProjectIds: ['oh-my-co-work', 'oh-my-cursor'],
  },
  {
    id: 'protocol-over-vendor',
    index: '03',
    title: '协议统一而非绑死厂商',
    summary:
      '底层模型与编码代理迭代极快，把稳定界面建立在开放协议之上才能长久复用。',
    practice:
      '分别用 OpenAI 兼容接口（/v1/chat/completions）与 Agent Client Protocol（ACP）解耦客户端与具体后端，切换供应商时业务层无感知。',
    relatedProjectIds: ['oh-my-llm', 'oh-my-cursor'],
  },
  {
    id: 'self-describing',
    index: '04',
    title: '自描述产物与可追溯台账',
    summary:
      '好工具的产出物不该是一次性黑盒，而要能被自己和未来的自己读懂、对比与回滚。',
    practice:
      '低代码导出物内嵌 @lowcode-material 自描述元数据并带契约版本对比；工作流每一步自动沉淀 Markdown 台账并支持“从这里继续”。',
    relatedProjectIds: ['oh-my-decode-vue', 'oh-my-co-work'],
  },
];

export const PROGRESS_ITEMS: ProgressItem[] = [
  {
    label: '仓库与 README',
    detail: '完成四个核心项目的定位梳理、能力清单与隐私边界说明。',
    done: true,
  },
  {
    label: '公开仓库实拍图与案例直出',
    detail:
      '已直接拉取并内置 oh-my-cursor 与 oh-my-decode-vue 的真实仓库截图与核心说明，所有案例平铺直出无需点击切换。',
    done: true,
  },
  {
    label: '私有仓库细节补全与发布',
    detail:
      '如需为 oh-my-co-work、oh-my-llm 进一步补充脱敏截图或源码细节，粘贴对应 README 与图片后即可更新，并直接通过 GitHub Pages 部署。',
    done: false,
  },
];
