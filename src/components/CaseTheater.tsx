import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import { PublicProject, StoryFrame } from '../data/projects';

interface CaseTheaterProps {
  projects: PublicProject[];
  onOpenGallery: (project: PublicProject, startIndex: number) => void;
  onJumpToDossier: (projectId: PublicProject['id']) => void;
}

const SLIDE_INTERVAL_MS = 4000;

const ProjectTheaterBlock: React.FC<{
  project: PublicProject;
  onOpenGallery: (project: PublicProject, startIndex: number) => void;
  onJumpToDossier: (projectId: PublicProject['id']) => void;
}> = ({ project, onOpenGallery, onJumpToDossier }) => {
  const hasVideo = Boolean(project.demoVideo);
  const [stageMode, setStageMode] = useState<'video' | 'slides'>(
    hasVideo ? 'video' : 'slides'
  );
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frames = project.storyFrames;
  const activeFrame: StoryFrame = frames[activeIdx] ?? frames[0];
  const isSlideAuto = stageMode === 'slides' && !hovered && !manualPaused;

  useEffect(() => {
    if (stageMode !== 'video' || !hasVideo) return;
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    video.muted = true;
    const tryPlay = () => {
      video.muted = true;
      void video.play().catch(() => {
        // Autoplay deferred
      });
    };
    tryPlay();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) tryPlay();
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [stageMode, hasVideo]);

  useEffect(() => {
    if (!isSlideAuto || frames.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % frames.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isSlideAuto, frames.length]);

  const selectFrame = (idx: number) => {
    setActiveIdx(idx);
    if (hasVideo && stageMode === 'video') {
      setStageMode('slides');
    }
  };

  const stepFrame = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + frames.length) % frames.length);
    if (hasVideo && stageMode === 'video') setStageMode('slides');
  };

  return (
    <div
      id={`theater-${project.id}`}
      className="scroll-mt-24 space-y-6 border-t border-[var(--border-hairline)] pt-14 first:border-t-0 first:pt-0"
    >
      {/* Theater Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-mono tabular-nums">{project.index}.</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[var(--accent)]">
              {project.versionBadge}
            </span>
          </div>
          <h3 className="font-mono text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
            {project.name}
          </h3>
          <p className="max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.headlineClaim}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {hasVideo && (
            <div
              role="group"
              aria-label={`${project.name} 演示模式切换`}
              className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-muted)] p-1"
            >
              <button
                type="button"
                onClick={() => setStageMode('video')}
                aria-pressed={stageMode === 'video'}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stageMode === 'video'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
                }`}
              >
                <Film className="h-3.5 w-3.5 shrink-0" />
                <span>实拍演示视频</span>
              </button>
              <button
                type="button"
                onClick={() => setStageMode('slides')}
                aria-pressed={stageMode === 'slides'}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stageMode === 'slides'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
                }`}
              >
                <Images className="h-3.5 w-3.5 shrink-0" />
                <span>6 帧分镜回放</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onJumpToDossier(project.id)}
            className="cursor-pointer text-xs font-medium text-[var(--text-ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] whitespace-nowrap"
          >
            深入工程档案
          </button>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:opacity-80 whitespace-nowrap"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </div>

      {/* Main Theater Stage */}
      <div
        className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#0E1015]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {stageMode === 'video' && project.demoVideo ? (
          <>
            <video
              ref={videoRef}
              src={project.demoVideo.src}
              poster={project.demoVideo.poster}
              autoPlay
              loop
              muted
              playsInline
              controls
              preload="auto"
              className="aspect-[16/10] max-h-[520px] w-full bg-[#0A0C12] object-contain"
            />
            <div className="flex flex-col gap-1 border-t border-white/10 bg-[#12151C] px-5 py-3 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
              <span>{project.demoVideo.label}</span>
              <span className="shrink-0 font-mono text-[11px] text-white/55">
                {project.demoVideo.sourcePath}
              </span>
            </div>
          </>
        ) : (
          <>
            {/* Segmented Progress Bars */}
            <div className="flex items-center gap-1.5 bg-[#0E1015] px-4 pt-3 pb-2">
              {frames.map((frame, idx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`跳到分镜 ${frame.step}：${frame.title}`}
                  className="h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/20"
                >
                  <div
                    key={`${frame.id}-${idx === activeIdx ? 'run' : 'idle'}-${isSlideAuto}`}
                    className={`h-full w-full rounded-full bg-white ${
                      idx < activeIdx
                        ? 'scale-x-100'
                        : idx === activeIdx && isSlideAuto
                          ? 'slide-progress-bar'
                          : idx === activeIdx && !isSlideAuto
                            ? 'scale-x-50 opacity-80'
                            : 'scale-x-0'
                    }`}
                    style={
                      {
                        '--slide-duration': `${SLIDE_INTERVAL_MS}ms`,
                      } as React.CSSProperties
                    }
                  />
                </button>
              ))}
            </div>

            {/* Slide Frame Canvas (zero edge slicing, zero overlaid text covering real UI) */}
            <div className="relative h-[300px] w-full overflow-hidden bg-[#0E1015] sm:h-[400px] md:h-[460px] lg:h-[500px]">
              <button
                type="button"
                onClick={() => onOpenGallery(project, activeIdx)}
                className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                aria-label={`放大查看 ${project.name}：${activeFrame.title}`}
              >
                {frames.map((frame, idx) => (
                  <img
                    key={frame.id}
                    src={frame.src}
                    alt={frame.alt}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full bg-[#0E1015] object-contain p-2 transition-opacity duration-500 ${
                      idx === activeIdx
                        ? 'opacity-100'
                        : 'opacity-0 pointer-events-none'
                    }`}
                  />
                ))}

                <span className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-black/75 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>查看高清原图</span>
                </span>
              </button>
            </div>

            {/* Clean Caption Bar Below Screenshot */}
            <div className="flex flex-col gap-1.5 border-t border-white/10 bg-[#14171F] px-5 py-3.5 text-white md:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/70">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-semibold text-[#93C5FD] tabular-nums">
                    {activeFrame.step} / {String(frames.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-white/95">
                    {activeFrame.title}
                  </span>
                </div>
                <span className="hidden font-mono text-white/50 sm:inline">
                  {activeFrame.sourcePath}
                </span>
              </div>
              <div className="text-sm font-semibold leading-snug text-white md:text-[15px]">
                {activeFrame.insight}
              </div>
              <p className="text-xs leading-relaxed text-white/75">
                {activeFrame.caption}
              </p>
            </div>

            {/* Playback & Frame Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#12151C] px-4 py-2.5 text-xs text-white/75">
              <span>自动播放高清分镜 · 悬停暂停细看 · 点击原图可左右翻页</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => stepFrame(-1)}
                  aria-label="上一帧"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setManualPaused((p) => !p)}
                  className="inline-flex cursor-pointer items-center gap-1 font-medium text-white hover:text-[#93C5FD] whitespace-nowrap"
                >
                  {manualPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>继续</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>暂停</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => stepFrame(1)}
                  aria-label="下一帧"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* 6-Step Clickable Storyboard Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {frames.map((frame, idx) => {
          const isCurrent = stageMode === 'slides' && idx === activeIdx;
          return (
            <button
              key={frame.id}
              type="button"
              onClick={() => selectFrame(idx)}
              className={`group flex cursor-pointer items-start gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                isCurrent
                  ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div
                className={`aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] ${
                  frame.tone === 'dark' ? 'bg-[#0E1015]' : 'bg-[var(--bg-muted)]'
                }`}
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div
                  className={`truncate text-xs font-semibold ${
                    isCurrent ? 'text-[var(--accent)]' : 'text-[var(--text-ink)]'
                  }`}
                >
                  <span className="font-mono tabular-nums">{frame.step}.</span>{' '}
                  {frame.title}
                </div>
                <p className="line-clamp-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {frame.insight}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const CaseTheater: React.FC<CaseTheaterProps> = ({
  projects,
  onOpenGallery,
  onJumpToDossier,
}) => {
  return (
    <section
      id="theater"
      className="mx-auto max-w-[1200px] scroll-mt-20 px-6 py-16 md:px-10 md:py-20"
    >
      <div className="mb-12 space-y-2">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          案例示范剧场 · 全程实拍
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
          按真实使用动线，把两个产品的闭环完整演一遍
        </h2>
        <p className="max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)]">
          不放概念图，也不放模拟界面。点击任一分镜可在主舞台直接回放或放大查看无损原图，每一步都标注了背后的设计取舍。
        </p>
      </div>

      <div className="space-y-20">
        {projects.map((project) => (
          <ProjectTheaterBlock
            key={project.id}
            project={project}
            onOpenGallery={onOpenGallery}
            onJumpToDossier={onJumpToDossier}
          />
        ))}
      </div>
    </section>
  );
};
