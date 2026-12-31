import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  ShieldAlert,
  GitBranch,
  LayoutGrid,
} from 'lucide-react';
import { DossierTabId, PublicProject } from '../data/projects';

interface ProjectDossierProps {
  project: PublicProject;
  activeTab: DossierTabId;
  onChangeTab: (tab: DossierTabId) => void;
  highlighted?: boolean;
}

const TAB_ITEMS: { id: DossierTabId; label: string; icon: React.ReactNode }[] = [
  {
    id: 'overview',
    label: '概览与指标',
    icon: <LayoutGrid className="h-3.5 w-3.5 shrink-0" />,
  },
  {
    id: 'architecture',
    label: '架构与交互',
    icon: <Layers className="h-3.5 w-3.5 shrink-0" />,
  },
  {
    id: 'boundaries',
    label: '红绿线与安全',
    icon: <ShieldAlert className="h-3.5 w-3.5 shrink-0" />,
  },
  {
    id: 'evolution',
    label: '演进与自审',
    icon: <GitBranch className="h-3.5 w-3.5 shrink-0" />,
  },
];

export const ProjectDossier: React.FC<ProjectDossierProps> = ({
  project,
  activeTab,
  onChangeTab,
  highlighted = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.evolution.quickStart.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <article
      id={project.id}
      className={`scroll-mt-24 overflow-hidden rounded-2xl border bg-[var(--bg-surface)] transition-shadow ${
        highlighted
          ? 'border-[var(--accent)] tradeoff-pulse'
          : 'border-[var(--border-hairline)]'
      }`}
    >
      {/* Dossier Header */}
      <div className="border-b border-[var(--border-hairline)] px-6 py-6 md:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="font-mono tabular-nums">{project.index}.</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[var(--accent)]">
                {project.versionBadge}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.versionFootnote}</span>
            </div>
            <h3 className="font-mono text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-[26px]">
              {project.name}
            </h3>
            <p className="max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>
          </div>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 whitespace-nowrap"
          >
            <span>查看公开仓库</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        {/* Verified Quantitative Metrics Row */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-5 md:grid-cols-4">
          {project.heroMetrics.map((metric) => (
            <div key={metric.label} className="space-y-0.5">
              <div className="font-mono text-xl font-semibold text-[var(--text-ink)] tabular-nums md:text-2xl">
                {metric.value}
              </div>
              <div className="text-xs font-medium text-[var(--text-ink)]">
                {metric.label}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                {metric.note}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabbed Navigation Bar */}
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-muted)]/55 px-4 py-2 md:px-8">
        <div
          role="tablist"
          aria-label={`${project.name} 工程档案页签`}
          className="flex flex-wrap items-center gap-1"
        >
          {TAB_ITEMS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  selected
                    ? 'bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Body */}
      <div className="px-6 py-7 md:px-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2 border-b border-[var(--border-hairline)] pb-5 md:border-b-0 md:border-r md:pr-6 md:pb-0">
                <h4 className="text-xs font-semibold text-[var(--text-muted)]">
                  解决什么问题
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-ink)]">
                  {project.problemAndAudience.problem}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-[var(--text-muted)]">
                  适用对象与场景
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-ink)]">
                  {project.problemAndAudience.audience}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-semibold text-[var(--text-muted)]">
                核心能力清单（已合入公开仓库）
              </h4>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.coreCapabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="space-y-1.5 rounded-xl bg-[var(--bg-muted)]/60 p-4"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-ink)]">
                        {cap.title}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-[var(--text-ink)]">
                  {project.architecture.diagramTitle}
                </h4>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {project.repoShort}
                </span>
              </div>
              <div className="rounded-xl bg-[#111318] p-5 text-[#E2E8F0] md:p-6">
                {project.id === 'oh-my-cursor' ? (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div className="space-y-1.5 rounded-lg border border-white/15 bg-white/[0.04] p-3.5">
                        <div className="font-sans text-xs font-semibold text-white">
                          上游系统 / 自动化脚本
                        </div>
                        <div className="text-[11px] leading-relaxed text-white/75">
                          POST /api/v1/sessions · composer/type · send · approve
                        </div>
                      </div>
                      <div className="space-y-1.5 rounded-lg border border-white/15 bg-white/[0.04] p-3.5">
                        <div className="font-sans text-xs font-semibold text-white">
                          浏览器控制面（React 深色壳）
                        </div>
                        <div className="text-[11px] leading-relaxed text-white/75">
                          / · /diff · /plans · /terminal · /logs · /quotas · /docs · /s/:token
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center text-[11px] text-[#93C5FD]">
                      ↓ HTTP / WebSocket（仅本机回环）
                    </div>

                    <div className="space-y-2 rounded-lg border border-[#60A5FA]/40 bg-[#1D4ED8]/15 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-sans text-xs font-semibold text-white">
                          本机网关 127.0.0.1:38787
                        </span>
                        <span className="text-[11px] text-[#BFDBFE]">
                          Host/Origin 校验 · 拒绝伪造 X-Forwarded-*
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-x-6 gap-y-1 text-[11px] text-white/80 sm:grid-cols-2">
                        <span>· 人工优先锁（2s → 409 human_active）</span>
                        <span>· 同目录临时文件原子写盘</span>
                        <span>· /ws/shell 实时广播 · redact 脱敏</span>
                        <span>· execFile 参数数组防注入</span>
                      </div>
                    </div>

                    <div className="flex justify-center text-[11px] text-[#93C5FD]">
                      ↓ stdio（Agent Client Protocol）
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-5">
                      {['Cursor', 'grok build', 'OpenCode', 'Claude', 'Codex / DSH'].map(
                        (kernel) => (
                          <div
                            key={kernel}
                            className="rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-2 text-[11px] font-medium text-white/90"
                          >
                            {kernel}
                          </div>
                        )
                      )}
                    </div>

                    <div className="border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/60">
                      本机留存 ~/.oh-my-cursor：config.json · sessions/ · logs/ · plans/(0600) · keys.json(0600)
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="mx-auto max-w-md rounded-lg border border-white/15 bg-white/[0.04] p-3.5 text-center">
                      <div className="font-sans text-xs font-semibold text-white">
                        页面全局状态中枢（Pinia / State）
                      </div>
                      <div className="mt-1 font-sans text-[11px] text-white/65">
                        状态驱动渲染 ↓ ↑ 动作链回写状态
                      </div>
                    </div>

                    <div className="space-y-3 rounded-lg border border-[#60A5FA]/40 bg-[#1D4ED8]/15 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-sans text-xs font-semibold text-white">
                          JSON Schema 单一事实源
                        </span>
                        <span className="text-[11px] text-[#BFDBFE]">
                          id · component · name · props · click
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                        <div className="rounded-md border border-white/15 bg-[#111318]/60 p-3">
                          <div className="font-sans text-[11px] font-semibold text-white">
                            组件层 Component
                          </div>
                          <div className="mt-1 text-[11px] text-white/70">
                            ProTable · ProForm · Element Plus
                          </div>
                        </div>
                        <div className="rounded-md border border-white/15 bg-[#111318]/60 p-3">
                          <div className="font-sans text-[11px] font-semibold text-white">
                            接口层 API / Mock
                          </div>
                          <div className="mt-1 text-[11px] text-white/70">
                            apiBinding · fetch · JSON Path
                          </div>
                        </div>
                        <div className="rounded-md border border-white/15 bg-[#111318]/60 p-3">
                          <div className="font-sans text-[11px] font-semibold text-white">
                            事件动作链 Event
                          </div>
                          <div className="mt-1 text-[11px] text-white/70">
                            Trigger → Dispatcher（零 eval）
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center text-[11px] text-[#93C5FD]">
                      ↓ 多目标纯函数出码引擎（codegen/*）
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                      {['Vue 3 SFC', 'Web Component', '独立 HTML', 'corpus.jsonl'].map(
                        (out) => (
                          <div
                            key={out}
                            className="rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-2 text-[11px] font-medium text-white/90"
                          >
                            {out}
                          </div>
                        )
                      )}
                    </div>

                    <div className="border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/60">
                      存储落盘：backend/storage/&#123;pages, components, materials/&lt;id&gt;/versions/&lt;v&gt;.json&#125;
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[var(--text-ink)]">
                {project.architecture.matrixTitle}
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-strong)]/60 text-[var(--text-muted)]">
                      <th className="py-2.5 pr-4 font-semibold">
                        {project.architecture.matrixColumns[0]}
                      </th>
                      <th className="py-2.5 pr-4 font-semibold">
                        {project.architecture.matrixColumns[1]}
                      </th>
                      <th className="py-2.5 font-semibold">
                        {project.architecture.matrixColumns[2]}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {project.architecture.matrixRows.map((row) => (
                      <tr key={row.key}>
                        <td className="py-3 pr-4 align-top font-mono font-medium text-[var(--text-ink)] whitespace-nowrap">
                          {row.key}
                        </td>
                        <td className="py-3 pr-4 align-top text-[var(--text-ink)]">
                          {row.value}
                        </td>
                        <td className="py-3 align-top text-[var(--text-secondary)]">
                          {row.detail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'boundaries' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {project.boundaries.map((group) => (
              <div
                key={group.title}
                className="flex flex-col gap-4 rounded-xl bg-[var(--bg-muted)]/60 p-5"
              >
                <h4
                  className={`text-sm font-semibold ${
                    group.tone === 'dont'
                      ? 'text-[#991B1B]'
                      : group.tone === 'security'
                        ? 'text-[var(--accent)]'
                        : 'text-[#166534]'
                  }`}
                >
                  {group.title}
                </h4>
                <div className="divide-y divide-[var(--border-hairline)]">
                  {group.items.map((item) => (
                    <div
                      key={item.code + item.label}
                      className="space-y-1 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-baseline gap-2 text-xs">
                        <span className="shrink-0 font-mono font-semibold text-[var(--text-muted)]">
                          {item.code}
                        </span>
                        <span className="font-semibold text-[var(--text-ink)]">
                          {item.label}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'evolution' && (
          <div className="space-y-8">
            {/* Version Timeline */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-[var(--text-ink)]">
                版本演进脉络
              </h4>
              <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {project.evolution.milestones.map((ms) => (
                  <div
                    key={ms.version}
                    className="grid grid-cols-1 gap-2 py-4 md:grid-cols-12 md:gap-6"
                  >
                    <div className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums md:col-span-3">
                      {ms.version}
                    </div>
                    <div className="space-y-1 md:col-span-9">
                      <div className="text-sm font-semibold text-[var(--text-ink)]">
                        {ms.title}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {ms.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Honest Self-Audit Closure Table (if available) */}
            {project.evolution.audits && (
              <div className="space-y-3">
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-[var(--text-ink)]">
                    {project.evolution.audits.heading}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {project.evolution.audits.subheading}
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-strong)]/60 text-[var(--text-muted)]">
                        <th className="py-2.5 pr-4 font-semibold">问题项</th>
                        <th className="py-2.5 pr-4 font-semibold">当时暴露的漂移</th>
                        <th className="py-2.5 pr-4 font-semibold">实际闭环方案</th>
                        <th className="py-2.5 text-right font-semibold">收口版本</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)]">
                      {project.evolution.audits.items.map((item) => (
                        <tr key={item.label}>
                          <td className="py-3 pr-4 align-top font-mono font-medium text-[var(--text-ink)] whitespace-nowrap">
                            {item.label}
                          </td>
                          <td className="py-3 pr-4 align-top text-[var(--text-secondary)]">
                            {item.before}
                          </td>
                          <td className="py-3 pr-4 align-top text-[var(--text-ink)]">
                            {item.after}
                          </td>
                          <td className="py-3 text-right align-top font-mono font-medium text-[#166534] whitespace-nowrap">
                            {item.version}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Quick Start / Copyable API Snippet */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-ink)]">
                    {project.evolution.quickStart.title}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    {project.evolution.quickStart.hint}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--border-strong)] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#166534]" />
                      <span>已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>复制命令</span>
                    </>
                  )}
                </button>
              </div>
              <div className="overflow-x-auto rounded-xl bg-[#111318] p-4 text-[#E2E8F0]">
                <pre className="font-mono text-xs leading-relaxed whitespace-pre">
                  {project.evolution.quickStart.code}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
