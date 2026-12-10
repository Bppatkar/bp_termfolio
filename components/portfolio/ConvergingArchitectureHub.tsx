'use client';

import { useEffect, useState } from 'react';
import { Cloud, Code2, Cpu, Layers, RotateCcw, Server } from 'lucide-react';
import MacWindowBar from './MacWindowBar';

type PillarId = 'frontend' | 'backend' | 'cloud' | 'ai-dsa';

interface Pillar {
  id: PillarId;
  label: string;
  short: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  proofTitle: string;
  proofDetail: string;
  metrics: string[];
  icon: typeof Layers;
}

const PILLARS: Pillar[] = [
  {
    id: 'frontend',
    label: 'Next.js & TypeScript',
    short: 'UI Systems',
    position: 'top-left',
    proofTitle: 'Strict Type-Safe Product Interfaces',
    proofDetail:
      'Next.js App Router, React 19, Redux Toolkit / RTK Query, optimistic UI, and Tailwind v4 design systems.',
    metrics: ['Next.js 16', 'TypeScript', 'RTK Query'],
    icon: Layers,
  },
  {
    id: 'backend',
    label: 'MERN • LLD • Redis',
    short: 'Backend Core',
    position: 'top-right',
    proofTitle: 'Fault-Tolerant APIs & Real-Time Engines',
    proofDetail:
      '25+ REST endpoints, JWT RBAC, Redis caching, Socket.IO events, Finite State Machines, and 3-layer idempotency.',
    metrics: ['Node/Express', 'Redis', 'MongoDB', 'Socket.IO'],
    icon: Server,
  },
  {
    id: 'cloud',
    label: 'Docker • AWS EC2',
    short: 'Cloud & CI/CD',
    position: 'bottom-left',
    proofTitle: 'Production Linux & Container Pipelines',
    proofDetail:
      'Dockerized frontend/backend deployments on AWS EC2 behind Nginx reverse proxy, PM2 clustering, and GitHub Actions.',
    metrics: ['Docker', 'AWS EC2', 'Nginx', 'PM2'],
    icon: Cloud,
  },
  {
    id: 'ai-dsa',
    label: 'GenAI • JS DSA',
    short: 'Intelligence',
    position: 'bottom-right',
    proofTitle: 'Algorithmic Rigor + LLM Workflows',
    proofDetail:
      'Visual AI orchestration via OpenRouter & DeepSeek APIs paired with first-principles constraint-driven DSA in JavaScript.',
    metrics: ['150+ Patterns', 'OpenRouter', 'DAG Flows'],
    icon: Cpu,
  },
];

