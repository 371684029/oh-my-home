// Verified real media pulled directly from the two public GitHub repositories
import cursorDemoVideo from '../assets/real/cursor_demo.webm';
import cursorWelcomeImg from '../assets/real/cursor_welcome.png';
import cursorSidebarImg from '../assets/real/cursor_sidebar.png';
import cursorComposerImg from '../assets/real/cursor_composer.png';
import cursorDiffImg from '../assets/real/cursor_diff.png';
import cursorTerminalImg from '../assets/real/cursor_terminal.png';
import cursorLogsImg from '../assets/real/cursor_logs.png';

import decodeDesignerImg from '../assets/real/decode_designer.png';
import decodeFormConfigImg from '../assets/real/decode_form_config.png';
import decodePreviewImg from '../assets/real/decode_preview.png';
import decodeExportImg from '../assets/real/decode_export.png';
import decodeCorpusImg from '../assets/real/decode_corpus.png';
import decodeApidocImg from '../assets/real/decode_apidoc.png';

export type DossierTabId = 'overview' | 'architecture' | 'boundaries' | 'evolution';

export interface StoryFrame {
  id: string;
  src: string;
  alt: string;
  step: string;
  title: string;
  insight: string;
  caption: string;
  sourcePath: string;
  tone: 'light' | 'dark';
}

export interface MetricItem {
  value: string;
  label: string;
  note: string;
}

export interface MatrixRow {
  key: string;
  value: string;
  detail: string;
}

export interface BoundaryGroup {
  title: string;
  tone: 'do' | 'dont' | 'security';
  items: { code: string; label: string; detail: string }[];
}

export interface MilestoneItem {
  version: string;
  title: string;
  summary: string;
}

export interface AuditItem {
  label: string;
  before: string;
  after: string;
  version: string;
}

export interface PublicProject {
  id: 'oh-my-cursor' | 'oh-my-decode-vue';
  index: string;
  name: string;
  versionBadge: string;
  versionFootnote: string;
  category: string;
  tagline: string;
  headlineClaim: string;
  summary: string;
  repoUrl: string;
  repoShort: string;
  tone: 'light' | 'dark';
  demoVideo?: {
    src: string;
    poster: string;
    sourcePath: string;
    label: string;
  };
  storyFrames: StoryFrame[];
  heroMetrics: MetricItem[];
  problemAndAudience: {
    problem: string;
    audience: string;
  };
  coreCapabilities: { title: string; detail: string }[];
  architecture: {
    diagramTitle: string;
    diagramAscii: string;
    matrixTitle: string;
    matrixColumns: [string, string, string];
    matrixRows: MatrixRow[];
  };
  boundaries: BoundaryGroup[];
  evolution: {
    milestones: MilestoneItem[];
    audits?: {
      heading: string;
      subheading: string;
      items: AuditItem[];
    };
    quickStart: {
      title: string;
      hint: string;
      language: string;
      code: string;
    };
  };
  comparison: {
    runtimeForm: string;
    protocolCore: string;
    dataBoundary: string;
    governanceNote: string;
  };
}

export interface SplitMergeNode {
  id: 'oh-my-llm' | 'oh-my-cursor' | 'oh-my-co-work' | 'oh-my-decode-vue';
  name: string;
  role: string;
  track: 'agent-chain' | 'frontend-line';
  status: 'public' | 'deferred';
  oneLiner: string;
  owns: string;
  refuses: string;
  seamLabel: string;
  positionNote: string;
}

export interface SplitMergeEdge {
  id: string;
  from: string;
  to: string;
  kind: 'merge' | 'cross-artifact';
  protocol: string;
  explanation: string;
}

export interface SplitMergePrinciple {
  id: string;
  index: string;
  mode: 'merge' | 'split' | 'both';
  modeLabel: string;
  title: string;
  thesis: string;
  evidence: string;
  targetProjectId: 'oh-my-cursor' | 'oh-my-decode-vue';
  targetTab: DossierTabId;
}

export type EvidenceTarget =
  | {
      kind: 'frame';
      projectId: PublicProject['id'];
      frameIndex: number;
      label: string;
    }
  | {
      kind: 'dossier';
      projectId: PublicProject['id'];
      tab: DossierTabId;
      label: string;
    };

export interface ContrastChoice {
  id: string;
  common: string;
  chosen: string;
  proofFact: string;
  target: EvidenceTarget;
}

export interface EngineeringBet {
  id: string;
  index: string;
  refusal: string;
  why: string;
  fact: string;
  target: EvidenceTarget;
}

export const HOME_REPO_URL = 'https://github.com/371684029/oh-my-home';

