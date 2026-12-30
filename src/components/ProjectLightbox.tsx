import React, { useEffect } from 'react';
import { ArrowUpRight, Lock, X } from 'lucide-react';

export interface LightboxPayload {
  src: string;
  alt: string;
  title: string;
  caption: string;
  projectName: string;
  repoUrl: string;
  visibility: 'public' | 'private';
  tone: 'light' | 'dark';
}

interface ProjectLightboxProps {
  shot: LightboxPayload | null;
  onClose: () => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  shot,
  onClose,
}) => {
  useEffect(() => {
    if (!shot) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [shot, onClose]);

  if (!shot) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭大图预览"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 text-[var(--text-ink)] shadow-sm transition-colors hover:bg-[var(--bg-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <X className="h-4 w-4" />
        </button>

        <div
          className={`flex max-h-[72vh] items-center justify-center overflow-auto ${
            shot.tone === 'dark' ? 'bg-[#121316]' : 'bg-[var(--bg-muted)]'
          }`}
        >
          <img
            src={shot.src}
            alt={shot.alt}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto object-contain"
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--border-hairline)] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5 pr-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="font-mono font-semibold text-[var(--text-ink)]">
                {shot.projectName}
              </span>
              <span aria-hidden="true">·</span>
              <span id="lightbox-title" className="font-medium text-[var(--text-ink)]">
                {shot.title}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {shot.caption}
            </p>
          </div>

          <a
            href={shot.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 whitespace-nowrap"
          >
            {shot.visibility === 'private' && (
              <Lock className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>
              {shot.visibility === 'private' ? '私有仓库' : '查看 GitHub'}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
};
