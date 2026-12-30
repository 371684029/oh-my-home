import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CircleDashed,
  Lock,
  Search,
} from 'lucide-react';
import {
  HOME_REPO_URL,
  METHODOLOGY_ITEMS,
  PROGRESS_ITEMS,
  PROJECTS,
} from './data/projects';
import { CaseShowcase } from './components/CaseShowcase';
import { EcosystemMap } from './components/EcosystemMap';
import { ProjectSection } from './components/ProjectSection';
import { LightboxPayload, ProjectLightbox } from './components/ProjectLightbox';
import { CommandPalette } from './components/CommandPalette';

type VisibilityFilter = 'all' | 'public' | 'private';

const FILTER_OPTIONS: { id: VisibilityFilter; label: string }[] = [
  { id: 'all', label: '全部项目 (4)' },
  { id: 'public', label: '公开仓库 (2)' },
  { id: 'private', label: '私有仓库 (2)' },
];

export function App() {
  const [filter, setFilter] = useState<VisibilityFilter>('all');
  const [zoomShot, setZoomShot] = useState<LightboxPayload | null>(null);
  const [ecosystemId, setEcosystemId] = useState<string>(PROJECTS[0].id);
  const [highlightedProjectId, setHighlightedProjectId] = useState<
    string | null
  >(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((item) => item.visibility === filter);
  }, [filter]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleJumpToShowcase = (projectId?: string) => {
    if (projectId) setEcosystemId(projectId);
    document
      .getElementById('showcase')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToProject = (projectId: string) => {
    setFilter('all');
    setHighlightedProjectId(projectId);
    window.setTimeout(() => {
      document
        .getElementById(projectId)
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
    window.setTimeout(() => {
      setHighlightedProjectId((prev) => (prev === projectId ? null : prev));
    }, 2200);
  };

  const handleJumpToMethodology = () => {
    document
      .getElementById('methodology')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const marqueeItems = [
    'oh-my-co-work',
    '人机协同工作台',
    'oh-my-cursor',
    '本机自托管编码 Agent 壳',
    'oh-my-decode-vue',
    'Vue 3 / HTML 低代码出码',
    'oh-my-llm',
    'OpenAI 兼容多后端代理',
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-ink)]">
      {/* Top Bar Contract: strict 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:px-10">
          <a
            href="#top"
            className="font-mono text-base font-semibold tracking-tight text-[var(--text-ink)] whitespace-nowrap shrink-0"
          >
            oh-my-home
          </a>

          <nav
            aria-label="主导航"
            className="hidden items-center gap-7 text-sm font-medium text-[var(--text-secondary)] md:flex"
          >
            <a
              href="#showcase"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
            >
              案例实拍
            </a>
            <a
              href="#projects"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
            >
              项目详情
            </a>
            <a
              href="#comparison"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
            >
              形态对照
            </a>
            <a
              href="#methodology"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
            >
              方法论
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={HOME_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap shrink-0"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Split-Screen Hero */}
        <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-12 md:px-10 md:pt-16 md:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div className="space-y-6">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  个人项目与方法论官网 · 2 公开 · 2 私有
                </p>
                <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.18] font-semibold tracking-tight text-[var(--text-ink)]">
                  <span className="block">围绕本地研发与</span>
                  <span className="block">人机协同的四套工具</span>
                </h1>
                <p className="max-w-[52ch] text-[15px] leading-relaxed text-[var(--text-secondary)] md:text-base">
                  收录人机协同工作台、本机自托管编码 Agent 壳、Vue
                  低代码出码平台与多后端 LLM 代理。用自动循环视频、带认知字幕的动态幻灯片与实时演练工作流，打开页面即可一目了然。
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#showcase"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] whitespace-nowrap shrink-0"
                >
                  <span>浏览案例与实拍</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--border-strong)] whitespace-nowrap shrink-0"
                >
                  <span>项目详情</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-2 py-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
                  aria-label="打开快捷跳转面板"
                >
                  <Search className="h-3.5 w-3.5 shrink-0" />
                  <span className="font-mono">⌘K</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid h-full min-h-[280px] grid-cols-2 gap-3 lg:min-h-[360px]">
                {PROJECTS.flatMap((p) =>
                  (p.galleryShots ?? []).slice(0, 2).map((shot) => ({
                    ...shot,
                    projectName: p.name,
                    repoUrl: p.repoUrl,
                    visibility: p.visibility,
                  }))
                ).map((shot) => (
                  <button
                    key={shot.title}
                    type="button"
                    onClick={() => setZoomShot(shot)}
                    className={`group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] cursor-pointer ${
                      shot.tone === 'dark'
                        ? 'bg-[#121316]'
                        : 'bg-[var(--bg-surface)]'
                    }`}
                  >
                    <div className="relative flex-1 overflow-hidden">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div
                      className={`flex flex-col items-start gap-0.5 px-3 py-2 text-[11px] border-t sm:flex-row sm:items-center sm:justify-between sm:gap-2 ${
                        shot.tone === 'dark'
                          ? 'border-[#24262E] bg-[#16181E] text-[#CBD2DF]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <span className="shrink-0 font-mono font-medium">
                        {shot.projectName}
                      </span>
                      <span className="truncate max-w-full sm:text-right opacity-75">
                        {shot.title.replace(/\s*\(.*?\)/g, '').trim()}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Column Quick Entry Strip */}
          <div
            id="quick-entry"
            className="mt-12 grid scroll-mt-24 grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4"
          >
            {PROJECTS.map((project, idx) => (
              <a
                key={project.id}
                href={`#${project.id}`}
                className={`group flex flex-col justify-between gap-4 py-6 transition-colors hover:bg-[var(--bg-muted)]/60 sm:px-5 ${
                  idx === 0 ? 'lg:pl-0' : ''
                } ${idx === PROJECTS.length - 1 ? 'lg:pr-0' : ''} ${
                  idx % 2 === 1
                    ? 'sm:border-l sm:border-[var(--border-hairline)]'
                    : ''
                } ${
                  idx >= 2
                    ? 'sm:border-t sm:border-[var(--border-hairline)] lg:border-t-0'
                    : ''
                } ${idx > 0 ? 'lg:border-l lg:border-[var(--border-hairline)]' : ''}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span className="tabular-nums">{project.index}.</span>
                    <span>{project.visibilityLabel}</span>
                  </div>
                  <div className="font-mono text-base font-semibold text-[var(--text-ink)] transition-colors group-hover:text-[var(--accent)]">
                    {project.name}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.tagline}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-ink)]">
                  <span>进入说明</span>
                  <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-muted)]/60 py-3"
        >
          <div className="marquee-track items-center gap-8 text-xs font-medium text-[var(--text-muted)]">
            {[...marqueeItems, ...marqueeItems].map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="flex items-center gap-8 whitespace-nowrap"
              >
                <span
                  className={
                    word.startsWith('oh-my-')
                      ? 'font-mono text-[var(--text-secondary)]'
                      : ''
                  }
                >
                  {word}
                </span>
                <span className="text-[var(--border-strong)]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Zero-click direct Case & Real Screenshots Gallery */}
        <CaseShowcase projects={PROJECTS} onZoomShot={setZoomShot} />

        {/* Interactive Ecosystem Map */}
        <EcosystemMap
          projects={PROJECTS}
          activeId={ecosystemId}
          onSelect={setEcosystemId}
          onOpenDemo={handleJumpToShowcase}
        />

        {/* Projects Detail Showcase */}
        <section
          id="projects"
          className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 pt-16 pb-8 md:px-10 md:pt-20"
        >
          <div className="flex flex-col gap-6 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                项目详情
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
                四个项目的定位、能力与架构取舍
              </h2>
              <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                公开项目内容已直接同步自仓库 README；私有项目严守已有说明，不将未完成规划当作现状展示。
              </p>
            </div>

            <div
              role="group"
              aria-label="按仓库可见性筛选"
              className="inline-flex w-fit items-center gap-1 rounded-lg bg-[var(--bg-muted)] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFilter(option.id)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? 'bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            {visibleProjects.map((project, index) => (
              <ProjectSection
                key={project.id}
                project={project}
                reversed={index % 2 === 1}
                highlighted={highlightedProjectId === project.id}
                onInspect={setZoomShot}
              />
            ))}
          </div>
        </section>

        {/* Technical Comparison Hairline Table */}
        <section
          id="comparison"
          className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 py-16 md:px-10 md:py-20"
        >
          <div className="mb-10 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              横向对照
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
              技术形态与运行边界
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-strong)]/60 text-xs font-semibold text-[var(--text-muted)]">
                  <th className="py-3 pr-6">项目</th>
                  <th className="py-3 pr-6">定位</th>
                  <th className="py-3 pr-6">运行形态</th>
                  <th className="py-3 pr-6">数据与网络边界</th>
                  <th className="py-3 text-right">仓库状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {PROJECTS.map((project) => (
                  <tr
                    key={project.id}
                    className="transition-colors hover:bg-[var(--bg-muted)]/50"
                  >
                    <td className="py-4 pr-6 align-top">
                      <a
                        href={`#${project.id}`}
                        className="font-mono font-medium text-[var(--text-ink)] hover:text-[var(--accent)] whitespace-nowrap"
                      >
                        {project.name}
                      </a>
                    </td>
                    <td className="py-4 pr-6 align-top text-[var(--text-secondary)]">
                      {project.category}
                    </td>
                    <td className="py-4 pr-6 align-top text-[var(--text-ink)]">
                      {project.techForm}
                    </td>
                    <td className="py-4 pr-6 align-top text-[var(--text-secondary)]">
                      {project.dataBoundary}
                    </td>
                    <td className="py-4 text-right align-top whitespace-nowrap">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-80 ${
                          project.visibility === 'public'
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {project.visibility === 'private' && (
                          <Lock className="h-3 w-3 shrink-0" />
                        )}
                        <span>
                          {project.visibility === 'public' ? '公开' : '私有'}
                        </span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Engineering Methodology Section */}
        <section
          id="methodology"
          className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 py-16 md:px-10 md:py-20"
        >
          <div className="mb-12 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              方法论与认知
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
              从这四个项目里长出来的四条工程原则
            </h2>
            <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              不写空泛口号，每一条原则都直接锚定到具体项目中的架构取舍与实现边界。点击关联项目名可跳转高亮对应取舍卡。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {METHODOLOGY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
              >
                <div className="space-y-3">
                  <div className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    {item.index}.
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--text-ink)]">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-[var(--text-ink)]">
                    {item.summary}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.practice}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-hairline)] pt-4 text-xs">
                  <span className="text-[var(--text-muted)]">印证项目：</span>
                  {item.relatedProjectIds.map((pid) => (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => handleJumpToProject(pid)}
                      className="cursor-pointer font-mono font-medium text-[var(--accent)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors hover:decoration-[var(--accent)] whitespace-nowrap"
                    >
                      {pid}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Progress Section */}
        <section
          id="progress"
          className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 py-16 md:px-10 md:py-20"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                当前进度
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
                展示页建设状态
              </h2>
              <p className="max-w-[46ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                公开仓库实拍截图与核心说明已直接平铺上页；后续补充私有仓库脱敏素材后可直接部署至 GitHub Pages。
              </p>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-7">
              {PROGRESS_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-6 py-5"
                >
                  <div className="flex items-start gap-3">
                    {item.done ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    ) : (
                      <CircleDashed className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    )}
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-[var(--text-ink)]">
                        {item.label}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-[var(--text-muted)]">
                    {item.done ? '已完成' : '待完成'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-muted)]/50">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-8 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between md:px-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono font-medium text-[var(--text-ink)]">
              oh-my-home
            </span>
            <span aria-hidden="true">·</span>
            <span>个人项目与方法论展示页</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="cursor-pointer transition-colors hover:text-[var(--text-ink)] whitespace-nowrap"
            >
              快捷跳转 (⌘K)
            </button>
            <a
              href="#top"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap"
            >
              返回顶部
            </a>
            <a
              href={HOME_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text-ink)] whitespace-nowrap"
            >
              <span>查看仓库说明</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </footer>

      <ProjectLightbox shot={zoomShot} onClose={() => setZoomShot(null)} />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onJumpToDemo={handleJumpToShowcase}
        onJumpToProject={handleJumpToProject}
        onJumpToMethodology={handleJumpToMethodology}
      />
    </div>
  );
}

export default App;
