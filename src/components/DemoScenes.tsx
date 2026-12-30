import React, { useState } from 'react';
import {
  Check,
  ChevronRight,
  Clock,
  Code2,
  FileText,
  FolderGit2,
  Flame,
  GitCompare,
  Layers,
  Lock,
  MessageSquare,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

interface SceneProps {
  stepIndex: number;
  onSelectStep: (idx: number) => void;
}

/**
 * 01. oh-my-co-work — Sanitized 3-pane workbench modeled after the real desktop screenshot
 * (会话/群模板 · 内嵌真实 PTY 终端 · 流程/时间线 + 台账 + 开熔炉)
 */
export const CoWorkScene: React.FC<SceneProps> = ({
  stepIndex,
  onSelectStep,
}) => {
  const templates = [
    { name: 'admin-portal 静态发布流', type: '发布流', active: true },
    { name: '订单核对同步任务', type: '脚本流', active: false },
    { name: '活动配置审查与预览', type: '原型流', active: false },
    { name: '日常 Q&A 归档整理', type: '协同流', active: false },
  ];

  const [selectedTemplate, setSelectedTemplate] = useState(0);

  return (
    <div className="flex h-full min-h-[410px] w-full flex-col overflow-hidden rounded-xl border border-[#DCE0E8] bg-[#EEF0F4] text-[#1D2433]">
      {/* Desktop App Chrome */}
      <div className="flex items-center justify-between border-b border-[#DCE0E8] bg-[#FFFFFF] px-4 py-2 text-xs">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
          </div>
          <span className="font-mono font-semibold text-[#141413] whitespace-nowrap">
            oh-my-co-work
          </span>
          <span className="hidden text-[#6E6E68] sm:inline whitespace-nowrap">
            人机协同工作台 · 已脱敏示例
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-medium shrink-0">
          <span className="border-b-2 border-[#1D4ED8] pb-0.5 text-[#1D4ED8]">
            工作台
          </span>
          <span className="text-[#6E6E68]">文档中心</span>
          <span className="hidden text-[#6E6E68] sm:inline">设置</span>
        </div>
      </div>

      {/* 3-Pane Body */}
      <div className="grid flex-1 grid-cols-1 gap-2.5 p-2.5 md:grid-cols-12">
        {/* Left Pane: Conversations & Group Templates */}
        <div
          className={`flex flex-col rounded-lg border bg-[#FFFFFF] p-3 transition-all duration-200 md:col-span-3 ${
            stepIndex === 0
              ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/15'
              : 'border-[#DCE0E8]'
          }`}
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#141413]">
              群模板
            </span>
            <button
              type="button"
              onClick={() => onSelectStep(1)}
              className="cursor-pointer rounded bg-[#1D4ED8] px-2 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-[#1E40AF]"
            >
              开聊
            </button>
          </div>
          <div className="mb-2 flex items-center gap-3 border-b border-[#EEF0F4] pb-1.5 text-[11px] text-[#6E6E68]">
            <span className="font-medium text-[#141413]">全部</span>
            <span>进行中</span>
            <span>已归档</span>
          </div>
          <div className="space-y-1.5">
            {templates.map((tpl, idx) => (
              <button
                key={tpl.name}
                type="button"
                onClick={() => {
                  setSelectedTemplate(idx);
                  onSelectStep(0);
                }}
                className={`w-full cursor-pointer rounded-md border px-2.5 py-2 text-left transition-colors ${
                  selectedTemplate === idx
                    ? 'border-[#1D4ED8]/30 bg-[#EFF6FF] text-[#141413]'
                    : 'border-transparent bg-[#F8F9FB] text-[#52524D] hover:bg-[#EEF0F4]'
                }`}
              >
                <div className="truncate text-xs font-medium">{tpl.name}</div>
                <div className="mt-0.5 text-[10px] text-[#6E6E68]">
                  {tpl.type} · 本地工作流
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Center Pane: Embedded Real PTY Terminal */}
        <div
          className={`flex flex-col overflow-hidden rounded-lg border bg-[#14161B] text-[#E4E7EE] transition-all duration-200 md:col-span-5 ${
            stepIndex === 1
              ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/25'
              : 'border-[#2B303C]'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#262B36] bg-[#1C1F26] px-3 py-2 text-[11px]">
            <div className="flex items-center gap-1.5 text-[#CBD2DF] truncate">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-[#93C5FD]" />
              <span className="truncate font-mono">
                {templates[selectedTemplate].name} · PTY
              </span>
            </div>
            <span className="shrink-0 font-mono text-[10px] text-[#9BA3B4]">
              exit / interactive
            </span>
          </div>

          <div className="flex-1 space-y-2 p-3.5 font-mono text-[11px] leading-relaxed">
            <div className="text-[#FCD34D]">
              预览包未变更，本次仅更新静态产物并等待确认。
            </div>
            <div className="border-y border-[#2E3442] py-1.5 text-[#A7F3D0]">
              是否把构建结果发送至协作通知群？ (y=发送 / n=跳过) [Y/n]
              {stepIndex >= 1 && (
                <span className="ml-1.5 font-semibold text-white">y</span>
              )}
            </div>
            {stepIndex >= 1 && (
              <div className="space-y-1">
                <div className="text-[#6EE7B7]">
                  ✓ 通知已发送 (interactive card)
                </div>
                <div className="text-[#CBD2DF]">
                  是否现在启动本地预览服务？ [y/N]{' '}
                  <span className="text-white">y</span>
                </div>
                <div className="pt-1 text-[#93C5FD]">
                  [exec] node "~/workspace/demo-admin/preview-proxy.mjs"
                </div>
                <div className="rounded border border-[#2B303C] bg-[#0F1115] p-2 text-[10px] text-[#AEB6C6]">
                  <div>Repo:   git.example.internal/team/admin-portal</div>
                  <div>Branch: release/static-preview</div>
                  <div>App:    https://127.0.0.1:4173/</div>
                  <div>Proxy:  /api → https://preview-api.local</div>
                </div>
              </div>
            )}
            {stepIndex === 0 && (
              <div className="pt-2 text-[#8C95A6]">
                等待从左侧启动会话或在「步骤 02」体验交互确认…
              </div>
            )}
            {stepIndex >= 2 && (
              <div className="pt-1 text-[#FDE68A]">
                ⏸ 流程已挂起在节点 #23，等待右侧人工确认后继续。
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[#262B36] bg-[#191C22] px-3 py-1.5 font-mono text-[10px] text-[#8C95A6]">
            <span>shell · pty · xterm</span>
            <span>{stepIndex >= 2 ? 'pending approval' : 'pid ready'}</span>
          </div>
        </div>

        {/* Right Pane: Timeline / Steps / Ledger / Pet Launcher */}
        <div
          className={`relative flex flex-col justify-between rounded-lg border bg-[#FFFFFF] p-3 transition-all duration-200 md:col-span-4 ${
            stepIndex >= 2
              ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/15'
              : 'border-[#DCE0E8]'
          }`}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-[#EEF0F4] pb-1.5 text-xs">
              <span className="font-semibold text-[#141413]">流程 / 时间线</span>
              <span className="text-[11px] text-[#6E6E68]">节点台账</span>
            </div>

            {/* Completed Step */}
            <div className="rounded-md border border-[#E5E9F0] bg-[#F8F9FB] px-2.5 py-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-medium text-[#141413]">
                  <Check className="h-3.5 w-3.5 text-[#15803D]" />
                  <span>05 执行静态打包</span>
                </span>
                <span className="text-[10px] text-[#15803D]">通过</span>
              </div>
            </div>

            <div className="px-1 text-[10px] text-[#6E6E68]">
              › 17 个未执行的废弃步骤已折叠
            </div>

            {/* Pending Human Gate */}
            <div
              className={`rounded-md border px-2.5 py-2 text-xs transition-colors ${
                stepIndex === 2 || stepIndex === 3
                  ? 'border-[#D97706]/40 bg-[#FFFBEB]'
                  : 'border-[#E5E9F0] bg-[#F8F9FB]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#141413]">
                  23 确认预览并归档
                </span>
                <span className="text-[10px] font-medium text-[#B45309]">
                  待确认 pending
                </span>
              </div>
              <p className="mt-1 text-[10px] leading-relaxed text-[#52524D]">
                cloned: true · 关键步骤挂起等待人工核对
              </p>

              {stepIndex === 3 && (
                <div className="mt-2 space-y-1.5 border-t border-[#FDE68A] pt-2">
                  <div className="font-mono text-[10px] text-[#52524D]">
                    journals/sessions/ses_demo/step-23.md
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded bg-[#1D4ED8] px-2 py-1 text-[10px] font-medium text-white">
                      <Play className="h-2.5 w-2.5" />
                      从这里继续
                    </span>
                    <span className="inline-flex items-center gap-1 rounded border border-[#DCE0E8] bg-white px-2 py-1 text-[10px] text-[#52524D]">
                      <FileText className="h-2.5 w-2.5" />
                      打开台账
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Subtle Furnace Entry */}
          <div className="mt-3 flex items-center justify-between border-t border-[#EEF0F4] pt-2 text-[10px] text-[#6E6E68]">
            <span className="inline-flex items-center gap-1 text-[#52524D]">
              <Flame className="h-3.5 w-3.5 text-[#D97706]" />
              <span>熔炉层 · 本机 grok 对话</span>
            </span>
            <span className="font-mono">SQLite + MD</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 02. oh-my-cursor — Dark self-hosted local coding agent control surface
 */
export const CursorScene: React.FC<SceneProps> = ({
  stepIndex,
  onSelectStep,
}) => {
  const agents = ['Cursor', 'Claude', 'Codex', 'OpenCode', 'grok build'];
  const [activeAgent, setActiveAgent] = useState(0);
  const subTabs = [
    { id: 0, label: '对话', icon: MessageSquare },
    { id: 1, label: '计划', icon: Layers },
    { id: 2, label: 'Diff', icon: GitCompare },
    { id: 3, label: '边界', icon: ShieldCheck },
  ];

  return (
    <div className="flex h-full min-h-[410px] w-full flex-col overflow-hidden rounded-xl border border-[#2A2C34] bg-[#121316] text-[#E6E8EE]">
      {/* Dark Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#24262E] bg-[#18191E] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-mono font-semibold text-white">
            oh-my-cursor
          </span>
          <span className="text-[#7F8594]">·</span>
          <span className="font-mono text-[11px] text-[#9BA1B0]">
            127.0.0.1 回环网关
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {agents.map((name, idx) => (
            <button
              key={name}
              type="button"
              onClick={() => setActiveAgent(idx)}
              className={`cursor-pointer rounded px-2 py-1 text-[11px] transition-colors whitespace-nowrap ${
                activeAgent === idx
                  ? 'bg-[#1D4ED8] text-white font-medium'
                  : 'text-[#9BA1B0] hover:bg-[#23262F] hover:text-white'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-page Tabs */}
      <div className="flex items-center gap-5 border-b border-[#24262E] bg-[#15161A] px-4 text-xs">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const active = stepIndex === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectStep(tab.id)}
              className={`flex cursor-pointer items-center gap-1.5 border-b-2 py-2.5 transition-colors whitespace-nowrap ${
                active
                  ? 'border-[#60A5FA] font-medium text-white'
                  : 'border-transparent text-[#8B92A2] hover:text-[#CBD2DF]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-5">
        {stepIndex === 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#8B92A2]">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span className="font-mono">repo: demo-web-app</span>
              <span>·</span>
              <span>内核：{agents[activeAgent]} (ACP)</span>
            </div>
            <div className="ml-auto max-w-[82%] rounded-xl border border-[#2F3545] bg-[#1F2430] px-4 py-3 text-sm text-[#F1F5F9]">
              给列表页加上筛选栏防抖，保持现有组件结构不变，先列出改动计划给我确认。
            </div>
            <div className="max-w-[86%] space-y-2 rounded-xl border border-[#24262E] bg-[#18191E] px-4 py-3 text-sm text-[#CBD2DF]">
              <div className="text-xs font-medium text-[#93C5FD]">
                {agents[activeAgent]} · ACP 会话响应
              </div>
              <p className="leading-relaxed">
                已读取当前仓库目录与搜索 Hook，准备先在「计划」页列出 2 个待改文件与回退方案，确认后再写入差异。
              </p>
            </div>
          </div>
        )}

        {stepIndex === 1 && (
          <div className="space-y-3">
            <div className="text-xs font-medium text-[#93C5FD]">
              执行计划（待确认后修改本地文件）
            </div>
            {[
              {
                no: '01',
                file: 'src/hooks/useDebouncedQuery.ts',
                action: '新增 200ms 防抖封装，支持卸载清理定时器',
              },
              {
                no: '02',
                file: 'src/views/ListToolbar.tsx',
                action: '仅替换关键词变更回调，不改布局与样式结构',
              },
              {
                no: '03',
                file: '终端校验',
                action: '执行类型检查并记录输出到当前会话日志页',
              },
            ].map((row) => (
              <div
                key={row.no}
                className="flex items-start justify-between gap-4 rounded-lg border border-[#262933] bg-[#18191E] p-3.5 text-xs"
              >
                <div className="space-y-1">
                  <div className="font-mono text-white">
                    {row.no}. {row.file}
                  </div>
                  <div className="text-[#9BA1B0]">{row.action}</div>
                </div>
                <Check className="h-4 w-4 shrink-0 text-[#60A5FA]" />
              </div>
            ))}
          </div>
        )}

        {stepIndex === 2 && (
          <div className="overflow-hidden rounded-lg border border-[#262933] bg-[#0D0E11] font-mono text-xs">
            <div className="flex items-center justify-between border-b border-[#24262E] bg-[#18191E] px-3.5 py-2 text-[11px] text-[#9BA1B0]">
              <span>src/views/ListToolbar.tsx</span>
              <span>-1 / +3</span>
            </div>
            <div className="divide-y divide-[#1A1C23] leading-6">
              <div className="px-4 text-[#7F8594]">
                {'  '}const handleSearch = (keyword: string) =&gt; &#123;
              </div>
              <div className="bg-[#3B181E]/50 px-4 text-[#FCA5A5]">
                {'-   '}onFilterChange(keyword);
              </div>
              <div className="bg-[#133223]/60 px-4 text-[#86EFAC]">
                {'+   '}scheduleFilter(keyword, 200);
              </div>
              <div className="bg-[#133223]/60 px-4 text-[#86EFAC]">
                {'+   '}// 保留回车立即查询以照顾键盘用户
              </div>
              <div className="px-4 text-[#7F8594]">{'  '}&#125;;</div>
            </div>
          </div>
        )}

        {stepIndex === 3 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#262933] bg-[#18191E] p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#93C5FD]">
                <Lock className="h-3.5 w-3.5" />
                <span>密钥脱敏展示</span>
              </div>
              <div className="font-mono text-xs text-[#CBD2DF]">
                PROVIDER_KEY: ••••••••••••9f3a
              </div>
              <p className="text-[11px] leading-relaxed text-[#8B92A2]">
                界面仅显示末四位字符，避免演示或录屏时泄露完整密钥。
              </p>
            </div>
            <div className="rounded-lg border border-[#262933] bg-[#18191E] p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#93C5FD]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>本机单仓库边界</span>
              </div>
              <div className="font-mono text-xs text-[#CBD2DF]">
                listen: 127.0.0.1:38787
              </div>
              <p className="text-[11px] leading-relaxed text-[#8B92A2]">
                无在线代码编辑器、无公网暴露，会话与日志均保存在本机目录。
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Note */}
      <div className="flex items-center justify-between border-t border-[#24262E] bg-[#15161A] px-4 py-2 text-[11px] text-[#7F8594]">
        <span>不内置在线代码编辑器 · 单仓闭环</span>
        <span className="font-mono">Agent Client Protocol</span>
      </div>
    </div>
  );
};

/**
 * 03. oh-my-decode-vue — Grid canvas -> JSON Schema -> Multi-target export & material diff
 */
export const DecodeVueScene: React.FC<SceneProps> = ({
  stepIndex,
  onSelectStep,
}) => {
  const [exportTarget, setExportTarget] = useState<'vue' | 'wc' | 'html'>(
    'vue'
  );

  const exportSnippets: Record<'vue' | 'wc' | 'html', string> = {
    vue: `<template>\n  <SchemaForm :schema="filterSchema" />\n  <SchemaTable :columns="tableCols" />\n</template>\n\n<script setup lang="ts">\n// 自描述元数据支持再次导入平台\n</script>`,
    wc: `class DemoDataPanel extends HTMLElement {\n  connectedCallback() {\n    this.renderFromSchema(selfDescSchema);\n  }\n}\ncustomElements.define('demo-data-panel', DemoDataPanel);`,
    html: `<!doctype html>\n<html lang="zh-CN">\n  <body>\n    <!-- 独立运行，内嵌自描述 JSON Schema -->\n    <div data-schema-root></div>\n  </body>\n</html>`,
  };

  return (
    <div className="flex h-full min-h-[410px] w-full flex-col overflow-hidden rounded-xl border border-[#DCE0E8] bg-[#FFFFFF] text-[#141413]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E2DC] bg-[#F8F9FB] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold">oh-my-decode-vue</span>
          <span className="text-[#6E6E68]">· 网格画布与出码</span>
        </div>
        <div className="flex items-center gap-1.5">
          {(['vue', 'wc', 'html'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setExportTarget(t);
                onSelectStep(2);
              }}
              className={`cursor-pointer rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                exportTarget === t && stepIndex === 2
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-[#EFEFEA] text-[#52524D] hover:text-[#141413]'
              }`}
            >
              {t === 'vue' ? 'Vue SFC' : t === 'wc' ? 'Web Component' : 'HTML'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-12">
        {/* Left: Visual Grid Canvas */}
        <div
          className={`flex flex-col rounded-lg border p-3.5 transition-all md:col-span-6 ${
            stepIndex === 0
              ? 'border-[#1D4ED8] bg-[#F4F7FF]'
              : 'border-[#E2E2DC] bg-[#FAFBF9]'
          }`}
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(20,20,19,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,19,0.04) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <div className="mb-3 flex items-center justify-between text-[11px] text-[#6E6E68]">
            <span>网格画布（12 列）</span>
            <span className="font-mono">material v1.2</span>
          </div>
          <div className="space-y-3">
            {/* Filter Form Block */}
            <div className="rounded-md border border-[#1D4ED8]/40 bg-white p-2.5 shadow-2xs">
              <div className="mb-1.5 text-[10px] font-medium text-[#1D4ED8]">
                SchemaForm · 查询栏
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-5 rounded border border-[#E2E2DC] bg-[#F6F6F3]" />
                <div className="h-5 rounded border border-[#E2E2DC] bg-[#F6F6F3]" />
                <div className="h-5 rounded bg-[#141413]" />
              </div>
            </div>

            {/* Table Block */}
            <div className="rounded-md border border-[#D4D4CE] bg-white p-2.5 shadow-2xs">
              <div className="mb-1.5 flex items-center justify-between text-[10px] text-[#52524D]">
                <span>SchemaTable · 数据列表</span>
                <span className="font-mono">inputs/outputs</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-4 rounded bg-[#EFEFEA]" />
                <div className="h-3.5 rounded bg-[#F6F6F3]" />
                <div className="h-3.5 rounded bg-[#F6F6F3]" />
                <div className="h-3.5 rounded bg-[#F6F6F3]" />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Reactive Output View */}
        <div className="flex flex-col rounded-lg border border-[#E2E2DC] bg-[#14161B] p-4 text-[#E4E7EE] md:col-span-6">
          {stepIndex <= 1 && (
            <>
              <div className="mb-2 flex items-center justify-between text-[11px] text-[#9BA3B4]">
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-[#93C5FD]" />
                  <span>实时 JSON Schema</span>
                </span>
                <span className="font-mono">self-describing</span>
              </div>
              <pre className="flex-1 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#CBD2DF]">
                {`{
  "schemaVersion": "1.2",
  "layout": { "cols": 12 },
  "components": [
    {
      "id": "filter_bar",
      "type": "SchemaForm",
      "inputs": ["keyword", "status"]
    },
    {
      "id": "result_table",
      "type": "SchemaTable",
      "outputs": ["rowSelected", "pageChange"]
    }
  ]
}`}
              </pre>
            </>
          )}

          {stepIndex === 2 && (
            <>
              <div className="mb-2 flex items-center justify-between text-[11px] text-[#9BA3B4]">
                <span>导出产物 · {exportTarget.toUpperCase()}</span>
                <span className="text-[#86EFAC]">可重新导入</span>
              </div>
              <pre className="flex-1 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#D8E2F3]">
                {exportSnippets[exportTarget]}
              </pre>
            </>
          )}

          {stepIndex === 3 && (
            <div className="flex flex-1 flex-col justify-between space-y-3 text-xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[#9BA3B4]">
                  <span>黑盒物料契约差异对比</span>
                  <span className="font-mono text-[#93C5FD]">v1.1 → v1.2</span>
                </div>
                <div className="space-y-1.5 rounded border border-[#2A2E38] bg-[#0F1115] p-3 font-mono text-[11px]">
                  <div className="text-[#FCA5A5]">
                    - outputs: ["rowClick"]
                  </div>
                  <div className="text-[#86EFAC]">
                    + outputs: ["rowSelected", "pageChange"]
                  </div>
                  <div className="text-[#9BA3B4]">
                    {'  '}inputs: ["keyword", "status"] (不变)
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[#2A2E38] pt-3 text-[11px]">
                <span className="text-[#9BA3B4]">支持锁定当前版本</span>
                <span className="inline-flex items-center gap-1 text-[#93C5FD]">
                  <RotateCcw className="h-3 w-3" />
                  <span>可安全回滚</span>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#E2E2DC] bg-[#F8F9FB] px-4 py-2 text-[11px] text-[#6E6E68]">
        <span>仅专注前端可视化与出码，不生成后端业务代码</span>
        <span>支持语料库同步生成</span>
      </div>
    </div>
  );
};

/**
 * 04. oh-my-llm — OpenAI-compatible multi-backend local HTTP proxy
 */
export const LlmProxyScene: React.FC<SceneProps> = ({
  stepIndex,
  onSelectStep,
}) => {
  const routes = [
    { prefix: 'cursor-cli/*', backend: '本地 Cursor CLI', state: '流式 200' },
    {
      prefix: 'cloud/*',
      backend: 'Cursor Cloud Agents',
      state: stepIndex === 2 ? '排队中 (1/2)' : '流式 200',
    },
    { prefix: 'openai/*', backend: 'OpenAI API', state: '非流式 200' },
    { prefix: 'opencode/*', backend: 'OpenCode', state: '健康' },
  ];

  return (
    <div className="flex h-full min-h-[410px] w-full flex-col overflow-hidden rounded-xl border border-[#262933] bg-[#131418] text-[#E6E8EE]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#23262F] bg-[#181A20] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold text-white">oh-my-llm</span>
          <span className="text-[#7F8594]">·</span>
          <span className="font-mono text-[11px] text-[#93C5FD]">
            /v1/chat/completions
          </span>
        </div>
        <span className="text-[11px] text-[#9BA3B4]">
          Node.js 原生 · 零额外运行时依赖
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 p-4 md:grid-cols-12">
        {/* Incoming Request & Router */}
        <div className="flex flex-col justify-between gap-3 md:col-span-5">
          <div className="space-y-2 rounded-lg border border-[#282B36] bg-[#181A20] p-3.5">
            <div className="text-[11px] font-medium text-[#9BA3B4]">
              统一入口（默认仅听回环地址）
            </div>
            <div className="rounded bg-[#0E1014] px-3 py-2 font-mono text-[11px] text-[#CBD2DF]">
              POST http://127.0.0.1:&lt;port&gt;/v1/chat/completions
            </div>
            <p className="text-[11px] leading-relaxed text-[#8B92A2]">
              上层客户端无需适配多套 SDK，仅通过 model 前缀即可无感知切换目标后端。
            </p>
          </div>

          <div className="space-y-2 rounded-lg border border-[#282B36] bg-[#181A20] p-3.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#9BA3B4]">并发保护状态</span>
              <span className="font-mono text-[#93C5FD]">
                {stepIndex === 2 ? '队列等待 · 超时返繁忙' : '并发正常'}
              </span>
            </div>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  className={`h-2 flex-1 rounded-xs transition-colors ${
                    stepIndex === 2 && slot < 3
                      ? 'bg-[#D97706]'
                      : slot < 2
                        ? 'bg-[#1D4ED8]'
                        : 'bg-[#282B36]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => onSelectStep(stepIndex === 2 ? 3 : 2)}
              className="mt-1 inline-flex cursor-pointer items-center gap-1 text-[11px] text-[#93C5FD] hover:text-white"
            >
              <Clock className="h-3 w-3" />
              <span>
                {stepIndex === 2 ? '恢复空闲并查看日志' : '模拟并发打满排队'}
              </span>
            </button>
          </div>
        </div>

        {/* Route Table & Logs */}
        <div className="flex flex-col rounded-lg border border-[#282B36] bg-[#0F1115] p-3.5 md:col-span-7">
          <div className="mb-2.5 flex items-center justify-between text-[11px] text-[#9BA3B4]">
            <span>模型前缀路由与请求日志</span>
            <span className="font-mono">/v1/models · /health</span>
          </div>

          <div className="divide-y divide-[#1E212B] text-xs">
            {routes.map((route, idx) => (
              <div
                key={route.prefix}
                className={`flex items-center justify-between gap-2 py-2.5 transition-colors ${
                  stepIndex === 1 && idx === 0
                    ? 'bg-[#1D4ED8]/15 -mx-2 px-2 rounded'
                    : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-[#93C5FD]">
                    {route.prefix}
                  </div>
                  <div className="truncate text-[11px] text-[#9BA3B4]">
                    → {route.backend}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#CBD2DF] whitespace-nowrap shrink-0">
                  <ChevronRight className="h-3 w-3 text-[#6E768A]" />
                  <span>{route.state}</span>
                </div>
              </div>
            ))}
          </div>

          {stepIndex >= 3 && (
            <div className="mt-auto border-t border-[#1E212B] pt-2.5 font-mono text-[10px] text-[#86EFAC]">
              [health] OK · stream=SSE · non-stream=JSON · loop=127.0.0.1
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#23262F] bg-[#15171C] px-4 py-2 text-[11px] text-[#7F8594]">
        <span>默认仅监听本机回环地址</span>
        <span className="font-mono">stream / non-stream / logs</span>
      </div>
    </div>
  );
};