export const PUBLIC_PROJECTS: PublicProject[] = [
  {
    id: 'oh-my-cursor',
    index: '01',
    name: 'oh-my-cursor',
    versionBadge: 'v3.0.0 协作指南',
    versionFootnote: 'package.json 2.0.0 · 3.0.0 指南已合入 main 分支',
    category: '本机编码 Agent 同屏协作壳',
    tagline: '把本机 CLI 编码代理封装成轻快的中文深色控制面',
    headlineClaim:
      '不重做浏览器 IDE，只把「对话派活 → 计划审阅 → 逐行 Diff → 多终端验证 → 只读快照分享」做到足够克制与顺手。',
    summary:
      '本机桌面端自托管的 AI 编码 Agent 轻量控制面。底层走 Agent Client Protocol（ACP）统一连接 Cursor、grok build、OpenCode、Claude、Codex 与 DSH，默认仅监听回环地址 127.0.0.1:38787。',
    repoUrl: 'https://github.com/371684029/oh-my-cursor',
    repoShort: 'github.com/371684029/oh-my-cursor',
    tone: 'dark',
    demoVideo: {
      src: cursorDemoVideo,
      poster: cursorWelcomeImg,
      sourcePath: 'docs/color-refresh-desktop.webm',
      label: '实拍 1280×800 循环演示：多轮对话、工具时间线、Diff 回显与模式切换',
    },
    storyFrames: [
      {
        id: 'cursor-welcome',
        src: cursorWelcomeImg,
        alt: 'oh-my-cursor 欢迎与四张起步卡片截图',
        step: '01',
        title: '空态迎宾与起步卡片',
        insight: '点卡片即切模式并填入草稿，把零散提问收敛为高频任务模板。',
        caption: '左侧常驻会话列表与 ⌘K 面板，中央四张卡片直达常用编码场景。',
        sourcePath: 'docs/screenshot_1_2_welcome.png',
        tone: 'dark',
      },
      {
        id: 'cursor-sidebar',
        src: cursorSidebarImg,
        alt: 'oh-my-cursor 侧栏与多会话协作界面截图',
        step: '02',
        title: '可折叠侧栏与会话隔离',
        insight: '对话主区保持克制，任意会话可右键带 ?pin=1 在新标签独立打开。',
        caption: '⌘B 折叠侧栏，新标签页自动固定当前会话，不被上游聚焦切换打断。',
        sourcePath: 'docs/screenshot_0_10_chat_sidebar.png',
        tone: 'dark',
      },
      {
        id: 'cursor-composer',
        src: cursorComposerImg,
        alt: 'oh-my-cursor 收敛式输入舱与用量行截图',
        step: '03',
        title: '六模式输入舱与用量反馈',
        insight: '输入舱同时显示 Token 用量、窗口占比与模型标识，成本和边界随时可见。',
        caption: 'Shift+Tab 循环切换六模式，支持 @ 引用仓库文件与粘贴图片（≤5MB / 最多 8 个）。',
        sourcePath: 'docs/screenshot_0_10_composer_usage.png',
        tone: 'dark',
      },
      {
        id: 'cursor-diff',
        src: cursorDiffImg,
        alt: 'oh-my-cursor Diff 逐行改动对比截图',
        step: '04',
        title: '独立 Diff 审阅工作台 (/diff)',
        insight: '把改动评审拆出对话流，避免关键变更被长聊天淹没。',
        caption: '支持 ACP 原生 diff 与编辑工具参数双路解析，按会话 id 直达本轮红绿逐行改动。',
        sourcePath: 'docs/screenshot_1_2_diff.png',
        tone: 'dark',
      },
      {
        id: 'cursor-terminal',
        src: cursorTerminalImg,
        alt: 'oh-my-cursor 同仓库多终端截图',
        step: '05',
        title: '持久多终端 (/terminal)',
        insight: '基于 xterm.js 与持久 PTY，一个终端跑构建，另一个终端随时排障。',
        caption: '子进程仅继承白名单环境变量，支持窗口尺寸同步与按进程组彻底回收。',
        sourcePath: 'docs/screenshot_1_2_terminal.png',
        tone: 'dark',
      },
      {
        id: 'cursor-logs',
        src: cursorLogsImg,
        alt: 'oh-my-cursor 运行日志与会话 id 导出截图',
        step: '06',
        title: '留痕日志与脱敏导出 (/logs)',
        insight: '所有 Agent 行为都留原始流、可复制、可导出 JSON，方便复盘与定责。',
        caption: '完整 sessionId 索引每次运行；3.0.0 起支持生成只读脱敏分享快照 /s/:token。',
        sourcePath: 'docs/screenshot_1_2_logs.png',
        tone: 'dark',
      },
    ],
    heroMetrics: [
      { value: '6', label: '内置编码模式', note: 'Shift+Tab 循环切换' },
      { value: '6', label: 'ACP 代理内核', note: '同一 UI 无缝切换' },
      { value: '41', label: 'docs 文档与素材', note: '0.1.0 至 3.0.0 规划全存' },
      { value: '127.0.0.1', label: '默认监听边界', note: '回环端口 :38787' },
    ],
    problemAndAudience: {
      problem:
        '各家 CLI 编码代理交互割裂、对话流淹没 Diff 与计划，且缺乏统一的人工干预与可复盘留痕界面。',
      audience:
        '习惯在本地单仓库使用 Cursor、grok build、OpenCode、Claude 或 Codex 等代理做研发闭环的开发者。',
    },
    coreCapabilities: [
      {
        title: '同屏协作与人工优先（v3.0.0）',
        detail:
          '开放 /api/v1 控制接口与 /ws/shell 实时同步；支持逐字输入、输入法选词防打断，人工编辑 2 秒内上游不传 force: true 返回 409 human_active。',
      },
      {
        title: 'ACP 统一内核注册表',
        detail:
          '不再为每家厂商写死 stream-json 解析分支，统一作为 Client 通过 stdio 连接 Cursor、grok build、OpenCode、Claude、Codex、DSH。',
      },
      {
        title: '外置路由替代抽屉堆砌',
        detail:
          '日志、Diff、计划、终端、额度、grok 配置、设置、文档全部拆成独立路由并带完整 id，主对话窗口永远只做对话。',
      },
      {
        title: '脱敏快照与签名回调',
        detail:
          '任务完成后自动脱敏密钥生成只读快照 /s/:token（默认保留 200 条、可一键全部撤销），支持白名单回调与 HMAC-SHA256 签名头。',
      },
    ],
    architecture: {
      diagramTitle: '本机单进程闭环与同屏协作拓扑（3.0.0）',
      diagramAscii: `  上游系统 / 自动化脚本              浏览器控制面 (React 深色壳)
   │ POST /api/v1/sessions            │ / · /diff · /plans · /terminal
   │ composer/type · send · approve   │ /logs · /quotas · /docs · /s/:token
   └──────────────┬───────────────────┴───────────────────┬───────────────┘
                  ▼                                       ▼
   ┌─────────────────────────────────────────────────────────────────────┐
   │  本机网关  127.0.0.1:38787  (Host/Origin 校验 · 拒绝伪造 X-Forwarded) │
   │  • 人工优先锁 (2s → 409 human_active)  • 同目录临时文件原子写盘        │
   │  • /ws/shell 实时广播 · redact 脱敏    • execFile 参数数组防注入      │
   └──────────────────────────────┬──────────────────────────────────────┘
                                  ▼  stdio (Agent Client Protocol)
       ┌────────────┬─────────────┼────────────┬────────────┬──────────┐
       │   Cursor   │  grok build │  OpenCode  │   Claude   │Codex/DSH │
       └────────────┴─────────────┴────────────┴────────────┴──────────┘
   本机留存 ~/.oh-my-cursor : config.json · sessions/ · logs/ · plans/(0600) · keys.json(0600)`,
      matrixTitle: '六种工作模式 & 独立路由职责对照',
      matrixColumns: ['入口 / 模式', '核心职责', '边界与约束'],
      matrixRows: [
        {
          key: '智能体 / 目标 / 调试',
          value: '改代码 · 达标即停 · 先复现再加最小日志',
          detail: 'Shift + Tab 快速切换，执行期可按 Esc 人工取消',
        },
        {
          key: '计划 / 提问 / 审查',
          value: '只读或先出计划不改文件',
          detail: '审查留空自动审阅当前仓库未提交改动；计划直达 /plans/:id',
        },
        {
          key: '/diff & /diff/:sessionId',
          value: '仓库 git diff 与本轮会话改动双视图',
          detail: '按 ACP type:"diff" 与工具参数双路解析，不支持私有补丁盲解',
        },
        {
          key: '/terminal',
          value: '同仓库多开 xterm.js 持久 PTY 终端',
          detail: '仅继承白名单环境变量，支持无 PTY 时流式回退',
        },
        {
          key: '/runs/:runId & /s/:token',
          value: '单次结论归档与只读脱敏分享快照',
          detail: '快照超 2MB 自动截断提示；撤销后原链接立即 404',
        },
        {
          key: '/quotas & /grok-config',
          value: 'DSH Jet Hub 5 步签到与 config.toml 编辑',
          detail: '本页不收平台密码，仅读状态时间戳，不编造到期天数',
        },
      ],
    },
    boundaries: [
      {
        title: '明确专注（做什么）',
        tone: 'do',
        items: [
          {
            code: 'DO-1',
            label: '单仓库本地研发闭环',
            detail: '聚焦「对话派活 → 计划审阅 → 改动对比 → 终端验证」四步核心链路。',
          },
          {
            code: 'DO-2',
            label: '协议级多代理切换',
            detail: '以 ACP 注册表吸收厂商差异，不向 SessionRunner 写入私有分支。',
          },
          {
            code: 'DO-3',
            label: '人工主导的同屏协作',
            detail: '保留随时打断、接管草稿、右键固定标签页（?pin=1）的绝对控制权。',
          },
        ],
      },
      {
        title: '禁止区与冻结区（坚决不做）',
        tone: 'dont',
        items: [
          {
            code: '禁止',
            label: '远程访问与公网暴露',
            detail: '永久禁止公网登录页、多租户 SaaS 与远程账号体系，仅服务本机。',
          },
          {
            code: '禁止',
            label: '内置在线代码编辑器',
            detail: '不替代本地 IDE 逐行写代码，只做轻快控制面与改动审阅。',
          },
          {
            code: '冻结',
            label: '多仓库管理 / 日志分析 / 移动专项',
            detail: '保持单 workspaceRoot 与现有 /logs 导出能力，不做无止境范围膨胀。',
          },
        ],
      },
      {
        title: '本机安全与可靠性底线',
        tone: 'security',
        items: [
          {
            code: 'SEC-1',
            label: '严禁命令注入与路径穿越',
            detail: '系统命令走 execFile 参数数组，文件读写严格校验在工作区边界内。',
          },
          {
            code: 'SEC-2',
            label: '0600 密钥与全链路脱敏',
            detail: 'keys.json / provider.json 权限 0600，界面与日志仅显示末四位并经 redact 过滤。',
          },
          {
            code: 'SEC-3',
            label: '原子写盘与启动恢复',
            detail: '临时文件 + renameSync 落盘，启动自动清理残留 running 状态并回收孤儿进程组。',
          },
        ],
      },
    ],
    evolution: {
      milestones: [
        {
          version: '0.1.0 – 0.12.0',
          title: '探索原型与多页拆分',
          summary: '确立「外置路由不堆抽屉」原则，落地对话、计划、Diff、多终端、会话 id 日志与用量显示。',
        },
        {
          version: '1.0.0 – 1.2.0',
          title: '存储加固、PTY 与回环收紧',
          summary: '内存缓存 + 原子写盘、xterm.js 持久 PTY、可操作 Diff、默认仅听 127.0.0.1 且拒信伪造 X-Forwarded-*。',
        },
        {
          version: '2.0.0 – 2.6.0',
          title: '切换 ACP 稳定 v1 内核',
          summary: '淘汰分散的 stream-json 适配，统一接入 Cursor、grok build、OpenCode、Claude、Codex 与 DSH，默认端口迁至 38787。',
        },
        {
          version: '3.0.0',
          title: '同屏协作式 Agent 壳',
          summary: '开放 /api/v1 + /ws/shell、逐字输入与 409 human_active 人工保护、/s/:token 脱敏快照、?pin=1 标签隔离与签名回调。',
        },
      ],
      quickStart: {
        title: '上游接口快速调用示例（docs/3.0.0-guide.md）',
        hint: '默认仅听本机回环 127.0.0.1:38787，开启 OH_MY_CURSOR_API_TOKEN 后需携带 Bearer 头。',
        language: 'bash',
        code: `# 1. 探测健康与能力卡
curl -s http://127.0.0.1:38787/api/v1/health
curl -s http://127.0.0.1:38787/api/v1/agent-card

# 2. 创建会话并通知前台切换
curl -s -X POST http://127.0.0.1:38787/api/v1/sessions \\
  -H 'content-type: application/json' \\
  -d '{"title":"修复登录报错","focus":true}'

# 3. 逐字输入到共享输入舱（人工 2s 内编辑将返回 409 human_active）
curl -s -X POST http://127.0.0.1:38787/api/v1/sessions/<ID>/composer/type \\
  -H 'content-type: application/json' \\
  -d '{"text":"请排查登录超时问题","delayMs":30,"chunkSize":2}'

# 4. 幂等启动任务并订阅实时事件流
curl -s -X POST http://127.0.0.1:38787/api/v1/sessions/<ID>/composer/send \\
  -H 'content-type: application/json' \\
  -d '{"idempotencyKey":"req-001","externalRef":"ticket-42"}'
curl -N http://127.0.0.1:38787/api/v1/runs/<RUN_ID>/events`,
      },
    },
    comparison: {
      runtimeForm: 'TypeScript Monorepo · 本机自托管网关 + 浏览器深色控制面',
      protocolCore: 'Agent Client Protocol (ACP) · /api/v1 · /ws/shell',
      dataBoundary: '永久禁止公网暴露，仅监听 127.0.0.1:38787，keys.json(0600)',
      governanceNote: '禁止区 / 冻结区硬约定 + 41 份 docs 留痕',
    },
  },
  {
    id: 'oh-my-decode-vue',
    index: '02',
    name: 'oh-my-decode-vue',
    versionBadge: 'v2.16.0',
    versionFootnote: 'package.json 2.16.0 · 含 v2.11.0 源码通读审计档案',
    category: '低代码可视化与多目标出码',
    tagline: 'JSON Schema 驱动的可视化搭建与可往返前端出码引擎',
    headlineClaim:
      '把拖拽搭出来的页面，变成结构清晰、脱离平台可运行、且能重新导回平台继续演进的 Vue / Web Component / HTML。',
    summary:
      '面向中后台与内部工具的低代码前端平台。严守「单一事实源、只做前端、绝不 eval」红线，同时打通多目标出码、corpus.jsonl 语料生成、@lowcode-material 自描述往返与黑盒物料不可变版本治理。',
    repoUrl: 'https://github.com/371684029/oh-my-decode-vue',
    repoShort: 'github.com/371684029/oh-my-decode-vue',
    tone: 'light',
    storyFrames: [
      {
        id: 'decode-designer',
        src: decodeDesignerImg,
        alt: 'oh-my-decode-vue v2.16.0 12列网格设计器界面',
        step: '01',
        title: '12 列栅格画布与真组件',
        insight: '画布、属性与出码收敛到唯一 JSON Schema，杜绝两套状态漂移。',
        caption: '开启「始终网格」直接拖入 ProTable 与 ProForm，选中后可用 W± / H± 调整跨格尺寸。',
        sourcePath: 'docs/assets/designer.png',
        tone: 'light',
      },
      {
        id: 'decode-form-config',
        src: decodeFormConfigImg,
        alt: 'oh-my-decode-vue 属性栏配置表单项截图',
        step: '02',
        title: '属性与高级 Config 配置',
        insight: '改配置而不是反复改模板代码，字段、校验与显隐全部声明在 Schema 中。',
        caption: '右侧属性抽屉支持实时调整字段名、控件类型、必填开关、上下移与 JSON 源码检视。',
        sourcePath: 'docs/assets/form-config.png',
        tone: 'light',
      },
      {
        id: 'decode-preview',
        src: decodePreviewImg,
        alt: 'oh-my-decode-vue 纯预览模式截图',
        step: '03',
        title: '编辑态与纯预览彻底分离',
        insight: '一键剔除网格与搭建控件，所见即最终导出运行的真实页面。',
        caption: '预览态与导出态共享同一渲染语义，减少“设计器里好好的、导出就歪”的落差。',
        sourcePath: 'docs/assets/preview.png',
        tone: 'light',
      },
      {
        id: 'decode-export',
        src: decodeExportImg,
        alt: 'oh-my-decode-vue 导出 Vue 单文件组件代码截图',
        step: '04',
        title: '多目标出码 (Vue / WC / HTML)',
        insight: '导出物内嵌 @lowcode-material 自描述元数据，可脱离平台运行也能再导回。',
        caption: '同一份 JSON Schema 派生 Vue 3 SFC、Web Component 与独立 CDN HTML。',
        sourcePath: 'docs/assets/export-vue.png',
        tone: 'light',
      },
      {
        id: 'decode-corpus',
        src: decodeCorpusImg,
        alt: 'oh-my-decode-vue 导出语料库 JSONL 截图',
        step: '05',
        title: 'corpus.jsonl 语料闭环',
        insight: '同一页面自动生成 Vue 与 HTML 双记录，把低代码成果直接转化为 AI 可消费资产。',
        caption: '支持仅导当前画布或包含已保存页面，一键复制或下载标准 JSONL。',
        sourcePath: 'docs/assets/corpus.png',
        tone: 'light',
      },
      {
        id: 'decode-apidoc',
        src: decodeApidocImg,
        alt: 'oh-my-decode-vue Mock 与前端接口文档截图',
        step: '06',
        title: 'Mock 与接口文档 (/api/mock/)',
        insight: '前端先跑通数据契约，严守红线不越界生成黑盒后端业务逻辑。',
        caption: '未绑定真实 apiBinding 时，自动按当前表格生成模拟地址、入参与响应示例。',
        sourcePath: 'docs/assets/api-doc.png',
        tone: 'light',
      },
    ],
    heroMetrics: [
      { value: '13,205', label: '生产源码行数', note: 'v2.11.0 实测基线' },
      { value: '40', label: '测试文件 (.test.ts)', note: '6,336 行 · 约 1:2 覆盖' },
      { value: '0', label: 'eval / as any / 超400行', note: 'R04 & M03 红线零突破' },
      { value: '37', label: 'roadmap 规划文档', note: '0.0.1 至 4.0.0 全链路' },
    ],
    problemAndAudience: {
      problem:
        '常规中后台表格与表单重复手写成本高，而传统低代码工具往往产出不可读黑盒代码、缺乏版本治理与安全护栏。',
      audience:
        '希望快速搭建并导出可长期独立维护的 Vue 3 / Web Component / HTML 页面及语料的前端工程团队。',
    },
    coreCapabilities: [
      {
        title: '唯一 JSON Schema 与 CAE 三角解耦',
        detail:
          'Vue 3 + Pinia 管理全局状态中枢，Component（ProTable / ProForm / Element Plus）、API（apiBinding / JSON Path）与 Event 动作链清晰解耦。',
      },
      {
        title: '三目标出码 + JSONL 语料库',
        detail:
          '同一份 Schema 一键派生 Vue 3 SFC、Web Component、独立 CDN HTML 以及双记录 corpus.jsonl，支持跨平台使用与训练语料沉淀。',
      },
      {
        title: '自描述往返与黑盒物料版本治理',
        detail:
          '导出物内嵌 @lowcode-material 元数据可重新导入；黑盒物料具备 inputs / outputs 契约与不可变版本（草稿、发布、锁定、升级、回滚、差异对比、fork）。',
      },
      {
        title: '严苛安全与落盘容错基线',
        detail:
          '自研递归下降表达式解释器（绝不 eval）、DOMPurify + sandbox iframe、Zod（含嵌套深度上限 5）、串行写队列 + 原子重命名 + 409 乐观并发。',
      },
    ],
    architecture: {
      diagramTitle: 'JSON Schema 单一事实源与 CAE 三角解耦模型',
      diagramAscii: `                  ┌────────────────────────────────────────┐
                  │   页面全局状态中枢  (Pinia / State)     │
                  └───────────────────┬────────────────────┘
                     状态驱动渲染      │      动作链回写状态
                                      ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │  JSON Schema 单一事实源  (id · component · name · props · click)     │
  │                                                                     │
  │   【组件层 Component】 ◄── apiBinding ──► 【接口层 API / Mock】      │
  │    ProTable · ProForm · Element Plus        fetch / JSON Path / doc │
  │              │                                                      │
  │              └──► 【事件动作链 Event】 Trigger → Dispatcher          │
  └───────────────────────────────────┬─────────────────────────────────┘
                                      ▼  多目标纯函数出码引擎 (codegen/*)
      ┌──────────────┬────────────────┴──────────────┬─────────────────┐
      │  Vue 3 SFC   │  Web Component  │  独立 HTML   │  corpus.jsonl   │
      └──────────────┴────────────────┴──────────────┴─────────────────┘
   存储落盘：backend/storage/{pages,components,materials/<id>/versions/<v>.json}`,
      matrixTitle: '核心工程技术栈与模块分工（Monorepo）',
      matrixColumns: ['层级 / 工作区', '核心选型', '职责与工程纪律'],
      matrixRows: [
        {
          key: 'frontend/',
          value: 'Vue 3.5+ · Element Plus 2 · Pinia 4 · Vite 8',
          detail: 'vue3-grid-layout-next 栅格画布、自研受限表达式、DOMPurify 3',
        },
        {
          key: 'backend/',
          value: 'Node.js 20+/22+ · Express 4 · Zod 4',
          detail: '串行写队列、临时文件原子重命名、baseVersion→409 乐观并发',
        },
        {
          key: 'shared/',
          value: '@lowcode/shared (TypeScript 6)',
          detail: '前后端统一共享类型、jsonPatch 与 shortHash 单一实现源',
        },
        {
          key: '质量门 CI',
          value: 'Vitest 4 · ESLint 10 · Prettier 3 · E2E',
          detail: '双 Node 版本跑通 typecheck → lint → test → build → e2e',
        },
        {
          key: '黑盒物料目录',
          value: '<id>/{manifest, draft, versions/<v>}.json',
          detail: '不可变版本 + 引用扫描 + 批量升级 + 差异对比与 fork',
        },
      ],
    },
    boundaries: [
      {
        title: '核心绿线（C01–C07 已落地）',
        tone: 'do',
        items: [
          {
            code: 'C01–C03',
            label: '12 列画布 · 物料注册表 · 属性与状态',
            detail: '拖拽缩放、对齐吸附、撤销重做、显隐条件与页面 state 均沉淀在 Schema。',
          },
          {
            code: 'C04–C05',
            label: 'apiBinding · 动作链 · 多目标出码',
            detail: '设计器与导出代码共享同一 fetch 契约，支持 Vue/WC/HTML/JSONL 四产物。',
          },
          {
            code: 'C06–C07',
            label: '自我循环与黑盒不可变版本',
            detail: '@lowcode-material 支持导入导出闭环，黑盒物料可锁定、回滚、diff 与 fork。',
          },
        ],
      },
      {
        title: '架构红线（R01–R07 绝不越界）',
        tone: 'dont',
        items: [
          {
            code: 'R01',
            label: '不生成或托管后端业务逻辑',
            detail: '严守纯前端定位，不做 BFF、CRUD 脚手架或 Server Actions 业务代码。',
          },
          {
            code: 'R02 / R04',
            label: '禁任意 SFC 动态执行与 eval',
            detail: '不引入 vue3-sfc-loader，表达式与动作链永久禁用 eval / new Function。',
          },
          {
            code: 'R05 / R06',
            label: '禁并行真相与不可再导入格式',
            detail: '绝不允许出现脱离 Schema 的第二套配置模型或封闭私有导出格式。',
          },
          {
            code: 'R07',
            label: '不做多端视口断点引擎',
            detail: '专注桌面端工作台，画布支持 100% 或自定义宽度居中，拒绝范围失控。',
          },
        ],
      },
      {
        title: '安全与质量底线（S01–S05 & M03）',
        tone: 'security',
        items: [
          {
            code: 'S01 / S03',
            label: '受限解释器 + DOMPurify + sandbox iframe',
            detail: '禁用原型链敏感属性，自定义 HTML 经消毒并隔离于无 allow-same-origin 沙箱。',
          },
          {
            code: 'S02 / S04',
            label: 'SSRF 黑名单同源校验 + 原子落盘',
            detail: 'Zod 强制校验 MAX_SCHEMA_DEPTH = 5，写盘走串行队列与多代备份轮转。',
          },
          {
            code: 'M03 / M04',
            label: '单文件 ≤400 行与全绿质量门',
            detail: '生产代码零 as any、零 TODO/FIXME 残留，超 400 行先拆再合。',
          },
        ],
      },
    ],
    evolution: {
      milestones: [
        {
          version: '0.x – 1.x',
          title: '搭建 MVP、CAE 接通与多目标出码',
          summary: '确立 JSON Schema 桥梁与 12 列网格画布，打通 apiBinding 与 Vue / WC / HTML / 语料导出。',
        },
        {
          version: '2.0 – 2.1',
          title: '自我循环与黑盒版本治理',
          summary: '落地 @lowcode-material 自描述导入导出与不可变物料版本（发布 / 锁定 / 升级 / 回滚 / fork）。',
        },
        {
          version: '2.8 – 2.11',
          title: '债务清零与全仓通读审计',
          summary: '生产代码实现 0 as any、0 eval、0 超 400 行，归档《项目通读审计报告》并坦诚暴露 A01–A09 漂移。',
        },
        {
          version: '2.12 – 2.16',
          title: '审计闭环与持续打磨',
          summary: '逐项关闭 DOMPurify 真接入、嵌套深度上限、SSRF 同源矩阵与贴边大文件拆分，当前发布 v2.16.0。',
        },
      ],
      audits: {
        heading: '公开自审闭环（摘自 docs/implemented/PROJECT_AUDIT_2026-12.md）',
        subheading: '真正建立说服力的不是“从不出错”，而是敢把发现的规范-代码漂移公开登记并用测试闭环。',
        items: [
          {
            label: 'A01 · DOMPurify 漂移',
            before: '文档宣称已接入，源码实际仅用正则剥离',
            after: '真接入 DOMPurify.sanitize + sandbox 隔离',
            version: 'v2.12.0 ✅',
          },
          {
            label: 'A05 · Schema 深度校验',
            before: '页面校验缺失递归深度上限且含宽松类型',
            after: '统一 MAX_SCHEMA_DEPTH = 5 并收窄 Zod 类型',
            version: 'v2.13.0 ✅',
          },
          {
            label: 'A06 · SSRF 双实现',
            before: '设计器校验与导出源码字符串双份维护易漂移',
            after: '补齐参数化矩阵同源对照测试守护',
            version: 'v2.13.0 ✅',
          },
          {
            label: 'A09 · 贴边巨型文件',
            before: '3 个核心文件逼近 400 行（399 / 395 / 381）',
            after: '拆分下沉后降至 277 / 263 / 336 行',
            version: 'v2.13.0 ✅',
          },
        ],
      },
      quickStart: {
        title: '质量门与双端本地启动（package.json）',
        hint: 'Monorepo 三工作区（frontend / backend / shared），Node >= 20，CI 覆盖 Node 20 与 22。',
        language: 'bash',
        code: `# 1. 一键构建前端并启动单端口托管服务
npm run dev

# 2. 完整质量门（与 GitHub Actions CI 同款）
npm run typecheck
npm run lint
npm run test
npm run build
npm run test:e2e`,
      },
    },
    comparison: {
      runtimeForm: 'TypeScript Monorepo · Vue 3 设计器 + Express/Zod 持久化后端',
      protocolCore: '唯一 JSON Schema · CAE 三角解耦 · @lowcode-material',
      dataBoundary: '只做前端可视化与出码，绝不生成后端业务代码或 eval',
      governanceNote: 'R01–R07 红线 + 40 个单测 + 公开审计报告',
    },
  },
];

