import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  GitBranch,
  Layers,
  LayoutGrid,
  Play,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  DossierTabId,
  ENGINEERING_BETS,
  EvidenceTarget,
  HOME_REPO_URL,
  PUBLIC_PROJECTS,
  PublicProject,
  SPLIT_MERGE_PRINCIPLES,
} from '../data/projects';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  sublabel?: string;
  keywords: string;
  icon: React.ReactNode;
  onExecute: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToStance: () => void;
  onJumpToEvidence: (target: EvidenceTarget) => void;
  onJumpToTheater: (projectId: PublicProject['id']) => void;
  onJumpToDossierTab: (
    projectId: PublicProject['id'],
    tab: DossierTabId
  ) => void;
  onJumpToMethodology: (mode?: 'both' | 'merge' | 'split') => void;
}

const DOSSIER_TAB_META: {
  id: DossierTabId;
  label: string;
  keywords: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'overview',
    label: '概览与指标',
    keywords: 'overview 指标 行数 能力',
    icon: <LayoutGrid className="h-4 w-4 text-[var(--text-muted)]" />,
  },
  {
    id: 'architecture',
    label: '架构与交互',
    keywords: 'architecture ascii 拓扑 协议 路由',
    icon: <Layers className="h-4 w-4 text-[var(--text-muted)]" />,
  },
  {
    id: 'boundaries',
    label: '红绿线与安全',
    keywords: 'boundaries 红线 绿线 禁止区 安全',
    icon: <ShieldAlert className="h-4 w-4 text-[var(--text-muted)]" />,
  },
  {
    id: 'evolution',
    label: '演进与自审',
    keywords: 'evolution 里程碑 审计 audit 命令 quickstart',
    icon: <GitBranch className="h-4 w-4 text-[var(--text-muted)]" />,
  },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onJumpToStance,
  onJumpToEvidence,
  onJumpToTheater,
  onJumpToDossierTab,
  onJumpToMethodology,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const stanceActions: CommandAction[] = [
      {
        id: 'stance-overview',
        group: '取舍立场',
        label: '常见做法 vs 我的选择（对照带）',
        sublabel: '4 组反差选择，回跳主舞台实拍帧或直达档案',
        keywords: '取舍 立场 对比 常见做法 拒绝 赌注 认知',
        icon: <Compass className="h-4 w-4 text-[var(--accent)]" />,
        onExecute: () => onJumpToStance(),
      },
      ...ENGINEERING_BETS.map((bet) => ({
        id: bet.id,
        group: '拒绝清单',
        label: `${bet.index}. ${bet.refusal}`,
        sublabel: `${bet.fact} · ${bet.target.label}`,
        keywords: `拒绝 立场 ${bet.refusal} ${bet.why} ${bet.fact}`,
        icon: <ShieldAlert className="h-4 w-4 text-[var(--text-muted)]" />,
        onExecute: () => onJumpToEvidence(bet.target),
      })),
    ];

    const theaterActions: CommandAction[] = PUBLIC_PROJECTS.map((p) => ({
      id: `theater-${p.id}`,
      group: '案例剧场',
      label: `跳至 ${p.name} 演示舞台`,
      sublabel: p.demoVideo
        ? '7 段连续序列：实拍视频 + 6 帧高清分镜'
        : '6 段连续序列：暖灰柔光高清分镜',
      keywords: `${p.name} ${p.category} ${p.tagline} 视频 演示 截图 theater 轮播`,
      icon: <Play className="h-4 w-4 text-[var(--accent)]" />,
      onExecute: () => onJumpToTheater(p.id),
    }));

    const dossierActions: CommandAction[] = PUBLIC_PROJECTS.flatMap((p) =>
      DOSSIER_TAB_META.map((tab) => ({
        id: `dossier-${p.id}-${tab.id}`,
        group: '工程档案',
        label: `${p.name} · ${tab.label}`,
        sublabel: `${p.versionBadge} · ${p.category}`,
        keywords: `${p.name} ${p.versionBadge} ${tab.label} ${tab.keywords} 档案`,
        icon: tab.icon,
        onExecute: () => onJumpToDossierTab(p.id, tab.id),
      }))
    );

    const methodologyActions: CommandAction[] = [
      {
        id: 'method-both',
        group: '边界接缝',
        label: '边界接缝 · 总览视图',
        sublabel: '2 个公开节点 + 2 个待展开边界节点',
        keywords: '边界接缝 边界 接缝 总览 架构 协议 方法论 分合',
        icon: <Compass className="h-4 w-4 text-[var(--accent)]" />,
        onExecute: () => onJumpToMethodology('both'),
      },
      {
        id: 'method-merge',
        group: '边界接缝',
        label: '看接缝：协议如何串联',
        sublabel: '/v1/chat/completions · ACP · /api/v1 · corpus.jsonl',
        keywords: '接缝 合 串联 协议 acp api corpus',
        icon: <Compass className="h-4 w-4 text-[var(--text-muted)]" />,
        onExecute: () => onJumpToMethodology('merge'),
      },
      {
        id: 'method-split',
        group: '边界接缝',
        label: '看边界：职责为何解耦',
        sublabel: '各守边界、禁止区与独立演进线',
        keywords: '边界 分 解耦 禁止区 独立',
        icon: <Compass className="h-4 w-4 text-[var(--text-muted)]" />,
        onExecute: () => onJumpToMethodology('split'),
      },
      ...SPLIT_MERGE_PRINCIPLES.map((m) => ({
        id: `principle-${m.id}`,
        group: '工程原则',
        label: `${m.index}. ${m.title}`,
        sublabel: m.modeLabel,
        keywords: `${m.modeLabel} ${m.title} ${m.thesis} ${m.targetProjectId}`,
        icon: <Compass className="h-4 w-4 text-[var(--text-muted)]" />,
        onExecute: () => onJumpToDossierTab(m.targetProjectId, m.targetTab),
      })),
    ];

    const systemActions: CommandAction[] = [
      ...PUBLIC_PROJECTS.map((p) => ({
        id: `repo-${p.id}`,
        group: 'GitHub',
        label: `打开 ${p.name} 仓库`,
        sublabel: p.repoShort,
        keywords: `github repo 仓库 源码 ${p.name}`,
        icon: <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />,
        onExecute: () => {
          const link = document.createElement('a');
          link.href = p.repoUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
        },
      })),
      {
        id: 'open-home-github',
        group: 'GitHub',
        label: '打开 oh-my-home 官网仓库',
        sublabel: HOME_REPO_URL,
        keywords: 'github home 官网 源码',
        icon: <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />,
        onExecute: () => {
          const link = document.createElement('a');
          link.href = HOME_REPO_URL;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
        },
      },
    ];

    return [
      ...stanceActions,
      ...theaterActions,
      ...dossierActions,
      ...methodologyActions,
      ...systemActions,
    ];
  }, [
    onJumpToStance,
    onJumpToEvidence,
    onJumpToTheater,
    onJumpToDossierTab,
    onJumpToMethodology,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.sublabel && a.sublabel.toLowerCase().includes(q)) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      onClose();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].onExecute();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-[10vh] backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="快捷命令面板"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索动态剧场、工程档案标签、边界接缝…"
            className="w-full bg-transparent text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭命令面板"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
              未找到匹配项，试试输入“红绿线”、“架构”、“自审”或“分合”。
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.onExecute();
                    onClose();
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                    selected
                      ? 'bg-[var(--accent-soft)] text-[var(--text-ink)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0">{item.icon}</span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-[var(--text-ink)]">
                        {item.label}
                      </div>
                      {item.sublabel && (
                        <div className="truncate text-xs text-[var(--text-muted)]">
                          {item.sublabel}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] text-[var(--text-muted)]">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-muted)]/50 px-4 py-2 text-[11px] text-[var(--text-muted)]">
          <span>↑↓ 选择 · Enter 执行 · ESC 关闭</span>
          <span className="font-mono">⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
};
