import React, { useState } from 'react';
import { ArrowUpRight, Lock, Maximize2 } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { LightboxPayload } from './ProjectLightbox';

interface ProjectSectionProps {
  project: ProjectItem;
  reversed?: boolean;
  highlighted?: boolean;
  onInspect: (shot: LightboxPayload) => void;
}

export const ProjectSection: React.FC<ProjectSectionProps> = ({
  project,
  reversed = false,
  highlighted = false,
  onInspect,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      id={project.id}
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-16 md:py-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Visual Plate */}
        <div
          className={`flex flex-col lg:col-span-5 ${
            reversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <button
            type="button"
            onClick={() =>
              onInspect({
                src: project.image,
                alt: project.imageAlt,
                title: project.category,
                caption: project.tagline,
                projectName: project.name,
                repoUrl: project.repoUrl,
                visibility: project.visibility,
                tone: project.plateTone,
              })
            }
            className={`group relative flex h-full min-h-[280px] w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] text-left transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
              project.plateTone === 'dark'
                ? 'bg-[#141416]'
                : 'bg-[var(--bg-muted)]'
            }`}
            aria-label={`放大查看 ${project.name} 项目图示`}
          >
            {imageError ? (
              <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center p-8 text-center">
                <span
                  className={`font-mono text-lg font-medium ${
                    project.plateTone === 'dark'
                      ? 'text-white/90'
                      : 'text-[var(--text-ink)]'
                  }`}
                >
                  {project.name}
                </span>
                <span
                  className={`mt-2 text-xs ${
                    project.plateTone === 'dark'
                      ? 'text-white/60'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  {project.category}
                </span>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full flex-1 object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            )}

            <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg bg-[#141413]/80 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
              <span>放大查看</span>
            </span>
          </button>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="tabular-nums">
              图 {project.index} · {project.category}
            </span>
            <span className="font-mono">
              {project.stackHighlights.slice(0, 3).join(' / ')}
            </span>
          </div>
        </div>

        {/* Content Column */}
        <div
          className={`flex flex-col justify-between gap-8 lg:col-span-7 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="space-y-6">
            {/* Header */}
            <header className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="tabular-nums">{project.index}.</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      project.visibility === 'public'
                        ? 'font-medium text-[var(--accent)]'
                        : 'font-medium text-[var(--text-secondary)]'
                    }
                  >
                    {project.visibilityLabel}
                  </span>
                  {project.versionNote && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{project.versionNote}</span>
                    </>
                  )}
                </div>
              </div>

              <h2 className="font-mono text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
                {project.name}
              </h2>
              <p className="text-base font-medium text-[var(--text-ink)] md:text-lg">
                {project.tagline}
              </p>
              <p className="max-w-[65ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>
            </header>

            {/* Problem & Audience */}
            <div className="grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-[var(--text-muted)]">
                  解决什么问题
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-ink)]">
                  {project.problemAndAudience.problem}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-[var(--text-muted)]">
                  面向谁使用
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-ink)]">
                  {project.problemAndAudience.audience}
                </p>
              </div>
            </div>

            {/* Landed Capabilities */}
            <div className="space-y-3 border-t border-[var(--border-hairline)] pt-6">
              <h3 className="text-xs font-semibold text-[var(--text-muted)]">
                已落地能力
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-ink)]">
                {project.capabilities.map((capability, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1 shrink-0 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Trade-Offs Card */}
            <div
              className={`rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors ${
                highlighted ? 'tradeoff-pulse border-[var(--accent)]' : ''
              }`}
            >
              <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-[var(--text-muted)]">
                <span>关键架构取舍</span>
                <span className="font-normal">为什么这样做</span>
              </div>
              <div className="divide-y divide-[var(--border-hairline)]">
                {project.tradeOffs.map((item) => (
                  <div key={item.topic} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline gap-2 text-sm">
                      <span className="font-medium text-[var(--text-muted)] text-xs">
                        {item.topic}
                      </span>
                      <span className="font-medium text-[var(--text-ink)]">
                        {item.choice}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tech Form + Repo Link */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  技术形态
                </div>
                <div className="text-sm text-[var(--text-ink)]">
                  {project.techForm}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  主要技术要素
                </div>
                <div className="font-mono text-xs leading-6 text-[var(--text-secondary)]">
                  {project.stackHighlights.join(' · ')}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
              >
                <span className="font-mono">
                  github.com/371684029/{project.name}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              {project.visibility === 'private' ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  <span>私有仓库 · 需授权访问</span>
                </span>
              ) : (
                <span className="text-xs text-[var(--text-muted)]">
                  公开仓库 · 可直接查阅源码
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
