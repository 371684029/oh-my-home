import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DossierTabId,
  EvidenceTarget,
  HOME_REPO_URL,
  PUBLIC_PROJECTS,
  PublicProject,
} from './data/projects';
import { EngineeringStance } from './components/EngineeringStance';
import {
  HeroTheaterStage,
  TheaterFocusRequest,
} from './components/HeroTheaterStage';
import {
  BreadcrumbItem,
  SectionBreadcrumb,
} from './components/SectionBreadcrumb';
import { ProjectDossier } from './components/ProjectDossier';
import {
  MethodologyViewMode,
  SplitMergeMethodology,
} from './components/SplitMergeMethodology';
import {
  LightboxGalleryState,
  ProjectLightbox,
} from './components/ProjectLightbox';
import { CommandPalette } from './components/CommandPalette';

const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { id: 'stage-oh-my-cursor', index: '01', label: 'cursor' },
  { id: 'stage-oh-my-decode-vue', index: '02', label: 'decode' },
  { id: 'stance', label: '取舍立场' },
  { id: 'dossiers', label: '工程档案' },
  { id: 'methodology', label: '边界接缝' },
];

export function App() {
  const [dossierTabs, setDossierTabs] = useState<
    Record<PublicProject['id'], DossierTabId>
  >({
    'oh-my-cursor': 'overview',
    'oh-my-decode-vue': 'overview',
  });
  const [highlightedProjectId, setHighlightedProjectId] = useState<
    PublicProject['id'] | null
  >(null);
  const [lightboxGallery, setLightboxGallery] =
    useState<LightboxGalleryState | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [methodologyMode, setMethodologyMode] =
    useState<MethodologyViewMode>('both');
  const [theaterFocusRequest, setTheaterFocusRequest] =
    useState<TheaterFocusRequest | null>(null);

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

  const handleSetDossierTab = (
    projectId: PublicProject['id'],
    tab: DossierTabId
  ) => {
    setDossierTabs((prev) => ({ ...prev, [projectId]: tab }));
  };

  const handleJumpToDossierTab = (
    projectId: PublicProject['id'],
    tab: DossierTabId = 'overview'
  ) => {
    handleSetDossierTab(projectId, tab);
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

  const handleJumpToTheater = (projectId: PublicProject['id']) => {
    const project = PUBLIC_PROJECTS.find((p) => p.id === projectId);
    setTheaterFocusRequest({
      projectId,
      mode: project?.demoVideo ? 'video' : 'slides',
      frameIndex: 0,
      seq: Date.now(),
    });
    window.setTimeout(() => {
      document
        .getElementById(`stage-${projectId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleJumpToStance = () => {
    document
      .getElementById('stance')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToEvidence = (target: EvidenceTarget) => {
    if (target.kind === 'dossier') {
      handleJumpToDossierTab(target.projectId, target.tab);
      return;
    }
    setTheaterFocusRequest({
      projectId: target.projectId,
      mode: 'slides',
      frameIndex: target.frameIndex,
      seq: Date.now(),
    });
    window.setTimeout(() => {
      document
        .getElementById(`stage-${target.projectId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleJumpToMethodology = (mode?: MethodologyViewMode) => {
    if (mode) {
      setMethodologyMode(mode);
    }
    document
      .getElementById('methodology')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenGallery = (project: PublicProject, startIndex: number) => {
    setLightboxGallery({
      frames: project.storyFrames,
      activeIndex: startIndex,
      projectName: project.name,
      repoUrl: project.repoUrl,
    });
  };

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
              href="#theater"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
            >
              案例剧场
            </a>
            <a
              href="#stance"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
            >
              取舍立场
            </a>
            <a
              href="#dossiers"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
            >
              工程档案
            </a>
            <a
              href="#methodology"
              className="transition-colors hover:text-[var(--text-ink)] whitespace-nowrap shrink-0"
            >
              边界接缝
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

      <SectionBreadcrumb items={BREADCRUMB_ITEMS} />

      <main id="top">
        {/* Act 1: Unified Double-Buffered Hero + Real Media Theater Stage */}
        <HeroTheaterStage
          projects={PUBLIC_PROJECTS}
          focusRequest={theaterFocusRequest}
          lightboxOpen={lightboxGallery !== null}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenGallery={handleOpenGallery}
          onJumpToDossier={(projectId, tab = 'architecture') =>
            handleJumpToDossierTab(projectId, tab)
          }
        />

        {/* Act 2: Minimal Contrast Ledger + Four Balanced Refusal Bets */}
        <EngineeringStance onJumpToEvidence={handleJumpToEvidence} />

        {/* Interactive 4-Tab Engineering Dossiers */}
        <section
          id="dossiers"
          className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 py-16 md:px-10 md:py-20"
        >
          <div className="mb-10 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              深度工程档案 · 2 个公开仓库
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
              把架构图、红绿线与自审闭环直接摊开给您看
            </h2>
            <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              每份档案均提炼自对应仓库的 README、开发指南、红绿线约定与审计报告。切换标签即可按维度检视指标、架构拓扑、禁止区与演进历史。
            </p>
          </div>

          <div className="space-y-10">
            {PUBLIC_PROJECTS.map((project) => (
              <ProjectDossier
                key={project.id}
                project={project}
                activeTab={dossierTabs[project.id]}
                onChangeTab={(tab) => handleSetDossierTab(project.id, tab)}
                highlighted={highlightedProjectId === project.id}
              />
            ))}
          </div>
        </section>

        {/* Crisp 2-Row Technical Comparison Hairline Table */}
        <section
          id="comparison"
          className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-[var(--border-hairline)] px-6 py-16 md:px-10 md:py-20"
        >
          <div className="mb-10 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              横向对照
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-ink)] md:text-3xl">
              两个公开项目的运行形态与边界对比
            </h2>
          </div>

          {/* Mobile stacked comparison cards (eliminates horizontal overflow) */}
          <div className="space-y-4 md:hidden">
            {PUBLIC_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-xs"
              >
                <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleJumpToDossierTab(project.id, 'overview')
                    }
                    className="cursor-pointer font-mono text-sm font-semibold text-[var(--text-ink)] hover:text-[var(--accent)]"
                  >
                    {project.name}
                  </button>
                  <span className="shrink-0 text-[var(--text-muted)] whitespace-nowrap">
                    {project.versionBadge}
                  </span>
                </div>
                <dl className="space-y-2.5">
                  <div>
                    <dt className="font-medium text-[var(--text-muted)]">
                      运行形态
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[var(--text-ink)]">
                      {project.comparison.runtimeForm}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[var(--text-muted)]">
                      核心协议 / 契约
                    </dt>
                    <dd className="mt-0.5 font-mono leading-relaxed text-[var(--accent)]">
                      {project.comparison.protocolCore}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[var(--text-muted)]">
                      数据与能力边界
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">
                      {project.comparison.dataBoundary}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[var(--text-muted)]">
                      治理依据
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">
                      {project.comparison.governanceNote}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-strong)]/60 text-xs font-semibold text-[var(--text-muted)]">
                  <th className="py-3 pr-6">项目</th>
                  <th className="py-3 pr-6">运行形态</th>
                  <th className="py-3 pr-6">核心协议 / 契约</th>
                  <th className="py-3 pr-6">数据与能力边界</th>
                  <th className="py-3 text-right">治理依据</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {PUBLIC_PROJECTS.map((project) => (
                  <tr
                    key={project.id}
                    className="transition-colors hover:bg-[var(--bg-muted)]/50"
                  >
                    <td className="py-5 pr-6 align-top">
                      <button
                        type="button"
                        onClick={() =>
                          handleJumpToDossierTab(project.id, 'overview')
                        }
                        className="cursor-pointer font-mono font-semibold text-[var(--text-ink)] transition-colors hover:text-[var(--accent)] whitespace-nowrap"
                      >
                        {project.name}
                      </button>
                      <div className="mt-1 text-xs text-[var(--text-muted)] whitespace-nowrap">
                        {project.versionBadge}
                      </div>
                    </td>
                    <td className="py-5 pr-6 align-top text-xs leading-relaxed text-[var(--text-ink)]">
                      {project.comparison.runtimeForm}
                    </td>
                    <td className="py-5 pr-6 align-top font-mono text-xs leading-relaxed text-[var(--accent)]">
                      {project.comparison.protocolCore}
                    </td>
                    <td className="py-5 pr-6 align-top text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.comparison.dataBoundary}
                    </td>
                    <td className="py-5 text-right align-top text-xs leading-relaxed text-[var(--text-secondary)] whitespace-nowrap">
                      {project.comparison.governanceNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Decoupled Split & Merge Methodology */}
        <SplitMergeMethodology
          mode={methodologyMode}
          onChangeMode={setMethodologyMode}
          onJumpToDossierTab={handleJumpToDossierTab}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-muted)]/50">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-8 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between md:px-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono font-medium text-[var(--text-ink)]">
              oh-my-home
            </span>
            <span aria-hidden="true">·</span>
            <span>公开项目实拍与「边界接缝」工程视角</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {PUBLIC_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono transition-colors hover:text-[var(--text-ink)] whitespace-nowrap"
              >
                <span>{project.name}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            ))}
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
          </div>
        </div>
      </footer>

      <ProjectLightbox
        gallery={lightboxGallery}
        onChangeIndex={(nextIndex) =>
          setLightboxGallery((prev) =>
            prev ? { ...prev, activeIndex: nextIndex } : null
          )
        }
        onClose={() => setLightboxGallery(null)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onJumpToStance={handleJumpToStance}
        onJumpToEvidence={handleJumpToEvidence}
        onJumpToTheater={handleJumpToTheater}
        onJumpToDossierTab={handleJumpToDossierTab}
        onJumpToMethodology={handleJumpToMethodology}
      />
    </div>
  );
}

export default App;
