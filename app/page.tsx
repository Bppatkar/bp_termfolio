'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PROFILE, HERO_METRICS, CAPABILITY_GROUPS } from '@/lib/constants';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import ConvergingArchitectureHub from '@/components/portfolio/ConvergingArchitectureHub';
import SplitBlueprintProjects from '@/components/portfolio/SplitBlueprintProjects';
import AnimatedName from '@/components/portfolio/AnimatedName';
import SkillsGrid from '@/components/portfolio/SkillsGrid';

export default function Home() {
  const [copiedNpx, setCopiedNpx] = useState(false);

  const handleCopyNpx = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.npxCommand);
      setCopiedNpx(true);
      setTimeout(() => setCopiedNpx(false), 2000); // Reset after 2 seconds
    } catch (error) {
      setCopiedNpx(false);
    }
  };

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero Section */}
      <section className="grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-(--accent)">
            <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
            Available for Software Engineer Roles
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-semibold leading-[1.1] tracking-tight text-(--text-primary) sm:text-5xl">
              <AnimatedName name={PROFILE.name} />
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-(--text-secondary) sm:text-lg">
              {PROFILE.tagline}
            </p>
          </div>

          {/* Primary Actions (No duplicate Resume/Social buttons) */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="#projects"
              onClick={handleScrollToProjects}
              className="inline-flex items-center gap-1.5 rounded-lg bg-(--text-primary) px-4 py-2.5 text-xs font-medium text-(--bg) transition hover:opacity-90"
            >
              Explore Projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleCopyNpx}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-(--border) bg-(--surface) px-3.5 py-2.5 font-mono text-xs text-(--text-secondary) transition hover:border-emerald-500/40 hover:text-(--text-primary)"
              title="Copy executable npm resume command"
            >
              <span>{PROFILE.npxCommand}</span>
              {copiedNpx ? (
                <Check className="h-3.5 w-3.5 text-(--accent)" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {/* Proof Metrics Strip */}
          <div className="grid grid-cols-3 gap-4 border-t border-(--border) pt-6">
            {HERO_METRICS.map((item) => (
              <div key={item.label}>
                <div className="font-mono text-lg font-semibold text-(--text-primary)">
                  {item.value}
                </div>
                <div className="text-xs text-(--text-secondary)">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <ConvergingArchitectureHub />
        </div>
      </section>

      <SplitBlueprintProjects />

      {/* Engineering Capabilities Matrix */}
      <SkillsGrid />
    </div>
  );
}
