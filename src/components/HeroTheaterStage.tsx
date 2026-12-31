import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Search,
} from 'lucide-react';
import { PublicProject } from '../data/projects';

export interface TheaterFocusRequest {
  projectId: PublicProject['id'];
  mode?: 'video' | 'slides';
  frameIndex: number;
  seq: number;
}

interface HeroTheaterStageProps {
  projects: PublicProject[];
  focusRequest?: TheaterFocusRequest | null;
  lightboxOpen: boolean;
  onOpenPalette: () => void;
  onOpenGallery: (project: PublicProject, startIndex: number) => void;
  onJumpToDossier: (
    projectId: PublicProject['id'],
    tab?: 'overview' | 'architecture'
  ) => void;
}

type ReelItem =
  | {
      kind: 'video';
      id: string;
      step: string;
      title: string;
      thumbLabel: string;
      insight: string;
      caption: string;
      sourcePath: string;
      src: string;
      poster: string;
      tone: 'dark' | 'light';
    }
  | {
      kind: 'image';
      id: string;
      frameIndex: number;
      step: string;
      title: string;
      thumbLabel: string;
      insight: string;
      caption: string;
      sourcePath: string;
      src: string;
      alt: string;
      tone: 'dark' | 'light';
    };

const SLIDE_INTERVAL_MS = 5500;
const DISSOLVE_MS = 650;
const STAGE_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

const buildReel = (project: PublicProject): ReelItem[] => {
  const items: ReelItem[] = [];
  const hasVideo = Boolean(project.demoVideo);
  const offset = hasVideo ? 1 : 0;

  if (project.demoVideo) {
    items.push({
      kind: 'video',
      id: `${project.id}-video`,
      step: '01',
      title: '实拍演示视频',
      thumbLabel: '实拍演示',
      insight: project.demoVideo.label,
      caption: '播完自动柔和进入下一帧分镜，点击画面可暂停或继续。',
      sourcePath: project.demoVideo.sourcePath,
      src: project.demoVideo.src,
      poster: project.demoVideo.poster,
      tone: project.tone,
    });
  }

  project.storyFrames.forEach((frame, idx) => {
    items.push({
      kind: 'image',
      id: frame.id,
      frameIndex: idx,
      step: String(idx + 1 + offset).padStart(2, '0'),
      title: frame.title,
      thumbLabel: frame.title,
      insight: frame.insight,
      caption: `${frame.caption}（悬停暂停，点击放大）`,
      sourcePath: frame.sourcePath,
      src: frame.src,
      alt: frame.alt,
      tone: frame.tone,
    });
  });

  return items;
};

interface ProjectStageProps {
  project: PublicProject;
  focusSeq?: number;
  focusReelIndex?: number;
  lightboxOpen: boolean;
  onOpenGallery: (project: PublicProject, startIndex: number) => void;
  onJumpToDossier: (
    projectId: PublicProject['id'],
    tab?: 'overview' | 'architecture'
  ) => void;
}