export const SPLIT_MERGE_NODES: SplitMergeNode[] = [
  {
    id: 'oh-my-llm',
    name: 'oh-my-llm',
    role: '统一模型接入层',
    track: 'agent-chain',
    status: 'deferred',
    oneLiner: '仅负责将多后端 LLM 收敛为同一套 /v1/chat/completions 入口。',
    owns: '模型前缀路由、并发排队保护、SSE 流式转发。',
    refuses: '不管 UI、不管会话上下文、不碰仓库文件。',
    seamLabel: '协议接缝：/v1/chat/completions',
    positionNote: '私有仓库，本版暂未拉取实拍与源码，仅标注体系中的解耦位置。',
  },
  {
    id: 'oh-my-cursor',
    name: 'oh-my-cursor',
    role: '单仓编码执行控制面',
    track: 'agent-chain',
    status: 'public',
    oneLiner: '承接开放协议，专注单仓库「对话 → 计划 → Diff → 终端 → 快照」。',
    owns: 'ACP 多代理调度、独立外置路由、409 human_active 人工优先锁。',
    refuses: '不做在线代码编辑器、不做公网暴露、不做多仓库与复杂工作流。',
    seamLabel: '对外接缝：ACP + /api/v1 + /s/:token',
    positionNote: '本版公开主展示项目之一（v3.0.0 协作指南，含实拍视频与 6 张截图）。',
  },
  {
    id: 'oh-my-co-work',
    name: 'oh-my-co-work',
    role: '人机协同编排层',
    track: 'agent-chain',
    status: 'deferred',
    oneLiner: '顶层群聊工作台，把人、脚本、TUI 与 Agent 串成可挂起人工审批流。',
    owns: '跨步骤 Workflow、PTY 交互确认、本地台账与断点续跑。',
    refuses: '不重复造编码代理界面，不锁死底层模型供应商。',
    seamLabel: '调用方式：编排脚本与上游 /api/v1',
    positionNote: '私有仓库，本版暂未拉取实拍与源码，仅标注体系中的解耦位置。',
  },
  {
    id: 'oh-my-decode-vue',
    name: 'oh-my-decode-vue',
    role: '独立前端出码与物料线',
    track: 'frontend-line',
    status: 'public',
    oneLiner: '完全独立于 Agent 运行时之外演进的低代码平台，以 JSON Schema 为唯一事实源。',
    owns: '12 列可视化画布、多目标出码、黑盒物料版本与 corpus.jsonl 语料。',
    refuses: '不依赖 Agent 服务、不生成后端业务逻辑、绝不使用 eval。',
    seamLabel: '产物接缝：@lowcode-material · corpus.jsonl',
    positionNote: '本版公开主展示项目之一（v2.16.0，含 6 张截图与源码通读审计报告）。',
  },
];

