import { TECH_STACK } from '@/lib/constants';

interface SkillsGridProps {
  compact?: boolean;
}

export default function SkillsGrid({ compact = false }: SkillsGridProps) {
  return (
    <section
      id="skills"
      className={
        compact ? 'py-2' : 'scroll-mt-20 border-t border-(--border)/80 py-16'
      }
    >
      {!compact && (
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">
              Skills & Tech Stack
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
              Tools I Build & Ship With
            </h2>
          </div>
          <p className="max-w-md text-sm text-(--text-secondary)">
            Full-stack JavaScript ecosystem paired with cloud infrastructure, caching, testing, and
            systems fundamentals.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TECH_STACK.map((group) => (
          <div
            key={group.category}
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-md transition-colors hover:border-(--accent-border)"
          >
            <div className="mb-4 flex items-center justify-between border-b border-(--border)/70 pb-3">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-(--text-primary)">
                {group.category}
              </h3>
              <span className="font-mono text-[10px] text-(--text-secondary)">
                {group.items.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map(({ name, Icon, color }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-2 rounded-lg border border-(--border) bg-(--bg) px-2.5 py-1.5 text-xs font-medium text-(--text-primary) transition-transform duration-150 hover:-translate-y-0.5 hover:border-(--accent-border)"
                >
                  <Icon size={14} color={color} className="shrink-0" />
                  <span>{name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}