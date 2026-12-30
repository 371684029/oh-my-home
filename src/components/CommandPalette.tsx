import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Play,
  Search,
  X,
} from 'lucide-react';
import {
  HOME_REPO_URL,
  METHODOLOGY_ITEMS,
  PROJECTS,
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
  onJumpToDemo: (projectId: string) => void;
  onJumpToProject: (projectId: string) => void;
  onJumpToMethodology: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onJumpToDemo,
  onJumpToProject,
  onJumpToMethodology,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const projectDemoActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `demo-${p.id}`,
      group: '案例实拍',
      label: `查看 ${p.name} 案例实拍`,
      sublabel: p.category,
      keywords: `${p.name} ${p.category} ${p.tagline} demo 演示`,
      icon: <Play className="h-4 w-4 text-[var(--accent)]" />,
      onExecute: () => onJumpToDemo(p.id),
    }));

    const projectDetailActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: '项目详情',
      label: p.name,
      sublabel: `${p.visibilityLabel} · ${p.tagline}`,
      keywords: `${p.name} ${p.tagline} ${p.visibilityLabel} 详情 仓库`,
      icon: <Compass className="h-4 w-4 text-[var(--text-muted)]" />,
      onExecute: () => onJumpToProject(p.id),
    }));

    const methodologyActions: CommandAction[] = METHODOLOGY_ITEMS.map((m) => ({
      id: `meth-${m.id}`,
      group: '工程方法论',
      label: `${m.index}. ${m.title}`,
      sublabel: m.summary,
      keywords: `${m.title} ${m.summary} 方法论 原则`,
      icon: <Compass className="h-4 w-4 text-[var(--text-muted)]" />,
      onExecute: onJumpToMethodology,
    }));

    const systemActions: CommandAction[] = [
      {
        id: 'open-github',
        group: '快捷操作',
        label: '打开 oh-my-home GitHub 仓库',
        sublabel: HOME_REPO_URL,
        keywords: 'github repo 仓库 源码',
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
      ...projectDemoActions,
      ...projectDetailActions,
      ...methodologyActions,
      ...systemActions,
    ];
  }, [onJumpToDemo, onJumpToProject, onJumpToMethodology]);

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-[12vh] backdrop-blur-xs"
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
            placeholder="搜索项目、交互演练或工程方法论…"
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

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
              未找到匹配项，试试输入项目名或“方法论”。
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