export const SPLIT_MERGE_EDGES: SplitMergeEdge[] = [
  {
    id: 'llm-to-cursor',
    from: 'oh-my-llm',
    to: 'oh-my-cursor',
    kind: 'merge',
    protocol: '/v1/chat/completions',
    explanation: '底层模型与推理源被收束为标准 OpenAI 兼容入口，上层执行壳无需为换厂商改代码。',
  },
  {
    id: 'cursor-to-cowork',
    from: 'oh-my-cursor',
    to: 'oh-my-co-work',
    kind: 'merge',
    protocol: 'ACP · /api/v1 · /s/:token',
    explanation: '编码控制面只暴露受控的同屏协作接口与脱敏快照，顶层编排按需调用而不侵占主窗口。',
  },
  {
    id: 'decode-to-chain',
    from: 'oh-my-decode-vue',
    to: 'oh-my-cursor',
    kind: 'cross-artifact',
    protocol: 'corpus.jsonl · @lowcode-material',
    explanation: '平时彻底独立演进（分）；需要与 AI 研发闭环协作时，通过标准语料与自描述物料产物互通（合）。',
  },
];

export const SPLIT_MERGE_PRINCIPLES: SplitMergePrinciple[] = [
  {
    id: 'split-boundaries',
    index: '01',
    mode: 'split',
    modeLabel: '分 · 职责隔离',
    title: '每套工具先写清「绝对不做什么」',
    thesis: '大单体失控的根源不是缺少功能，而是没有禁止区和红线。',
    evidence:
      'oh-my-cursor 写死不做在线 IDE、不做公网暴露、冻结多仓库；oh-my-decode-vue 用 R01–R07 红线杜绝生成后端代码与 eval。因为边界足够硬，四个项目才能各自轻快演进。',
    targetProjectId: 'oh-my-cursor',
    targetTab: 'boundaries',
  },
  {
    id: 'merge-protocols',
    index: '02',
    mode: 'merge',
    modeLabel: '合 · 协议接缝',
    title: '只通过开放协议串联，不通过源码耦合',
    thesis: '模型与编码代理迭代极快，把胶水层建在稳定协议上才能随时替换零件。',
    evidence:
      '从统一的 /v1/chat/completions 到 Agent Client Protocol（ACP），再到 v3.0.0 开放的 /api/v1 与 /ws/shell，任意一环都能单独升级或替换而不拖垮整条链路。',
    targetProjectId: 'oh-my-cursor',
    targetTab: 'architecture',
  },
  {
    id: 'split-human-control',
    index: '03',
    mode: 'both',
    modeLabel: '分合之间 · 人工主导',
    title: '自动化推进与人类拍板解耦',
    thesis: '能「合」着高速推进重复步骤，也能在关键节点「分」开让人接管判断。',
    evidence:
      'oh-my-cursor 用 2 秒 409 human_active 保护人工草稿、用独立 /diff 与 ?pin=1 标签页隔离打扰；oh-my-decode-vue 用纯预览态把编辑逻辑与最终渲染彻底分开。',
    targetProjectId: 'oh-my-cursor',
    targetTab: 'architecture',
  },
  {
    id: 'merge-artifacts',
    index: '04',
    mode: 'merge',
    modeLabel: '合 · 自描述产物',
    title: '独立演进的线，靠自描述产物重新对话',
    thesis: '哪怕不共用进程和运行时，只要产出物可读、可导回、有契约，就能跨线协同。',
    evidence:
      'oh-my-decode-vue 与 Agent 链路运行时完全解耦，却能把每次搭建产出为 @lowcode-material（可再导入）与 Vue/HTML 双记录 corpus.jsonl，天然成为未来 AI 研发的优质燃料。',
    targetProjectId: 'oh-my-decode-vue',
    targetTab: 'evolution',
  },
];

