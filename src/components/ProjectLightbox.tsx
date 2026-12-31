import React, { useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { StoryFrame } from '../data/projects';

export interface LightboxGalleryState {
  frames: StoryFrame[];
  activeIndex: number;
  projectName: string;
  repoUrl: string;
}

interface ProjectLightboxProps {
  gallery: LightboxGalleryState | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  gallery,
  onChangeIndex,
  onClose,
}) => {
  const total = gallery?.frames.length ?? 0;
  const activeIndex = gallery?.activeIndex ?? 0;
  const activeFrame = gallery ? gallery.frames[activeIndex] ?? gallery.frames[0] : null;

  useEffect(() => {
    if (!gallery) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && total > 1) {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight' && total > 1) {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % total);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gallery, activeIndex, total, onChangeIndex, onClose]);

  if (!gallery || !activeFrame) return null;

  const handlePrev = () => {
    if (total <= 1) return;
    onChangeIndex((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    onChangeIndex((activeIndex + 1) % total);
  };

  const frameNumber = String(activeIndex + 1).padStart(2, '0');
  const totalNumber = String(total).padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-3 text-xs">
          <div className="flex min-w-0 items-center gap-2 text-[var(--text-muted)]">
            <span className="shrink-0 font-mono font-semibold text-[var(--text-ink)]">
              {gallery.projectName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0 font-mono tabular-nums text-[var(--text-ink)]">
              {frameNumber} / {totalNumber}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden truncate font-mono sm:inline">
              {activeFrame.sourcePath}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭大图预览"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-ink)] transition-colors hover:bg-[var(--bg-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden p-3 md:p-5 ${
            activeFrame.tone === 'dark' ? 'bg-[#111216]' : 'bg-[var(--bg-muted)]'
          }`}
        >
          <img
            src={activeFrame.src}
            alt={activeFrame.alt}
            referrerPolicy="no-referrer"
            className="max-h-[64vh] w-auto max-w-full rounded-lg object-contain"
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="上一张实拍截图"
                className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 text-[var(--text-ink)] shadow-sm transition-colors hover:bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="下一张实拍截图"
                className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 text-[var(--text-ink)] shadow-sm transition-colors hover:bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--border-hairline)] px-6 py-4 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                STEP {activeFrame.step}
              </span>
              <span
                id="lightbox-title"
                className="text-sm font-semibold text-[var(--text-ink)]"
              >
                {activeFrame.title}
              </span>
            </div>
            <p className="text-xs font-medium leading-relaxed text-[var(--text-ink)]">
              {activeFrame.insight}
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {activeFrame.caption}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {total > 1 && (
              <div className="hidden items-center gap-1 text-[11px] text-[var(--text-muted)] lg:flex">
                <span className="font-mono">← / →</span>
                <span>切帧</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">ESC</span>
                <span>关闭</span>
              </div>
            )}
            <a
              href={gallery.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              <span>查看 GitHub 仓库</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
