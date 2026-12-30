import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Lock, Maximize2, Pause, Play } from 'lucide-react';
import { GalleryShot, ProjectItem } from '../data/projects';
import { CoWorkScene, LlmProxyScene } from './DemoScenes';

interface CaseShowcaseProps {
  projects: ProjectItem[];
  onZoomShot: (shot: {
    src: string;
    alt: string;
    title: string;
    caption: string;
    repoUrl: string;
    projectName: string;
    visibility: 'public' | 'private';
    tone: 'light' | 'dark';
  }) => void;
}

const SLIDE_DURATION_MS = 3800;
const SCENE_DURATION_MS = 3400;

const SCENE_STEPS: Record<
  string,
  { label: string; insight: string }[]
> = {
  'oh-my-co-work': [
    {
      label: '01 选群模板开聊',
      insight: '把重复研发动作沉淀为模板，减少每次临时拼命令的失误。',
    },
    {
      label: '02 PTY 终端原地确认',
      insight: '交互式脚本走真实 PTY，不跳出工作台即可响应 [Y/n] 并留痕。',
    },
    {
      label: '03 pending 节点人工把关',
      insight: '自动化推进重复步骤，关键动作（通知/预览/发布）永远留给人拍板。',
    },
    {
      label: '04 查看台账 · 从这里继续',
      insight: '每一步沉淀 Markdown 台账，支持克隆节点与断点续跑。',
    },
  ],
  'oh-my-llm': [
    {
      label: '01 统一 /v1/chat/completions 入口',
      insight: '一处配置多工具共用，避免每个客户端各写一套适配器。',
    },
    {
      label: '02 按模型前缀动态分流',
      insight: '对调用方完全透明，换后端只需改一个 model 前缀。',
    },
    {
      label: '03 并发打满排队保护',
      insight: '有界排队 + 超时返回繁忙，保护脆弱的本机 CLI 进程不被打崩。',
    },
    {
      label: '04 SSE 流式透传与健康日志',
      insight: '纯 Node.js 原生零额外依赖，异常时一眼定位到具体后端。',
    },
  ],
};

function useAutoCycle(length: number, intervalMs: number, paused: boolean) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (paused || length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [length, intervalMs, paused]);

  return [index, setIndex] as const;
}

/**
 * Keynote-style auto-playing motion slide deck:
 * - Animated progress bars across the top
 * - Subtle Ken Burns slow motion pan/zoom
 * - High-contrast bottom scrim with headline + cognitive takeaway
 * - All frames also remain accessible directly underneath
 */