export const CONTRAST_CHOICES: ContrastChoice[] = [
  {
    id: 'contrast-protocol',
    common: '写死各家厂商私有 SDK 与流解析',
    chosen: '守住开放协议接缝，随时替换零件',
    proofFact: 'oh-my-cursor · ACP 6 内核 · /api/v1',
    target: {
      kind: 'dossier',
      projectId: 'oh-my-cursor',
      tab: 'architecture',
      label: '看 ACP 拓扑',
    },
  },
  {
    id: 'contrast-routing',
    common: '把 Diff、终端、日志塞进抽屉，让 AI 抢占输入',
    chosen: '外置独立路由，2 秒人工优先不抢草稿',
    proofFact: 'oh-my-cursor · /diff · 409 human_active',
    target: {
      kind: 'frame',
      projectId: 'oh-my-cursor',
      frameIndex: 3,
      label: '看 /diff 实拍',
    },
  },
  {
    id: 'contrast-schema',
    common: '靠 eval 动态执行或堆黑盒代码赶出低代码',
    chosen: '唯一 JSON Schema + 自研受限解释器',
    proofFact: 'oh-my-decode-vue · 0 eval · 0 as any',
    target: {
      kind: 'dossier',
      projectId: 'oh-my-decode-vue',
      tab: 'boundaries',
      label: '看红绿线',
    },
  },
  {
    id: 'contrast-roundtrip',
    common: '单向导出代码，改完即与平台彻底断联',
    chosen: '自描述可往返，顺手沉淀双记录语料',
    proofFact: 'oh-my-decode-vue · @lowcode-material · corpus.jsonl',
    target: {
      kind: 'frame',
      projectId: 'oh-my-decode-vue',
      frameIndex: 4,
      label: '看语料实拍',
    },
  },
];

