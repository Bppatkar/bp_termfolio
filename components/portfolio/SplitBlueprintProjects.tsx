'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  FolderGit2,
  LayoutGrid,
  Play,
  RotateCcw,
} from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { ARCHIVE_PROJECTS, FLAGSHIP_PROJECTS } from '@/lib/projects';
import ProjectSimulatorRenderer from './ProjectSimulators';

interface SplitBlueprintProjectsProps {
  isStandalonePage?: boolean;
}

const STACK_TOP_CLASSES = [
  'lg:top-[64px]',
  'lg:top-[108px]',
  'lg:top-[152px]',
  'lg:top-[196px]',
];

export default function SplitBlueprintProjects({
  isStandalonePage = false,
}: SplitBlueprintProjectsProps) {
  const [archiveView, setArchiveView] = useState<'stream' | 'grid'>('stream');
  const [minimizedIds, setMinimizedIds] = useState<Record<string, boolean>>({});
  const [closedIds, setClosedIds] = useState<Record<string, boolean>>({});
  const [fullscreenId, setFullscreenId] = useState<string | null>(null);

  useEffect(() => {
    if (!fullscreenId) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenId(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [fullscreenId]);

  const toggleMinimize = (id: string) => {
    if (fullscreenId === id) setFullscreenId(null);
    setMinimizedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFullscreen = (id: string) => {
    setMinimizedIds((prev) => ({ ...prev, [id]: false }));
    setFullscreenId((prev) => (prev === id ? null : id));
  };

  const closeCard = (id: string) => {
    if (fullscreenId === id) setFullscreenId(null);
    setClosedIds((prev) => ({ ...prev, [id]: true }));
  };

  const reopenCard = (id: string) => {
    setClosedIds((prev) => ({ ...prev, [id]: false }));
    setMinimizedIds((prev) => ({ ...prev, [id]: false }));
  };

  return (
    <section
      id="projects"
      className={
        isStandalonePage
          ? 'py-12 sm:py-16'
          : 'scroll-mt-16 border-t border-(--border)/80 py-16'
      }
    >
      {/* Fullscreen Backdrop */}
      {fullscreenId && (
        <div
          onClick={() => setFullscreenId(null)}
          aria-hidden="true"
          style={{ backgroundColor: 'var(--backdrop)' }}
          className="fixed inset-0 z-50 backdrop-blur-md"
        />
      )}

      {/* Section Header */}
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">
            Selected Systems
          </p>
          {isStandalonePage ? (
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
              Production Systems & Interactive Proof
            </h1>
          ) : (
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
              Production Systems & Interactive Proof
            </h2>
          )}
        </div>
        <p className="max-w-md text-sm text-(--text-secondary)">
          Scroll to stack each system — click the live simulator controls inside any card to test
          how it behaves under load.
        </p>
      </div>

      {/* Sticky Stacking Cards Deck */}
      <div className="relative space-y-6 lg:space-y-10">
        {FLAGSHIP_PROJECTS.map((project, idx) => {
          const stickyTop = STACK_TOP_CLASSES[idx] ?? 'lg:top-[196px]';
          const isMinimized = Boolean(minimizedIds[project.id]);
          const isClosed = Boolean(closedIds[project.id]);
          const isFullscreen = fullscreenId === project.id;

          if (isClosed) {
            return (
              <div
                key={project.id}
                className="flex items-center justify-between rounded-2xl border border-dashed border-(--border) bg-(--surface) px-5 py-3.5 backdrop-blur-md"
              >
                <div className="flex items-center gap-2.5 font-mono text-xs text-(--text-secondary)">
                  <span className="font-semibold text-(--accent)">{project.number}</span>
                  <span>{project.title} closed</span>
                </div>
                <button
                  type="button"
                  onClick={() => reopenCard(project.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-(--accent-border) bg-(--accent-soft) px-3 py-1.5 font-mono text-xs font-medium text-(--accent) transition hover:brightness-110"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reopen
                </button>
              </div>
            );
          }

          return (
            <article
              key={project.id}
              style={{
                zIndex: isFullscreen ? 60 : 10 + idx,
                boxShadow: '0 -8px 28px rgba(0, 0, 0, 0.14), var(--card-shadow)',
              }}
              className={`overflow-hidden rounded-2xl border border-(--border) bg-(--bg) transition-shadow duration-300 ${
                isFullscreen
                  ? 'animate-mac-zoom fixed inset-3 m-auto max-h-[90dvh] max-w-5xl overflow-y-auto sm:inset-8'
                  : `lg:sticky ${stickyTop}`
              }`}
            >
              {/* Interactive macOS Window Header Strip */}
              <div
                className={`flex items-center justify-between gap-3 bg-(--surface) px-4 py-2.5 backdrop-blur-xl sm:px-6 ${
                  isMinimized ? '' : 'border-b border-(--border)'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {/* Working Traffic Lights */}
                  <div className="group flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => closeCard(project.id)}
                      title="Close card"
                      aria-label={`Close ${project.title}`}
                      className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-[#FF5F56] text-[10px] font-bold leading-none text-black/75 transition-transform active:scale-90 sm:h-3 sm:w-3 sm:hover:scale-110"
                    >
                      <span className="opacity-70 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                        ×
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleMinimize(project.id)}
                      title={isMinimized ? 'Expand card' : 'Minimize card'}
                      aria-label={isMinimized ? `Expand ${project.title}` : `Minimize ${project.title}`}
                      className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-[#FFBD2E] text-[10px] font-bold leading-none text-black/75 transition-transform active:scale-90 sm:h-3 sm:w-3 sm:hover:scale-110"
                    >
                      <span className="opacity-70 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                        −
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleFullscreen(project.id)}
                      title={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
                      aria-label={isFullscreen ? `Exit fullscreen ${project.title}` : `Fullscreen ${project.title}`}
                      className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-[#27C93F] text-[10px] font-bold leading-none text-black/75 transition-transform active:scale-90 sm:h-3 sm:w-3 sm:hover:scale-110"
                    >
                      <span className="opacity-70 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                        {isFullscreen ? '↙' : '+'}
                      </span>
                    </button>
                  </div>

                  <span className="font-mono text-xs font-semibold text-(--accent)">
                    {project.number}
                  </span>
                  <span className="truncate text-xs font-semibold text-(--text-primary) sm:text-sm">
                    {project.title}
                  </span>
                </div>

                {isMinimized ? (
                  <button
                    type="button"
                    onClick={() => toggleMinimize(project.id)}
                    className="shrink-0 cursor-pointer font-mono text-[10px] font-medium text-(--accent) hover:underline"
                  >
                    expand ↗
                  </button>
                ) : (
                  <span className="hidden shrink-0 rounded-md border border-(--border) bg-(--bg) px-2.5 py-0.5 font-mono text-[10px] text-(--text-secondary) sm:inline-block">
                    {isFullscreen ? 'ESC to exit' : project.domain}
                  </span>
                )}
              </div>

              {/* Smooth Collapsible Card Body */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isMinimized ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-1 gap-6 bg-(--surface) p-5 backdrop-blur-xl sm:p-7 lg:grid-cols-12 lg:items-start">
                    {/* Left Column */}
                    <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
                      <div className="space-y-3">
                        <div className="font-mono text-[11px] font-medium text-(--accent)">
                          {project.subtitle}
                        </div>

                        <p className="rounded-lg border border-(--border) bg-(--bg) px-3 py-2 font-mono text-[11px] leading-relaxed text-(--text-primary)">
                          {project.architectureLine}
                        </p>

                        <p className="text-sm leading-relaxed text-(--text-secondary)">
                          {project.description}
                        </p>

                        <ul className="space-y-2 pt-1">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-(--text-primary)"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4 border-t border-(--border)/70 pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-(--border) bg-(--bg) px-2 py-0.5 font-mono text-[10px] text-(--text-secondary)"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 rounded-xl bg-(--text-primary) px-4 py-2 text-xs font-medium text-(--bg) transition hover:-translate-y-0.5 hover:opacity-90"
                          >
                            Live Demo
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                          <a
                            href={project.codeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-(--border) bg-(--bg) px-3.5 py-2 text-xs font-medium text-(--text-primary) transition hover:-translate-y-0.5 hover:border-(--accent)"
                          >
                            <SiGithub size={13} />
                            Source Code
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Interactive Simulator */}
                    <div className="rounded-2xl border border-(--border) bg-(--bg)/70 p-4 sm:p-5 lg:col-span-7">
                      <ProjectSimulatorRenderer simulator={project.simulator} />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Live Kinetic Engineering Archive */}
      <div className="mt-20 border-t border-(--border)/80 pt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-(--accent)"
            >
              <FolderGit2 className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-(--text-primary)">
                  Engineering Archive
                </h3>
                <span className="whitespace-nowrap rounded-full border border-(--border) bg-(--surface) px-2.5 py-0.5 font-mono text-[10px] text-(--accent)">
                  {ARCHIVE_PROJECTS.length} builds
                </span>
              </div>
              <p className="mt-0.5 text-xs text-(--text-secondary)">
                {archiveView === 'stream'
                  ? 'Hover or hold any card to pause'
                  : 'All supporting full-stack & CLI builds'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setArchiveView((prev) => (prev === 'stream' ? 'grid' : 'stream'))
            }
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-(--border) bg-(--surface) px-3 py-1.5 font-mono text-[11px] text-(--text-secondary) transition hover:border-(--accent-border) hover:text-(--text-primary)"
          >
            {archiveView === 'stream' ? (
              <>
                <LayoutGrid className="h-3.5 w-3.5 text-(--accent)" />
                Grid View
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-(--accent)" />
                Kinetic Stream
              </>
            )}
          </button>
        </div>

        {archiveView === 'stream' ? (
          <div
            className="archive-marquee-wrap relative overflow-hidden py-2"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            }}
          >
            <div className="animate-archive-marquee gap-4">
              {[...ARCHIVE_PROJECTS, ...ARCHIVE_PROJECTS].map((item, idx) => (
                <article
                  key={`${item.title}-${idx}`}
                  style={{ boxShadow: 'var(--card-shadow)' }}
                  className="group flex w-[285px] shrink-0 flex-col justify-between rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-md transition-all duration-250 hover:-translate-y-1.5 hover:border-(--accent) sm:w-[320px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-(--accent)">
                        ARCHIVE #
                        {String((idx % ARCHIVE_PROJECTS.length) + 1).padStart(
                          2,
                          '0'
                        )}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-(--accent)/70 transition-transform group-hover:scale-125" />
                    </div>
                    <h4 className="mt-2.5 text-sm font-semibold text-(--text-primary)">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-(--text-secondary)">
                      {item.focus}
                    </p>
                  </div>

                  <div className="mt-4 space-y-3 border-t border-(--border)/70 pt-3.5">
                    <p className="truncate font-mono text-[10px] text-(--text-secondary)">
                      {item.stack}
                    </p>
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <a
                        href={item.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-(--border) bg-(--bg) px-2.5 py-1 text-(--text-secondary) transition hover:text-(--text-primary)"
                      >
                        <SiGithub size={11} />
                        Code
                      </a>
                      <a
                        href={item.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          borderColor: 'var(--accent-border)',
                        }}
                        className="inline-flex items-center gap-0.5 rounded-md border px-2.5 py-1 font-medium text-(--accent) transition hover:brightness-110"
                      >
                        Live
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHIVE_PROJECTS.map((item, idx) => (
              <article
                key={item.title}
                style={{
                  boxShadow: 'var(--card-shadow)',
                  animationDelay: `${idx * 55}ms`,
                }}
                className="animate-archive-row flex flex-col justify-between rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-(--accent)"
              >
                <div>
                  <span className="font-mono text-[10px] text-(--accent)">
                    ARCHIVE #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="mt-2 text-sm font-semibold text-(--text-primary)">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-(--text-secondary)">
                    {item.focus}
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-(--border)/70 pt-3.5">
                  <p className="font-mono text-[10px] text-(--text-secondary)">
                    {item.stack}
                  </p>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <a
                      href={item.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-(--border) bg-(--bg) px-2.5 py-1 text-(--text-secondary) transition hover:text-(--text-primary)"
                    >
                      <SiGithub size={11} />
                      Code
                    </a>
                    <a
                      href={item.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                      }}
                      className="inline-flex items-center gap-0.5 rounded-md border px-2.5 py-1 font-medium text-(--accent)"
                    >
                      Live
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}