const MotionSlideDeck: React.FC<{
  project: ProjectItem;
  shots: GalleryShot[];
  onZoomShot: CaseShowcaseProps['onZoomShot'];
}> = ({ project, shots, onZoomShot }) => {
  const [hovered, setHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const isPaused = hovered || manualPaused;
  const [activeIdx, setActiveIdx] = useAutoCycle(
    shots.length,
    SLIDE_DURATION_MS,
    isPaused
  );
  const activeShot = shots[activeIdx] || shots[0];

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Animated Video-like Slide Stage */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#111318]">
        {/* Top Segmented Story Progress Bars */}
        <div className="flex items-center gap-1.5 bg-[#111318]/90 px-4 pt-3 pb-2">
          {shots.map((shot, idx) => (
            <button
              key={shot.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`跳到第 ${idx + 1} 帧：${shot.title}`}
              className="h-1 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/20"
            >
              <div
                key={`${idx}-${activeIdx === idx ? 'run' : 'idle'}-${isPaused}`}
                className={`h-full w-full rounded-full bg-white ${
                  idx < activeIdx
                    ? 'scale-x-100'
                    : idx === activeIdx && !isPaused
                      ? 'slide-progress-bar'
                      : idx === activeIdx && isPaused
                        ? 'scale-x-50 opacity-75'
                        : 'scale-x-0'
                }`}
                style={
                  {
                    '--slide-duration': `${SLIDE_DURATION_MS}ms`,
                  } as React.CSSProperties
                }
              />
            </button>
          ))}
        </div>

        {/* Motion Canvas with Measured Bottom Scrim */}
        <button
          type="button"
          onClick={() =>
            onZoomShot({
              src: activeShot.src,
              alt: activeShot.alt,
              title: activeShot.title,
              caption: activeShot.caption,
              repoUrl: project.repoUrl,
              projectName: project.name,
              visibility: project.visibility,
              tone: activeShot.tone,
            })
          }
          className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
          aria-label={`放大查看 ${project.name}：${activeShot.title}`}
        >
          {shots.map((shot, idx) => (
            <img
              key={shot.title}
              src={shot.src}
              alt={shot.alt}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full bg-[#111318] object-contain object-top transition-opacity duration-700 ease-out ${
                idx === activeIdx
                  ? `opacity-100 ${!isPaused ? 'ken-burns-active' : ''}`
                  : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}

          {/* Scrim for high-contrast cognitive punchline */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-5 pt-14 pb-5 text-white md:px-7">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[11px] text-white/80">
                <span className="font-mono font-semibold tabular-nums">
                  0{activeIdx + 1} / 0{shots.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeShot.title}</span>
              </div>
              <div className="max-w-[44ch] text-base font-semibold leading-snug tracking-tight md:text-xl">
                {activeShot.insight}
              </div>
              <p className="max-w-[60ch] text-xs leading-relaxed text-white/85">
                {activeShot.caption}
              </p>
            </div>
          </div>

          <span className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
            <span>查看原图</span>
          </span>
        </button>

        {/* Playback Footer Bar */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#111318] px-4 py-2.5 text-xs text-white/75">
          <span>自动播放动态幻灯片 · 悬停暂停细看</span>
          <button
            type="button"
            onClick={() => setManualPaused((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1 font-medium text-white hover:text-[#93C5FD] whitespace-nowrap"
          >
            {manualPaused ? (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>继续播放</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>暂停</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Supporting Strip: All Key Frames Visible */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {shots.map((shot, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={shot.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex cursor-pointer flex-col gap-1.5 rounded-xl border p-2 text-left transition-colors ${
                active
                  ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-muted)]/50 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]'
              }`}
            >
              <div
                className={`aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] ${
                  shot.tone === 'dark' ? 'bg-[#121316]' : 'bg-white'
                }`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div
                className={`truncate px-0.5 text-[11px] font-semibold ${
                  active ? 'text-[var(--accent)]' : 'text-[var(--text-ink)]'
                }`}
              >
                0{idx + 1}. {shot.title}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Real looping muted autoplay product video + quick key-frame cards below
 */
const RealVideoShowcase: React.FC<{
  project: ProjectItem;
  videoSrc: string;
  shots: GalleryShot[];
  onZoomShot: CaseShowcaseProps['onZoomShot'];
}> = ({ project, videoSrc, shots, onZoomShot }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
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
        // Autoplay may be deferred until user gesture in strict policies
      });
    };

    tryPlay();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tryPlay();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, [videoSrc]);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#121316]">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={project.image}
          autoPlay
          loop
          muted
          playsInline
          controls
          preload="auto"
          className="aspect-[16/10] w-full bg-[#0A0C12] object-contain"
        />
        <div className="flex flex-col gap-1 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span className="font-medium text-[var(--text-ink)]">
            仓库实拍循环演示视频（静音自动播放）· 六模式对话与多路由回看
          </span>
          <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
            docs/color-refresh-desktop.webm
          </span>
        </div>
      </div>

      {/* 4 Real Keyframes with Cognitive One-Liners */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {shots.map((shot, idx) => (
          <button
            key={shot.title}
            type="button"
            onClick={() =>
              onZoomShot({
                src: shot.src,
                alt: shot.alt,
                title: shot.title,
                caption: shot.caption,
                repoUrl: project.repoUrl,
                projectName: project.name,
                visibility: project.visibility,
                tone: shot.tone,
              })
            }
            className="group flex cursor-pointer flex-col gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 text-left transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[#121316]">
              <img
                src={shot.src}
                alt={shot.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="space-y-0.5 px-0.5">
              <div className="text-xs font-semibold text-[var(--text-ink)]">
                0{idx + 1}. {shot.title}
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                {shot.insight}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * Animated interactive workflow card with progress bars + cognitive takeaway line
 */
const LiveSceneCard: React.FC<{
  project: ProjectItem;
  renderScene: (step: number, setStep: (i: number) => void) => React.ReactNode;
}> = ({ project, renderScene }) => {
  const steps = SCENE_STEPS[project.id] || [];
  const [hovered, setHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const isPaused = hovered || manualPaused;
  const [step, setStep] = useAutoCycle(
    steps.length,
    SCENE_DURATION_MS,
    isPaused
  );
  const activeStep = steps[step] || steps[0];

  return (
    <div
      className="space-y-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Animated Scenario Frame */}
      {renderScene(step, setStep)}

      {/* Cognitive Takeaway Bar Synced to Current Animated Step */}
      <div className="flex flex-col gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-baseline gap-2 text-xs">
          <span className="font-mono font-semibold text-[var(--accent)] tabular-nums">
            0{step + 1} / 0{steps.length}
          </span>
          <span className="font-semibold text-[var(--text-ink)]">
            {activeStep?.label.replace(/^\d+\s*/, '')}
          </span>
          <span aria-hidden="true" className="text-[var(--text-muted)]">
            —
          </span>
          <span className="text-[var(--text-secondary)]">
            {activeStep?.insight}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setManualPaused((p) => !p)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-ink)] whitespace-nowrap"
        >
          {manualPaused ? (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>继续演练</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>自动演练中</span>
            </>
          )}
        </button>
      </div>

      {/* Animated Progress Stepper Strip */}
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {steps.map((item, idx) => {
          const active = idx === step;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setStep(idx)}
              className="cursor-pointer space-y-1.5 text-left"
            >
              <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-muted-hover)]">
                <div
                  key={`${idx}-${active ? 'run' : 'idle'}-${isPaused}`}
                  className={`h-full w-full rounded-full bg-[var(--accent)] ${
                    idx < step
                      ? 'scale-x-100'
                      : active && !isPaused
                        ? 'slide-progress-bar'
                        : active && isPaused
                          ? 'scale-x-50 opacity-75'
                          : 'scale-x-0'
                  }`}
                  style={
                    {
                      '--slide-duration': `${SCENE_DURATION_MS}ms`,
                    } as React.CSSProperties
                  }
                />
              </div>
              <div
                className={`truncate text-[11px] font-medium transition-colors ${
                  active ? 'text-[var(--text-ink)]' : 'text-[var(--text-muted)]'
                }`}
              >
                {item.label}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const CaseShowcase: React.FC<CaseShowcaseProps> = ({
  projects,
  onZoomShot,
}) => {
  return (
    <section
      id="showcase"
      className="mx-auto max-w-[1200px] scroll-mt-20 px-6 py-16 md:px-10 md:py-20"
    >
      <div className="mb-12 space-y-2">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          动态视频与幻灯片案例 · 无需点击，打开即看
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
          用动态案例直接讲清项目价值与设计认知
        </h2>
        <p className="max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)]">
          第一原则：用最低阅读成本把项目、取舍与方法论直接呈现在眼前。oh-my-cursor 自动播放仓库实拍循环视频；oh-my-decode-vue 采用带认知字幕的动态幻灯片；两个私有项目以实时进度动画演练核心工作流。
        </p>
      </div>

      <div className="space-y-20">
        {projects.map((project) => (
          <div
            key={project.id}
            className="space-y-5 border-t border-[var(--border-hairline)] pt-12 first:border-t-0 first:pt-0"
          >
            {/* Header Strip */}
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono tabular-nums">{project.index}.</span>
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
                </div>
                <h3 className="font-mono text-xl font-semibold tracking-tight text-[var(--text-ink)] md:text-2xl">
                  {project.name}
                </h3>
                <p className="text-sm text-[var(--text-ink)]">
                  {project.tagline}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {project.sourceBadge}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <a
                  href={`#${project.id}`}
                  className="text-xs font-medium text-[var(--text-secondary)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors hover:text-[var(--text-ink)] hover:decoration-[var(--text-ink)] whitespace-nowrap"
                >
                  查看能力与取舍
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:opacity-80 whitespace-nowrap"
                >
                  {project.visibility === 'private' && (
                    <Lock className="h-3 w-3 shrink-0" />
                  )}
                  <span>
                    {project.visibility === 'private' ? '私有仓库' : 'GitHub'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* Dynamic Case Payload */}
            {project.demoVideo && project.galleryShots ? (
              <RealVideoShowcase
                project={project}
                videoSrc={project.demoVideo}
                shots={project.galleryShots}
                onZoomShot={onZoomShot}
              />
            ) : project.galleryShots && project.galleryShots.length > 0 ? (
              <MotionSlideDeck
                project={project}
                shots={project.galleryShots}
                onZoomShot={onZoomShot}
              />
            ) : project.id === 'oh-my-co-work' ? (
              <LiveSceneCard
                project={project}
                renderScene={(step, setStep) => (
                  <CoWorkScene stepIndex={step} onSelectStep={setStep} />
                )}
              />
            ) : (
              <LiveSceneCard
                project={project}
                renderScene={(step, setStep) => (
                  <LlmProxyScene stepIndex={step} onSelectStep={setStep} />
                )}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
