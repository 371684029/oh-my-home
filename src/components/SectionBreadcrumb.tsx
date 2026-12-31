import React, { useEffect, useState } from 'react';

export interface BreadcrumbItem {
  id: string;
  label: string;
  index?: string;
}

interface SectionBreadcrumbProps {
  items: BreadcrumbItem[];
}

export const SectionBreadcrumb: React.FC<SectionBreadcrumbProps> = ({
  items,
}) => {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    if (typeof window === 'undefined' || !items.length) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const updateActive = () => {
      const probeY = window.scrollY + window.innerHeight * 0.34;
      let current = items[0].id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probeY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [items]);

  return (
    <aside
      aria-label="页面章节导览"
      className="fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 xl:block 2xl:right-6"
    >
      <nav className="flex flex-col items-end gap-2.5 border-r border-[var(--border-hairline)] pr-3">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById(item.id)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              aria-current={isActive ? 'location' : undefined}
              className={`group flex items-center gap-1.5 text-[11px] leading-none transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isActive
                  ? 'font-semibold text-[var(--accent)]'
                  : 'font-medium text-[var(--text-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              {item.index && (
                <span className="font-mono text-[10px] opacity-75 tabular-nums">
                  {item.index}
                </span>
              )}
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
};