const ProjectStage: React.FC<ProjectStageProps> = ({
  project,
  focusSeq,
  focusReelIndex,
  lightboxOpen,
  onOpenGallery,
  onJumpToDossier,
}) => {
  const reel = useMemo(() => buildReel(project), [project]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [outgoingIdx, setOutgoingIdx] = useState<number | null>(null);
  const [entering, setEntering] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [progressTick, setProgressTick] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const activeIdxRef = useRef(0);
  const rafOuterRef = useRef<number | null>(null);
  const rafInnerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const inViewRef = useRef(true);

  activeIdxRef.current = activeIdx;
  const currentItem = reel[activeIdx] ?? reel[0];
  const isDarkStage = project.tone === 'dark';
  const totalCount = reel.length;
  const isImageAuto =
    currentItem.kind === 'image' && !hovered && !manualPaused && !lightboxOpen;

  const cancelTimers = useCallback(() => {
    if (rafOuterRef.current !== null) {
      window.cancelAnimationFrame(rafOuterRef.current);
      rafOuterRef.current = null;
    }
    if (rafInnerRef.current !== null) {
      window.cancelAnimationFrame(rafInnerRef.current);
      rafInnerRef.current = null;
    }
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
  }, []);

  const transitionTo = useCallback(
    (nextIdx: number, options?: { pause?: boolean }) => {
      const clamped = ((nextIdx % reel.length) + reel.length) % reel.length;
      if (options?.pause !== undefined) {
        setManualPaused(options.pause);
      }

      const prev = activeIdxRef.current;
      if (prev === clamped) {
        setProgressTick((t) => t + 1);
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      cancelTimers();
      setProgressTick((t) => t + 1);
      if (reel[clamped]?.kind === 'video') {
        setVideoProgress(0);
        const video = videoRef.current;
        if (video) {
          video.currentTime = 0;
        }
      }

      if (prefersReduced) {
        setOutgoingIdx(null);
        setActiveIdx(clamped);
        setEntering(true);
        return;
      }

      setOutgoingIdx(prev);
      setActiveIdx(clamped);
      setEntering(false);

      rafOuterRef.current = window.requestAnimationFrame(() => {
        rafInnerRef.current = window.requestAnimationFrame(() => {
          setEntering(true);
        });
      });

      clearTimerRef.current = window.setTimeout(() => {
        setOutgoingIdx(null);
      }, DISSOLVE_MS + 60);
    },
    [cancelTimers, reel]
  );

  // Clean up on unmount
  useEffect(() => {
    return () => {
      cancelTimers();
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, [cancelTimers]);

  // Robust muted inline autoplay & viewport tracking (handles React muted DOM quirk)
  useEffect(() => {
    const video = videoRef.current;
    const container = stageRef.current;
    if (!video || !container) return;

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tryPlay = () => {
      const curr = reel[activeIdxRef.current];
      if (curr?.kind !== 'video') return;
      if (manualPaused || lightboxOpen || !inViewRef.current || prefersReduced) {
        video.pause();
        return;
      }
      video.muted = true;
      video.defaultMuted = true;
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          // Strict browser policy deferred autoplay until next user gesture
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        inViewRef.current = visible;
        if (visible) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(container);

    const onCanPlay = () => tryPlay();
    const onFirstGesture = () => {
      tryPlay();
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };

    video.addEventListener('canplay', onCanPlay);
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });
    tryPlay();

    return () => {
      observer.disconnect();
      video.removeEventListener('canplay', onCanPlay);
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, [activeIdx, manualPaused, lightboxOpen, reel]);

  // Smoothly track video playback progress while video segment is active
  useEffect(() => {
    const video = videoRef.current;
    if (!video || currentItem.kind !== 'video') return;

    let rafId: number | null = null;
    const syncProgress = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        setVideoProgress(Math.min(1, video.currentTime / video.duration));
      }
      if (!video.paused && !video.ended) {
        rafId = window.requestAnimationFrame(syncProgress);
      }
    };

    const onPlay = () => {
      setVideoPlaying(true);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(syncProgress);
    };
    const onPause = () => {
      setVideoPlaying(false);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
    const onTimeUpdate = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        setVideoProgress(Math.min(1, video.currentTime / video.duration));
      }
    };
    const onEnded = () => {
      setVideoProgress(1);
      setVideoPlaying(false);
      if (!manualPaused && !lightboxOpen && reel.length > 1) {
        transitionTo((activeIdxRef.current + 1) % reel.length);
      }
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    if (!video.paused) onPlay();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
    };
  }, [currentItem.kind, manualPaused, lightboxOpen, reel.length, transitionTo]);

  // Image segment auto-advance (smoothly wraps back to 01 video or frame 01)
  useEffect(() => {
    if (!isImageAuto || reel.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      transitionTo((activeIdxRef.current + 1) % reel.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isImageAuto, activeIdx, progressTick, reel.length, transitionTo]);

  // External focus request from EngineeringStance or CommandPalette
  useEffect(() => {
    if (!focusSeq || focusReelIndex === undefined) return;
    const clamped = Math.max(0, Math.min(reel.length - 1, focusReelIndex));
    const isVideoTarget = reel[clamped]?.kind === 'video';
    transitionTo(clamped, { pause: !isVideoTarget });

    setIsPulsing(false);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    const raf = window.requestAnimationFrame(() => setIsPulsing(true));
    pulseTimerRef.current = window.setTimeout(() => {
      setIsPulsing(false);
    }, 1900);

    return () => window.cancelAnimationFrame(raf);
  }, [focusSeq, focusReelIndex, reel, transitionTo]);

  const handleTogglePlayPause = () => {
    if (currentItem.kind === 'video') {
      const video = videoRef.current;
      if (!video) return;
      if (manualPaused || video.paused) {
        setManualPaused(false);
        video.muted = true;
        void video.play().catch(() => {
          // Ignore blocked play promise
        });
      } else {
        setManualPaused(true);
        video.pause();
      }
      return;
    }
    setManualPaused((p) => !p);
  };

  const getLayerVisuals = (idx: number): {
    className: string;
    style: React.CSSProperties;
  } => {
    const isActive = idx === activeIdx;
    const isOutgoing = idx === outgoingIdx;

    if (isActive) {
      if (outgoingIdx !== null && !entering) {
        return {
          className: 'z-[2] opacity-0 scale-[1.01]',
          style: { transition: 'none' },
        };
      }
      if (outgoingIdx !== null && entering) {
        return {
          className: 'z-[2] opacity-100 scale-100',
          style: {
            transition: `opacity ${DISSOLVE_MS}ms ${STAGE_EASING}, transform ${DISSOLVE_MS}ms ${STAGE_EASING}`,
          },
        };
      }
      return {
        className: 'z-[2] opacity-100 scale-100',
        style: { transition: 'none' },
      };
    }

    if (isOutgoing) {
      return {
        className: 'z-[1] opacity-100 scale-100 pointer-events-none',
        style: { transition: 'none' },
      };
    }

    return {
      className: 'z-0 opacity-0 scale-100 pointer-events-none',
      style: { transition: 'none' },
    };
  };

  const chromeClass = isDarkStage
    ? 'bg-[#151821] text-white border-white/10'
    : 'bg-[#FFFFFF] text-[var(--text-ink)] border-[var(--border-hairline)]';

  const stageOuterClass = isDarkStage
    ? 'border-[#252A36] bg-[#12141A]'
    : 'border-[var(--border-hairline)] bg-[#EAEAE4]';

  const isPausedUI =
    currentItem.kind === 'video' ? manualPaused || !videoPlaying : manualPaused;

  return (
    <article
      id={`stage-${project.id}`}
      ref={stageRef}
      className="scroll-mt-24 space-y-3"
    >
      {/* Clean Project Header Row (Zero Tabs) */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-mono font-medium tabular-nums">
              {project.index}.
            </span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[var(--accent)]">
              {project.versionBadge}
            </span>
          </div>
          <h2 className="font-mono text-xl font-semibold tracking-tight text-[var(--text-ink)] md:text-2xl">
            {project.name}
          </h2>
        </div>
        <p className="max-w-[54ch] text-xs leading-relaxed text-[var(--text-secondary)] md:text-right">
          {project.headlineClaim}
        </p>
      </div>

      {/* Unified Double-Buffered Stage Card */}
      <div
        className={`overflow-hidden rounded-2xl border ${stageOuterClass} ${
          isPulsing ? 'tradeoff-pulse' : ''
        }`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onKeyDown={(e) => {
          if (lightboxOpen) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            transitionTo(activeIdx - 1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            transitionTo(activeIdx + 1);
          }
        }}
      >
        {/* Minimal Stage Toolbar (Identity left, unified playback right — zero mode tabs) */}
        <div
          className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 md:px-5 ${chromeClass}`}
        >
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <span
              className={`font-mono font-semibold tabular-nums shrink-0 ${
                isDarkStage ? 'text-[#93C5FD]' : 'text-[var(--accent)]'
              }`}
            >
              {currentItem.step} / {String(totalCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="opacity-35 shrink-0">
              ·
            </span>
            <span
              className={`truncate font-medium ${
                isDarkStage ? 'text-white/90' : 'text-[var(--text-ink)]'
              }`}
            >
              {currentItem.title}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => transitionTo(activeIdx - 1)}
              aria-label={`切换到 ${project.name} 上一帧`}
              className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors ${
                isDarkStage
                  ? 'text-white/70 hover:bg-white/10 hover:text-white'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleTogglePlayPause}
              className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isDarkStage
                  ? 'text-white/85 hover:bg-white/10 hover:text-white'
                  : 'text-[var(--text-ink)] hover:bg-[var(--bg-muted)]'
              }`}
            >
              {isPausedUI ? (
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
              onClick={() => transitionTo(activeIdx + 1)}
              aria-label={`切换到 ${project.name} 下一帧`}
              className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors ${
                isDarkStage
                  ? 'text-white/70 hover:bg-white/10 hover:text-white'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dedicated Outer Progress Rail (NEVER overlays screenshots or video UI) */}
        <div
          className={`flex items-center gap-1.5 px-4 py-2 md:px-5 ${
            isDarkStage ? 'bg-[#12141A]' : 'bg-[#EAEAE4]'
          }`}
        >
          {reel.map((item, idx) => {
            const isPast = idx < activeIdx;
            const isCurr = idx === activeIdx;
            const fillColor = isDarkStage
              ? 'bg-[#93C5FD]/85'
              : 'bg-[var(--accent)]/75';
            const trackColor = isDarkStage
              ? 'bg-white/15'
              : 'bg-[#141413]/12';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => transitionTo(idx)}
                aria-label={`跳到 ${project.name} 第 ${item.step} 项：${item.title}`}
                className={`h-1 flex-1 cursor-pointer overflow-hidden rounded-full ${trackColor}`}
              >
                {item.kind === 'video' && isCurr ? (
                  <div
                    className={`h-full w-full rounded-full ${fillColor}`}
                    style={{
                      transformOrigin: 'left center',
                      transform: `scaleX(${Math.max(0.02, videoProgress)})`,
                    }}
                  />
                ) : (
                  <div
                    key={`${item.id}-${isCurr ? 'active' : 'idle'}-${isImageAuto}-${progressTick}`}
                    className={`h-full w-full rounded-full ${fillColor} ${
                      isPast
                        ? 'scale-x-100'
                        : isCurr && isImageAuto
                          ? 'slide-progress-bar'
                          : isCurr && !isImageAuto
                            ? 'scale-x-50 opacity-75'
                            : 'scale-x-0'
                    }`}
                    style={
                      {
                        '--slide-duration': `${SLIDE_INTERVAL_MS}ms`,
                        transformOrigin: 'left center',
                      } as React.CSSProperties
                    }
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Fixed-Height Double-Buffered Media Viewport */}
        <div
          className={`relative aspect-[16/10] max-h-[430px] min-h-[240px] w-full overflow-hidden ${
            isDarkStage ? 'bg-[#0D1016]' : 'bg-[#EAEAE4]'
          }`}
        >
          {reel.map((item, idx) => {
            const visuals = getLayerVisuals(idx);
            const isCurr = idx === activeIdx;
            const isLightFrame = item.tone === 'light';

            if (item.kind === 'video') {
              return (
                <div
                  key={item.id}
                  onClick={handleTogglePlayPause}
                  role="button"
                  tabIndex={isCurr ? 0 : -1}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      handleTogglePlayPause();
                    }
                  }}
                  aria-hidden={!isCurr}
                  aria-label={
                    isPausedUI ? '继续播放实拍视频' : '暂停实拍视频'
                  }
                  className={`group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center bg-[#0D1016] p-2 sm:p-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] ${visuals.className}`}
                  style={visuals.style}
                >
                  <video
                    ref={videoRef}
                    src={item.src}
                    poster={item.poster}
                    muted
                    playsInline
                    preload="auto"
                    className="h-full w-full rounded-md object-contain"
                  />
                  {isCurr && isPausedUI && (
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#141413]/85 text-white shadow-lg">
                        <Play className="ml-0.5 h-5 w-5" />
                      </span>
                    </span>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenGallery(project, item.frameIndex)}
                tabIndex={isCurr ? 0 : -1}
                aria-hidden={!isCurr}
                aria-label={`放大查看 ${project.name}：${item.title}`}
                className={`group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center p-2 sm:p-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] ${
                  isLightFrame ? 'bg-[#EAEAE4]' : 'bg-[#12141A]'
                } ${visuals.className}`}
                style={visuals.style}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full rounded-md object-contain ${
                    isLightFrame ? 'stage-light-soften shadow-xs' : ''
                  }`}
                />
                {isCurr && (
                  <span className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#141413]/75 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>查看高清原图</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Synchronized Crossfading Caption Bar */}
        <div className={`border-t px-4 py-3 md:px-6 ${chromeClass}`}>
          <div
            key={`${project.id}-${currentItem.id}`}
            className="caption-reveal flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
          >
            <div className="min-w-0 space-y-1">
              <div
                className={`flex flex-wrap items-center gap-2 text-[11px] ${
                  isDarkStage ? 'text-white/60' : 'text-[var(--text-muted)]'
                }`}
              >
                <span className="font-mono">{currentItem.sourcePath}</span>
              </div>
              <div
                className={`text-sm font-semibold leading-snug md:text-[15px] ${
                  isDarkStage ? 'text-white' : 'text-[var(--text-ink)]'
                }`}
              >
                {currentItem.insight}
              </div>
              <p
                className={`max-w-[70ch] text-xs leading-relaxed ${
                  isDarkStage ? 'text-white/75' : 'text-[var(--text-secondary)]'
                }`}
              >
                {currentItem.caption}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs shrink-0">
              {currentItem.kind === 'image' && (
                <button
                  type="button"
                  onClick={() => onOpenGallery(project, currentItem.frameIndex)}
                  className={`inline-flex cursor-pointer items-center gap-1 font-medium transition-opacity hover:opacity-80 whitespace-nowrap ${
                    isDarkStage ? 'text-white/85' : 'text-[var(--text-ink)]'
                  }`}
                >
                  <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                  <span>放大原图</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onJumpToDossier(project.id, 'architecture')}
                className={`inline-flex cursor-pointer items-center gap-1 font-medium transition-opacity hover:opacity-80 whitespace-nowrap ${
                  isDarkStage ? 'text-[#93C5FD]' : 'text-[var(--accent)]'
                }`}
              >
                <span>深入工程档案</span>
                <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
              </button>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap ${
                  isDarkStage
                    ? 'text-white/65 hover:text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                }`}
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Clickable Storyboard Strip (7 items for video+6, 6 items for 6) */}
      <div
        className={`grid grid-cols-2 gap-2.5 sm:grid-cols-3 ${
          reel.length === 7 ? 'lg:grid-cols-7' : 'lg:grid-cols-6'
        }`}
      >
        {reel.map((item, idx) => {
          const isCurrent = idx === activeIdx;
          const thumbSrc = item.kind === 'video' ? item.poster : item.src;
          const thumbAlt =
            item.kind === 'video' ? `${project.name} 实拍视频封面` : item.alt;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => transitionTo(idx)}
              className={`group flex cursor-pointer flex-col gap-1.5 rounded-xl border p-2 text-left transition-colors ${
                isCurrent
                  ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-md ${
                  item.tone === 'dark' ? 'bg-[#12141A]' : 'bg-[#EAEAE4]'
                }`}
              >
                <img
                  src={thumbSrc}
                  alt={thumbAlt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${
                    item.tone === 'light' ? 'stage-light-soften' : ''
                  }`}
                />
                {item.kind === 'video' && (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#141413]/85 text-white">
                      <Play className="ml-0.5 h-3.5 w-3.5" />
                    </span>
                  </span>
                )}
              </div>
              <div
                className={`truncate text-[11px] font-medium ${
                  isCurrent ? 'text-[var(--accent)]' : 'text-[var(--text-ink)]'
                }`}
              >
                <span className="font-mono tabular-nums opacity-75">
                  {item.step}.
                </span>{' '}
                {item.thumbLabel}
              </div>
            </button>
          );
        })}
      </div>
    </article>
  );
};

export const HeroTheaterStage: React.FC<HeroTheaterStageProps> = ({
  projects,
  focusRequest,
  lightboxOpen,
  onOpenPalette,
  onOpenGallery,
  onJumpToDossier,
}) => {
  return (
    <section
      id="theater"
      className="mx-auto max-w-[1200px] scroll-mt-20 px-6 pt-6 pb-12 md:px-10 md:pt-8 md:pb-14"
    >
      {/* Compact High-Impact Headline Row */}
      <div className="flex flex-col gap-4 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            两个公开仓库 · 实拍证据驱动 · 向下滚动即看全部
          </p>
          <h1 className="text-balance text-[clamp(1.55rem,3vw,2.5rem)] leading-[1.18] font-semibold tracking-tight text-[var(--text-ink)]">
            <span className="block">好工程不是堆出更多功能，</span>
            <span className="block">而是先写死它绝不碰什么</span>
          </h1>
          <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            不画概念图，也不放模拟界面。两套真实开源工具顺序展开在首屏，实拍视频与高清分镜融为一条流畅序列，点任意缩略格即可细看。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="#stance"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap shrink-0"
          >
            <span>看取舍立场</span>
            <ArrowDownRight className="h-4 w-4 shrink-0" />
          </a>
          <a
            href="#methodology"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--border-strong)] whitespace-nowrap shrink-0"
          >
            <span>边界接缝</span>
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

      {/* Vertically Stacked Unified Showcases (No Project Tabs, No Video/Slide Tabs) */}
      <div className="space-y-14 md:space-y-16">
        {projects.map((project) => {
          const isTarget = focusRequest?.projectId === project.id;
          const hasVideo = Boolean(project.demoVideo);
          const targetReelIndex =
            isTarget && focusRequest
              ? focusRequest.mode === 'video'
                ? 0
                : hasVideo
                  ? focusRequest.frameIndex + 1
                  : focusRequest.frameIndex
              : undefined;

          return (
            <ProjectStage
              key={project.id}
              project={project}
              focusSeq={isTarget ? focusRequest?.seq : undefined}
              focusReelIndex={targetReelIndex}
              lightboxOpen={lightboxOpen}
              onOpenGallery={onOpenGallery}
              onJumpToDossier={onJumpToDossier}
            />
          );
        })}
      </div>

      {/* Verified Quantitative Proof Strip (Dual-Repo Facts Only) */}
      <div className="mt-12 grid grid-cols-2 gap-y-6 border-y border-[var(--border-hairline)] py-6 lg:grid-cols-4">
        <div className="space-y-1 pr-4 lg:border-r lg:border-[var(--border-hairline)]">
          <div className="font-mono text-2xl font-semibold text-[var(--text-ink)] tabular-nums">
            13,205
          </div>
          <div className="text-xs font-medium text-[var(--text-ink)]">
            生产源码行 · 40 单测
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            0 eval · 0 as any · 0 超400行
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
            仅听 127.0.0.1 · 409 人工优先
          </div>
        </div>
        <div className="space-y-1 pr-4 lg:border-r lg:border-[var(--border-hairline)] lg:px-6">
          <div className="font-mono text-2xl font-semibold text-[var(--text-ink)] tabular-nums">
            1 + 12
          </div>
          <div className="text-xs font-medium text-[var(--text-ink)]">
            实拍视频与高清截图
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            直接取自公开仓库 main 分支
          </div>
        </div>
        <div className="space-y-1 lg:pl-6">
          <div className="font-mono text-2xl font-semibold text-[var(--text-ink)] tabular-nums">
            78
          </div>
          <div className="text-xs font-medium text-[var(--text-ink)]">
            公开规范与路线文档
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            41 份 docs + 37 份 roadmap
          </div>
        </div>
      </div>
    </section>
  );
};
