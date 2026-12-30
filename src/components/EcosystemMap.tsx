import React from 'react';
import { ArrowDownRight, ArrowRight, Play } from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface EcosystemMapProps {
  projects: ProjectItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onOpenDemo: (id: string) => void;
}

export const EcosystemMap: React.FC<EcosystemMapProps> = ({
  projects,
  activeId,
  onSelect,
  onOpenDemo,
}) => {
  const byId = (id: string) => projects.find((p) => p.id === id)!;
  const activeProject = byId(activeId) || projects[0];

  const llm = byId('oh-my-llm');
  const cursor = byId('oh-my-cursor');
  const cowork = byId('oh-my-co-work');
  const decodeVue = byId('oh-my-decode-vue');

  const chainNodes = [llm, cursor, cowork];

  return (
    <section
      id="ecosystem"
      className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 py-16 md:px-10 md:py-20"
    >
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            全局脉络
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
            四个项目如何拼成一套本地研发体系
          </h2>
          <p className="max-w-[58ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            点击任一节点查看它的职责位置，并可直接跳转至对应交互演示或详细说明。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Track 1: Local AI Engineering Loop */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 lg:col-span-8">
          <div className="mb-5 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-medium text-[var(--text-ink)]">
              本机 AI 研发闭环线
            </span>
            <span>协议接入 → 单仓执行 → 人机协同</span>
          </div>

          <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
            {chainNodes.map((node, idx) => {
              const selected = node.id === activeProject.id;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(node.id)}
                    aria-pressed={selected}
                    className={`flex flex-1 cursor-pointer flex-col items-start gap-2 rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      selected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span className="tabular-nums">{node.index}.</span>
                      <span>{node.ecosystemRole}</span>
                    </div>
                    <div
                      className={`font-mono text-sm font-semibold whitespace-nowrap ${
                        selected ? 'text-[var(--accent)]' : 'text-[var(--text-ink)]'
                      }`}
                    >
                      {node.name}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {node.tagline}
                    </p>
                  </button>

                  {idx < chainNodes.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center text-[var(--text-muted)]"
                    >
                      <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Track 2: Frontend Low-Code Line */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 lg:col-span-4">
          <div className="mb-5 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-medium text-[var(--text-ink)]">
              前端出码与物料线
            </span>
            <span>独立演进</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(decodeVue.id)}
            aria-pressed={decodeVue.id === activeProject.id}
            className={`flex h-full cursor-pointer flex-col items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              decodeVue.id === activeProject.id
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
            }`}
          >
            <div className="space-y-2 w-full">
              <div className="flex w-full items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span className="tabular-nums">{decodeVue.index}.</span>
                <span>{decodeVue.ecosystemRole}</span>
              </div>
              <div
                className={`font-mono text-sm font-semibold ${
                  decodeVue.id === activeProject.id
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-ink)]'
                }`}
              >
                {decodeVue.name}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {decodeVue.tagline}
              </p>
            </div>
            <div className="font-mono text-[11px] text-[var(--text-muted)]">
              JSON Schema → Vue / WC / HTML
            </div>
          </button>
        </div>
      </div>

      {/* Selected Node Detail Bar */}
      <div className="mt-5 flex flex-col gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-muted)]/60 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-mono font-semibold text-[var(--text-ink)]">
              {activeProject.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.ecosystemRole}</span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.visibilityLabel}</span>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            {activeProject.ecosystemNote}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenDemo(activeProject.id)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-3.5 py-2 text-xs font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
          >
            <Play className="h-3.5 w-3.5" />
            <span>看案例实拍</span>
          </button>
          <a
            href={`#${activeProject.id}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0"
          >
            <span>项目详情</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
