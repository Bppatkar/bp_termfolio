import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '@/lib/constants';

export default function ExperienceTimeline() {
  if (EXPERIENCE.length === 0) return null;

  return (
    <section className="mb-14">
      <div className="mb-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">
          Work History
        </p>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-(--text-primary)">
          Experience
        </h2>
      </div>

      <div className="space-y-6 border-l border-(--border) pl-6">
        {EXPERIENCE.map((exp) => (
          <article
            key={`${exp.company}-${exp.joiningDate}`}
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="relative rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-md sm:p-6"
          >
            {/* Timeline Active Dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full bg-(--accent) shadow-[0_0_10px_var(--accent)]"
            />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-(--text-primary)">
                  {exp.role}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-(--text-secondary)">
                  <span className="inline-flex items-center gap-1.5 font-medium text-(--accent)">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.company}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start gap-1 font-mono text-[11px] text-(--text-secondary) sm:items-end">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-(--border) bg-(--bg) px-2.5 py-1 text-(--text-primary)">
                  <Calendar className="h-3 w-3 text-(--accent)" />
                  {exp.duration}
                </span>
                <span>Joined {exp.joiningDate}</span>
              </div>
            </div>

            <ul className="mt-4 space-y-2">
              {exp.points.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-(--text-secondary)"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {exp.stack.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-(--border)/70 pt-4">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-(--border) bg-(--bg) px-2.5 py-1 font-mono text-[11px] text-(--text-secondary)"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}