export default function ConvergingArchitectureHub() {
  const [active, setActive] = useState<PillarId>('backend');
  const [minimized, setMinimized] = useState(false);
  const [closed, setClosed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const current = PILLARS.find((p) => p.id === active) ?? PILLARS[1];

  useEffect(() => {
    if (!isFullscreen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isFullscreen]);

  if (closed) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-dashed border-(--border) bg-(--surface) px-5 py-4 backdrop-blur-md">
        <span className="font-mono text-xs text-(--text-secondary)">
          architecture-hub.sys closed
        </span>
        <button
          type="button"
          onClick={() => {
            setClosed(false);
            setMinimized(false);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-(--accent-border) bg-(--accent-soft) px-3 py-1.5 font-mono text-xs font-medium text-(--accent) transition hover:brightness-110"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reopen
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Blurred Backdrop when Green Fullscreen is active */}
      {isFullscreen && (
        <div
          onClick={() => setIsFullscreen(false)}
          aria-hidden="true"
          style={{ backgroundColor: 'var(--backdrop)' }}
          className="fixed inset-0 z-50 backdrop-blur-md"
        />
      )}

      <div
        style={{ boxShadow: 'var(--card-shadow)' }}
        className={`overflow-hidden rounded-2xl border border-(--border) bg-(--surface) p-4 backdrop-blur-xl transition-all duration-300 sm:p-6 ${
          isFullscreen
            ? 'animate-mac-zoom fixed inset-3 z-[60] m-auto max-h-[88dvh] max-w-3xl overflow-y-auto sm:inset-8'
            : 'relative'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, var(--hub-glow), transparent 64%)',
          }}
        />

        <MacWindowBar
          title="architecture-hub.sys"
          rightText="inspect pillar"
          minimized={minimized}
          isFullscreen={isFullscreen}
          onClose={() => {
            setIsFullscreen(false);
            setClosed(true);
          }}
          onToggleMinimize={() => {
            setIsFullscreen(false);
            setMinimized((prev) => !prev);
          }}
          onToggleFullscreen={() => {
            setMinimized(false);
            setIsFullscreen((prev) => !prev);
          }}
        />

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            minimized ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
          }`}
        >
          <div className="overflow-hidden">
            <div className="relative z-10 mt-5 h-[260px] w-full sm:h-[285px]">
              <svg
                viewBox="0 0 460 280"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                <path d="M 92 52 C 168 52, 178 140, 230 140" stroke="var(--border)" strokeWidth="1.5" />
                <path d="M 368 52 C 292 52, 282 140, 230 140" stroke="var(--border)" strokeWidth="1.5" />
                <path d="M 92 228 C 168 228, 178 140, 230 140" stroke="var(--border)" strokeWidth="1.5" />
                <path d="M 368 228 C 292 228, 282 140, 230 140" stroke="var(--border)" strokeWidth="1.5" />

                <path
                  d="M 92 52 C 168 52, 178 140, 230 140"
                  stroke="var(--accent)"
                  strokeOpacity={active === 'frontend' ? 1 : 0.48}
                  strokeWidth={active === 'frontend' ? 2.4 : 1.6}
                  strokeLinecap="round"
                  className={active === 'frontend' ? 'animate-beam-fast' : 'animate-beam'}
                />
                <path
                  d="M 368 52 C 292 52, 282 140, 230 140"
                  stroke="var(--accent)"
                  strokeOpacity={active === 'backend' ? 1 : 0.48}
                  strokeWidth={active === 'backend' ? 2.4 : 1.6}
                  strokeLinecap="round"
                  className={active === 'backend' ? 'animate-beam-fast' : 'animate-beam'}
                />
                <path
                  d="M 92 228 C 168 228, 178 140, 230 140"
                  stroke="var(--accent)"
                  strokeOpacity={active === 'cloud' ? 1 : 0.48}
                  strokeWidth={active === 'cloud' ? 2.4 : 1.6}
                  strokeLinecap="round"
                  className={active === 'cloud' ? 'animate-beam-fast' : 'animate-beam'}
                />
                <path
                  d="M 368 228 C 292 228, 282 140, 230 140"
                  stroke="var(--accent)"
                  strokeOpacity={active === 'ai-dsa' ? 1 : 0.48}
                  strokeWidth={active === 'ai-dsa' ? 2.4 : 1.6}
                  strokeLinecap="round"
                  className={active === 'ai-dsa' ? 'animate-beam-fast' : 'animate-beam'}
                />

                <circle
                  cx="230"
                  cy="140"
                  r="38"
                  stroke="var(--accent)"
                  strokeOpacity="0.34"
                  strokeDasharray="4 4"
                  className="animate-ring-soft"
                />
              </svg>

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div
                  className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl border bg-(--bg)"
                  style={{
                    borderColor: 'var(--accent-border)',
                    boxShadow: '0 0 24px var(--hub-glow)',
                  }}
                >
                  <Code2 className="h-5 w-5 text-(--accent)" />
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-(--text-secondary)">
                    Core
                  </span>
                </div>
              </div>

              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isSelected = active === pillar.id;
                const posClass = {
                  'top-left': 'left-0 top-2',
                  'top-right': 'right-0 top-2',
                  'bottom-left': 'left-0 bottom-2',
                  'bottom-right': 'right-0 bottom-2',
                }[pillar.position];

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onMouseEnter={() => setActive(pillar.id)}
                    onClick={() => setActive(pillar.id)}
                    style={
                      isSelected
                        ? {
                            borderColor: 'var(--accent)',
                            boxShadow: '0 0 18px var(--hub-glow)',
                          }
                        : undefined
                    }
                    className={`absolute ${posClass} w-[46%] cursor-pointer rounded-xl border px-2.5 py-2.5 text-left transition-all duration-200 sm:w-[180px] sm:px-3 ${
                      isSelected
                        ? 'bg-(--bg)'
                        : 'border-(--border) bg-(--bg)/90 hover:border-(--text-secondary)/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        style={
                          isSelected
                            ? {
                                backgroundColor: 'var(--accent-soft)',
                                borderColor: 'var(--accent-border)',
                              }
                            : undefined
                        }
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                          isSelected
                            ? 'text-(--accent)'
                            : 'border-(--border) bg-(--surface) text-(--text-secondary)'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium text-(--text-primary)">
                          {pillar.label}
                        </div>
                        <div className="font-mono text-[10px] text-(--text-secondary)">
                          {pillar.short}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="relative z-10 mt-5 flex min-h-[132px] flex-col justify-between rounded-xl border border-(--border) bg-(--bg) p-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-(--text-primary)">
                  {current.proofTitle}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {current.metrics.map((m) => (
                    <span
                      key={m}
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                      }}
                      className="rounded border px-2 py-0.5 font-mono text-[10px] font-medium text-(--accent)"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-(--text-secondary)">
                {current.proofDetail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}