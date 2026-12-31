import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Search } from 'lucide-react';
import { PublicProject } from '../data/projects';

interface HeroDualStageProps {
  projects: PublicProject[];
  onOpenPalette: () => void;
  onJumpToDossier: (projectId: PublicProject['id']) => void;
}

const HERO_SLIDE_MS = 3200;

export const HeroDualStage: React.FC<HeroDualStageProps> = ({
  projects,
  onOpenPalette,
  onJumpToDossier,
}) => {
  const cursorProject = projects[0];
  const decodeProject = projects[1];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [decodePaused, setDecodePaused] = useState(false);
  const [decodeIdx, setDecodeIdx] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    video.muted = true;
    void video.play().catch(() => {
      // Some strict browsers defer autoplay until interaction
    });
  }, []);

  useEffect(() => {
    if (decodePaused || !decodeProject) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setDecodeIdx((prev) => (prev + 1) % decodeProject.storyFrames.length);
    }, HERO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [decodePaused, decodeProject]);

  const activeDecodeFrame =
    decodeProject?.storyFrames[decodeIdx] ?? decodeProject?.storyFrames[0];

  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-12 md:px-10 md:pt-14 md:pb-16">
      {/* Compact High-Impact Headline Row */}
      <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            双公开仓库实拍档案 · 无模拟图 · 打开即看
          </p>
          <h1 className="text-[clamp(1.62rem,3.8vw,3.25rem)] leading-[1.2] font-semibold tracking-tight text-[var(--text-ink)]">
            <span className="block">两个真实开源工具，</span>
            <span className="block">一套「分分合合」的工程方法</span>
          </h1>
          <p className="max-w-[58ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
            先集中展示已完整拉取源码、视频、12 张高清截图与自审档案的两个公开仓库。每一屏都直接喂给您真实运行的画面、红绿线边界与可验证的架构取舍。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="#theater"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap shrink-0"
          >
            <span>进入动态剧场</span>
            <ArrowDownRight className="h-4 w-4 shrink-0" />
          </a>
          <a
            href="#methodology"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--border-strong)] whitespace-nowrap shrink-0"
          >
            <span>分合方法论</span>
          </a>
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="打开快捷跳转面板"
            className="inline-flex cursor-pointer items-center gap-1.5 px-2 py-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="font-mono">⌘K</span>
          </button>
        </div>
      </div>

      {/* Dual-Flagship LIVE Stage Right Above the Fold */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
        {/* Left Live Stage: oh-my-cursor Real Looping Video */}
        <article className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#0E1015] text-white">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2 text-xs">
              <span className="font-mono text-sm font-semibold text-white whitespace-nowrap shrink-0">
                {cursorProject.name}
              </span>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                ·
              </span>
              <span className="hidden truncate text-white/70 sm:inline">
                {cursorProject.versionBadge}
              </span>
            </div>
            <span className="shrink-0 text-[11px] text-white/65 whitespace-nowrap">
              实拍视频 · 循环
            </span>
          </div>

          <a
            href="#theater-oh-my-cursor"
            className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#0A0C12]"
            aria-label="跳转至 oh-my-cursor 实拍视频剧场"
          >
            <video
              ref={videoRef}
              src={cursorProject.demoVideo?.src}
              poster={cursorProject.demoVideo?.poster}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="h-full w-full object-contain"
            />
          </a>

          <div className="flex flex-1 flex-col justify-between gap-4 border-t border-white/10 bg-[#12151C] px-4 py-4">
            <p className="text-xs leading-relaxed text-white/80">
              {cursorProject.tagline}。默认仅听 127.0.0.1:38787，6 种模式 + 6 个 ACP 内核 + 独立 Diff 与多终端。
            </p>
            <div className="flex items-center justify-between gap-4 text-xs">
              <button
                type="button"
                onClick={() => onJumpToDossier(cursorProject.id)}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#93C5FD] transition-opacity hover:opacity-80 whitespace-nowrap"
              >
                <span>查看工程档案</span>
                <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
              </button>
              <a
                href={cursorProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-white whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </article>

        {/* Right Live Stage: oh-my-decode-vue 6-Frame Auto-Playing Slides */}
        <article
          className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-ink)]"
          onMouseEnter={() => setDecodePaused(true)}
          onMouseLeave={() => setDecodePaused(false)}
        >
          <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2 text-xs">
              <span className="font-mono text-sm font-semibold text-[var(--text-ink)] whitespace-nowrap shrink-0">
                {decodeProject.name}
              </span>
              <span aria-hidden="true" className="text-[var(--border-strong)]">
                ·
              </span>
              <span className="truncate text-[var(--text-secondary)]">
                {decodeProject.versionBadge}
              </span>
            </div>
            <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)] tabular-nums whitespace-nowrap">
              {String(decodeIdx + 1).padStart(2, '0')} /{' '}
              {String(decodeProject.storyFrames.length).padStart(2, '0')} 帧
            </span>
          </div>

          <a
            href="#theater-oh-my-decode-vue"
            className="relative block aspect-[16/10] w-full overflow-hidden bg-[#111318]"
            aria-label="跳转至 oh-my-decode-vue 动态分镜剧场"
          >
            {/* Segmented top progress bars */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center gap-1 bg-gradient-to-b from-black/55 to-transparent px-3 pt-2.5 pb-4">
              {decodeProject.storyFrames.map((frame, idx) => (
                <div
                  key={frame.id}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
                >
                  <div
                    key={`${frame.id}-${idx === decodeIdx ? 'run' : 'idle'}-${decodePaused}`}
                    className={`h-full w-full rounded-full bg-white ${
                      idx < decodeIdx
                        ? 'scale-x-100'
                        : idx === decodeIdx && !decodePaused
                          ? 'slide-progress-bar'
                          : idx === decodeIdx && decodePaused
                            ? 'scale-x-50 opacity-75'
                            : 'scale-x-0'
                    }`}
                    style={
                      {
                        '--slide-duration': `${HERO_SLIDE_MS}ms`,
                      } as React.CSSProperties
                    }
                  />
                </div>
              ))}
            </div>

            {decodeProject.storyFrames.map((frame, idx) => (
              <img
                key={frame.id}
                src={frame.src}
                alt={frame.alt}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full bg-[#111318] object-contain object-top transition-opacity duration-500 ${
                  idx === decodeIdx
                    ? 'opacity-100'
                    : 'opacity-0 pointer-events-none'
                }`}
              />
            ))}
          </a>

          <div className="flex flex-1 flex-col justify-between gap-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--accent)]">
                <span className="font-mono tabular-nums">
                  {activeDecodeFrame.step}.
                </span>
                <span className="truncate">{activeDecodeFrame.title}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {decodeProject.tagline}。13,205 行生产源码 / 40 个测试文件，严守零 eval、零 as any 与自描述往返出码。
              </p>
            </div>
            <div className="flex items-center justify-between gap-4 text-xs">
              <button
                type="button"
                onClick={() => onJumpToDossier(decodeProject.id)}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-[var(--accent)] transition-opacity hover:opacity-80 whitespace-nowrap"
              >
                <span>查看工程档案</span>
                <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
              </button>
              <a
                href={decodeProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-ink)] whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </article>
      </div>

      {/* Verified Quantitative Proof Strip (Dual-Repo Facts Only) */}
      <div className="mt-10 grid grid-cols-2 gap-y-6 border-y border-[var(--border-hairline)] py-6 lg:grid-cols-4">
        <div className="space-y-1 pr-4 lg:border-r lg:border-[var(--border-hairline)]">
          <div className="font-mono text-2xl font-semibold text-[var(--text-ink)] tabular-nums">
            1 + 12
          </div>
          <div className="text-xs font-medium text-[var(--text-ink)]">
            真实视频与高清实拍图
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            直接内置自公开仓库 main 分支
          </div>
        </div>
        <div className="space-y-1 lg:border-r lg:border-[var(--border-hairline)] lg:px-6">
          <div className="font-mono text-2xl font-semibold text-[var(--text-ink)] tabular-nums">
            6 × 6
          </div>
          <div className="text-xs font-medium text-[var(--text-ink)]">
            编码模式与 ACP 内核
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            oh-my-cursor v3.0.0 协作控制面
          </div>
        </div>
        <div className="space-y-1 pr-4 lg:border-r lg:border-[var(--border-hairline)] lg:px-6">
          <div className="font-mono text-2xl font-semibold text-[var(--text-ink)] tabular-nums">
            13,205
          </div>
          <div className="text-xs font-medium text-[var(--text-ink)]">
            生产源码行数 · 40 单测
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            oh-my-decode-vue v2.11.0 审计口径
          </div>
        </div>
        <div className="space-y-1 lg:pl-6">
          <div className="font-mono text-2xl font-semibold text-[var(--text-ink)] tabular-nums">
            78
          </div>
          <div className="text-xs font-medium text-[var(--text-ink)]">
            公开规划与规范文档
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            41 份 docs + 37 份 roadmap
          </div>
        </div>
      </div>
    </section>
  );
};