export const ENGINEERING_BETS: EngineeringBet[] = [
  {
    id: 'bet-no-ide',
    index: '01',
    refusal: '拒绝重做第二套浏览器 IDE',
    why: '不替代编辑器逐行写码，冻结多仓库扩张，只把派活、计划、对比、终端与快照做顺。',
    fact: 'oh-my-cursor · 禁止区 / 冻结区硬约定',
    target: {
      kind: 'dossier',
      projectId: 'oh-my-cursor',
      tab: 'boundaries',
      label: '看禁止区',
    },
  },
  {
    id: 'bet-no-hijack',
    index: '02',
    refusal: '拒绝 AI 越界接管与公网暴露',
    why: '默认只听本机回环地址，人类在输入舱编辑 2 秒内上游不传 force: true 一律拒绝覆盖。',
    fact: 'oh-my-cursor · 127.0.0.1:38787 · 0600',
    target: {
      kind: 'frame',
      projectId: 'oh-my-cursor',
      frameIndex: 2,
      label: '看输入舱实拍',
    },
  },
  {
    id: 'bet-no-parallel-truth',
    index: '03',
    refusal: '拒绝并行真相与后端越界',
    why: '严守纯前端定位，不生成黑盒后端代码，不允许脱离 Schema 的第二套配置模型。',
    fact: 'oh-my-decode-vue · R01 / R05 架构红线',
    target: {
      kind: 'frame',
      projectId: 'oh-my-decode-vue',
      frameIndex: 2,
      label: '看纯预览实拍',
    },
  },
  {
    id: 'bet-no-blackbox',
    index: '04',
    refusal: '拒绝一次性黑盒与隐形技术债',
    why: '一万三千行源码零动态执行与宽松类型，公开登记规范漂移并逐项测试清零。',
    fact: 'oh-my-decode-vue · 13,205 行 · 40 单测',
    target: {
      kind: 'dossier',
      projectId: 'oh-my-decode-vue',
      tab: 'evolution',
      label: '看自审闭环',
    },
  },
];

