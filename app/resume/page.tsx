import { Download } from 'lucide-react';
import { ABOUT_STATUS, PROFILE } from '@/lib/constants';
import ExperienceTimeline from '@/components/portfolio/ExperienceTimeline';
import SkillsGrid from '@/components/portfolio/SkillsGrid';

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Page Header + Single Clean PDF Download Button */}
      <div className="mb-12 flex flex-col gap-6 border-b border-(--border)/80 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">
            Curriculum Vitae
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-(--text-secondary)">
            {ABOUT_STATUS}
          </p>
        </div>

        <a
          href="/resume.pdf"
          download
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-(--text-primary) px-4 py-2.5 text-xs font-medium text-(--bg) transition hover:opacity-90"
        >
          <Download className="h-3.5 w-3.5" />
          Download Resume (PDF)
        </a>
      </div>

      {/* Plug-and-Play Experience Section (Hidden until you add an entry in lib/constants.ts) */}
      <ExperienceTimeline />

      {/* Categorized Colorful Tech Stack */}
      <section>
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">
            Technical Proficiency
          </p>
          <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-(--text-primary)">
            Skills & Infrastructure
          </h2>
        </div>

        <SkillsGrid compact />
      </section>
    </div>
  );
}