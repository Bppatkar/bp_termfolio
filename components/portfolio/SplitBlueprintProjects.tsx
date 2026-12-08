'use client';

import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
} from '@/lib/projects';
import ProjectSimulatorRenderer from './ProjectSimulators';

interface SplitBlueprintProjectsProps {
  isStandalonePage?: boolean;
}

export default function SplitBlueprintProjects({
  isStandalonePage = false,
}: SplitBlueprintProjectsProps) {
  const [selectedId, setSelectedId] = useState<string>(FLAGSHIP_PROJECTS[0].id);
  const [showArchive, setShowArchive] = useState(false);

  const activeProject: FlagshipProject =
    FLAGSHIP_PROJECTS.find((p) => p.id === selectedId) ?? FLAGSHIP_PROJECTS[0];

  return (
    <section
      id="projects"
      className={
        isStandalonePage
          ? 'py-12 sm:py-16'
          : 'scroll-mt-20 border-t border-(--border)/80 py-16'
      }
    >
      {/* Header */}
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
          Select any system to inspect its architecture, trade-offs, and interactive runtime
          simulator.
        </p>
      </div>

      {/* Split Layout: Left Hairline Index | Right Sticky Blueprint Panel */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Numbered Hairline List */}
        <div className="divide-y divide-(--border) border-y border-(--border) lg:col-span-5">
          {FLAGSHIP_PROJECTS.map((project) => {
            const isActive = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                className={`group relative flex w-full cursor-pointer items-start gap-4 px-4 py-5 text-left transition-colors ${
                  isActive ? 'bg-(--surface)' : 'hover:bg-(--surface)/60'
                }`}
              >
                {/* Active Emerald Left Edge */}
                <span
                  className={`absolute bottom-0 left-0 top-0 w-[2px] transition-opacity ${
                    isActive ? 'bg-(--accent) opacity-100' : 'bg-transparent opacity-0'
                  }`}
                />

                <span
                  className={`pt-0.5 font-mono text-xs ${
                    isActive
                      ? 'font-medium text-(--accent)'
                      : 'text-(--text-secondary) group-hover:text-(--text-primary)'
                  }`}
                >
                  {project.number}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-medium text-(--text-primary)">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[10px] text-(--text-secondary)">
                      {isActive ? 'ACTIVE' : 'INSPECT'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-(--text-secondary)">{project.subtitle}</p>
                  <p className="mt-2 font-mono text-[11px] text-(--accent)">{project.domain}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Sticky Blueprint Panel */}
        <div className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6 lg:sticky lg:top-20 lg:col-span-7">
          {/* Project Header + Links */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-(--border) pb-5">
            <div>
              <div className="font-mono text-[11px] text-(--accent)">
                SYSTEM {activeProject.number} • {activeProject.domain}
              </div>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-(--text-primary)">
                {activeProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-(--text-secondary)">
                {activeProject.architectureLine}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={activeProject.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-(--border) bg-(--bg) px-3 py-1.5 text-xs font-medium text-(--text-primary) transition hover:border-(--accent)"
              >
                <SiGithub size={13} />
                Source
              </a>
              <a
                href={activeProject.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-(--text-primary) px-3 py-1.5 text-xs font-medium text-(--bg) transition hover:opacity-90"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Dedicated Interactive Beam Simulator */}
          <div className="border-b border-(--border) py-5">
            <ProjectSimulatorRenderer simulator={activeProject.simulator} />
          </div>

          {/* Engineering Notes & Tech Stack */}
          <div className="space-y-4 pt-5">
            <p className="text-sm leading-relaxed text-(--text-secondary)">
              {activeProject.description}
            </p>

            <ul className="space-y-1.5">
              {activeProject.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-(--text-primary)"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {activeProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-(--border) bg-(--bg) px-2.5 py-1 font-mono text-[11px] text-(--text-secondary)"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Minimal Hairline Archive */}
      <div className="mt-12 border-t border-(--border) pt-6">
        <button
          type="button"
          onClick={() => setShowArchive((prev) => !prev)}
          aria-expanded={showArchive}
          className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-(--text-secondary) transition group-hover:text-(--text-primary)">
              Engineering Archive ({ARCHIVE_PROJECTS.length} Additional Builds)
            </span>
            <p className="mt-0.5 text-xs text-(--text-secondary)/80">
              QuickChat, DeepSeek AI Clone, npm CLI Resume, and full-stack domain platforms
            </p>
          </div>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-(--text-secondary) transition-transform duration-200 ${
              showArchive ? 'rotate-180 text-(--accent)' : ''
            }`}
          />
        </button>

        {showArchive && (
          <div className="mt-5 divide-y divide-(--border)/70 border-y border-(--border)/70">
            {ARCHIVE_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-(--text-primary)">{item.title}</div>
                  <div className="text-xs text-(--text-secondary)">{item.focus}</div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-mono text-[11px] text-(--text-secondary)">
                    {item.stack}
                  </span>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <a
                      href={item.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-(--text-secondary) transition hover:text-(--text-primary)"
                    >
                      Code
                    </a>
                    <a
                      href={item.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-medium text-(--accent) transition hover:opacity-80"
                    >
                      Live
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}