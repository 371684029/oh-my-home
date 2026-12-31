import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, Link2, Scissors } from 'lucide-react';
import {
  DossierTabId,
  PublicProject,
  SPLIT_MERGE_EDGES,
  SPLIT_MERGE_NODES,
  SPLIT_MERGE_PRINCIPLES,
  SplitMergeNode,
} from '../data/projects';

export type MethodologyViewMode = 'both' | 'merge' | 'split';

interface SplitMergeMethodologyProps {
  mode: MethodologyViewMode;
  onChangeMode: (mode: MethodologyViewMode) => void;
  onJumpToDossierTab: (
    projectId: PublicProject['id'],
    tab: DossierTabId
  ) => void;
}

export const SplitMergeMethodology: React.FC<SplitMergeMethodologyProps> = ({
  mode,
  onChangeMode,
  onJumpToDossierTab,
}) => {
  const [activeNodeId, setActiveNodeId] =
    useState<SplitMergeNode['id']>('oh-my-cursor');

  const activeNode =
    SPLIT_MERGE_NODES.find((n) => n.id === activeNodeId) ?? SPLIT_MERGE_NODES[1];
  const agentNodes = SPLIT_MERGE_NODES.filter((n) => n.track === 'agent-chain');
  const frontendNode = SPLIT_MERGE_NODES.find(
    (n) => n.track === 'frontend-line'
  )!;

  const isMergeHighlighted = mode === 'merge' || mode === 'both';

  const renderNodeCard = (node: SplitMergeNode) => {
    const isPublic = node.status === 'public';
    const isSelected = activeNodeId === node.id;

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setActiveNodeId(node.id)}
        className={`flex h-full w-full cursor-pointer flex-col justify-between gap-3 rounded-xl p-4 text-left transition-all ${
          isPublic
            ? isSelected
              ? 'border border-[var(--accent)] bg-[var(--bg-surface)] shadow-xs'
              : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)]'
            : isSelected
              ? 'border border-dashed border-[var(--accent)] bg-[var(--bg-muted)]/90'
              : 'border border-dashed border-[var(--border-strong)] bg-[var(--bg-muted)]/60 hover:bg-[var(--bg-muted)]'
        }`}
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
            <span className="truncate">{node.role}</span>
            <span
              className={`shrink-0 font-medium ${
                isPublic ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
              }`}
            >
              {isPublic ? '已公开展示' : '暂未展开'}
            </span>
          </div>
          <div
            className={`font-mono text-sm font-semibold ${
              isPublic
                ? 'text-[var(--text-ink)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {node.name}
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {node.oneLiner}
          </p>
        </div>

        {mode === 'split' ? (
          <div className="border-t border-[var(--border-hairline)] pt-2.5 text-[11px] leading-relaxed text-[#991B1B]">
            边界红线：{node.refuses}
          </div>
        ) : (
          <div className="border-t border-[var(--border-hairline)] pt-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            {node.seamLabel.includes('：') ? (
              <div className="flex flex-wrap items-baseline gap-x-1 gap-y-0.5">
                <span className="whitespace-nowrap shrink-0">
                  {node.seamLabel.split('：')[0]}：
                </span>
                <span className="font-mono break-all sm:break-normal">
                  {node.seamLabel.split('：').slice(1).join('：')}
                </span>
              </div>
            ) : (
              <span className="font-mono">{node.seamLabel}</span>
            )}
          </div>
        )}
      </button>
    );
  };

  return (
    <section
      id="methodology"
      className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 py-16 md:px-10 md:py-20"
    >
      {/* Header + Split/Merge Interactive Mode Switcher */}
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            边界接缝 · 四个项目的定位与联系
          </p>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
            不是一个大单体，而是边界清晰的四块积木
          </h2>
          <p className="max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            本版只展开两个公开可验证的仓库，但四套工具始终遵循同一条规律：
            <strong className="font-semibold text-[var(--text-ink)]">
              运行时与职责划清边界，开放协议与自描述产物随时接缝协作
            </strong>
            。切换下方视角，一眼看清接缝与边界。
          </p>
        </div>

        <div
          role="group"
          aria-label="切换边界与接缝观察视角"
          className="flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-[var(--bg-muted)] p-1 sm:inline-flex sm:w-fit sm:shrink-0 sm:flex-nowrap"
        >
          <button
            type="button"
            onClick={() => onChangeMode('both')}
            aria-pressed={mode === 'both'}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === 'both'
                ? 'bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
            }`}
          >
            总览 · 边界与接缝
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('merge')}
            aria-pressed={mode === 'merge'}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === 'merge'
                ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
            }`}
          >
            <Link2 className="h-3.5 w-3.5 shrink-0" />
            <span>看接缝：怎么串联</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('split')}
            aria-pressed={mode === 'split'}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === 'split'
                ? 'bg-[var(--bg-surface)] text-[#991B1B] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
            }`}
          >
            <Scissors className="h-3.5 w-3.5 shrink-0" />
            <span>看边界：为何解耦</span>
          </button>
        </div>
      </div>

      {/* Interactive Split & Merge Relationship Canvas */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Track 1: Agent Execution Chain (3 composable layers) */}
          <div
            className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-colors lg:col-span-8 ${
              mode === 'split'
                ? 'border-dashed border-[#991B1B]/45 bg-[var(--bg-surface)]'
                : mode === 'merge'
                  ? 'border-[var(--accent)]/50 bg-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--text-ink)]">
                轨道 A · 本机 AI 研发闭环（按协议逐层拼接）
              </span>
              <span className="text-[var(--text-muted)]">
                {mode === 'split'
                  ? '虚线墙：层与层之间拒绝越界互吞'
                  : '接缝：OpenAI 兼容接口 → ACP / /api/v1'}
              </span>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {renderNodeCard(agentNodes[0])}
              <div className="flex items-center justify-center py-1 md:py-0">
                <ArrowRight
                  className={`h-4 w-4 rotate-90 transition-colors md:rotate-0 ${
                    isMergeHighlighted
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--border-strong)] opacity-45'
                  }`}
                />
              </div>
              {renderNodeCard(agentNodes[1])}
              <div className="flex items-center justify-center py-1 md:py-0">
                <ArrowRight
                  className={`h-4 w-4 rotate-90 transition-colors md:rotate-0 ${
                    isMergeHighlighted
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--border-strong)] opacity-45'
                  }`}
                />
              </div>
              {renderNodeCard(agentNodes[2])}
            </div>
          </div>

          {/* Track 2: Independent Frontend Codegen Line */}
          <div
            className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-colors lg:col-span-4 ${
              mode === 'split'
                ? 'border-dashed border-[#991B1B]/60 bg-[var(--bg-surface)]'
                : mode === 'merge'
                  ? 'border-[var(--accent)]/50 bg-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--text-ink)]">
                轨道 B · 前端出码线
              </span>
              <span
                className={
                  mode === 'merge'
                    ? 'font-medium text-[var(--accent)]'
                    : 'text-[var(--text-muted)]'
                }
              >
                {mode === 'merge' ? '靠产物跨线对话' : '运行时完全独立'}
              </span>
            </div>

            <div className="flex-1">{renderNodeCard(frontendNode)}</div>
          </div>
        </div>

        {/* Protocol Seam Legend Bar (highlights in Merge / Both) */}
        {isMergeHighlighted && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {SPLIT_MERGE_EDGES.map((edge) => (
              <div
                key={edge.id}
                className={`space-y-1 rounded-xl border px-4 py-3 text-xs ${
                  mode === 'merge'
                    ? 'border-[var(--accent)]/35 bg-[var(--accent-soft)]/50'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-muted)]/40'
                }`}
              >
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                  <span>{edge.kind === 'cross-artifact' ? '跨线互通' : '链路串联'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{edge.protocol}</span>
                </div>
                <p className="leading-relaxed text-[var(--text-secondary)]">
                  {edge.explanation}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Active Node Inspector Bar */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-muted)]/60 p-5 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-sm font-semibold text-[var(--text-ink)]">
                {activeNode.name}
              </span>
              <span aria-hidden="true" className="text-[var(--border-strong)]">
                ·
              </span>
              <span className="text-[var(--text-secondary)]">
                {activeNode.role}
              </span>
              <span aria-hidden="true" className="text-[var(--border-strong)]">
                ·
              </span>
              <span className="text-[var(--text-muted)]">
                {activeNode.positionNote}
              </span>
            </div>
            <div className="flex flex-col gap-1 text-xs md:flex-row md:gap-6">
              <span className="text-[var(--text-ink)]">
                <strong className="font-semibold">它管什么：</strong>
                {activeNode.owns}
              </span>
              <span className="text-[var(--text-secondary)]">
                <strong className="font-semibold text-[#991B1B]">
                  它不管什么：
                </strong>
                {activeNode.refuses}
              </span>
            </div>
          </div>

          {activeNode.status === 'public' && (
            <button
              type="button"
              onClick={() =>
                onJumpToDossierTab(
                  activeNode.id as PublicProject['id'],
                  mode === 'split' ? 'boundaries' : 'architecture'
                )
              }
              className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              <span>
                {mode === 'split' ? '看红绿线边界' : '看架构与接缝'}
              </span>
              <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
            </button>
          )}
        </div>
      </div>

      {/* 4 Decoupled Split-and-Merge Principles */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {SPLIT_MERGE_PRINCIPLES.map((item) => {
          const dimmed =
            (mode === 'merge' && item.mode === 'split') ||
            (mode === 'split' && item.mode === 'merge');
          return (
            <div
              key={item.id}
              className={`flex flex-col justify-between gap-5 rounded-2xl border bg-[var(--bg-surface)] p-6 transition-opacity ${
                dimmed
                  ? 'border-[var(--border-hairline)] opacity-45'
                  : 'border-[var(--border-hairline)]'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono tabular-nums">{item.index}.</span>
                  <span
                    className={`font-medium ${
                      item.mode === 'split'
                        ? 'text-[#991B1B]'
                        : item.mode === 'merge'
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text-ink)]'
                    }`}
                  >
                    {item.modeLabel}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-ink)]">
                  {item.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-[var(--text-ink)]">
                  {item.thesis}
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.evidence}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs">
                <span className="text-[var(--text-muted)]">
                  公开档案印证：
                  <span className="ml-1 font-mono text-[var(--text-ink)]">
                    {item.targetProjectId}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onJumpToDossierTab(item.targetProjectId, item.targetTab)
                  }
                  className="inline-flex cursor-pointer items-center gap-1 font-medium text-[var(--accent)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors hover:decoration-[var(--accent)] whitespace-nowrap"
                >
                  <span>直达对应章节</span>
                  <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
