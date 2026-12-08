import { FileText } from 'lucide-react';
import { TECH_STACK, EXPERIENCE } from '@/lib/constants';

const ALL_SKILLS = TECH_STACK.flatMap((g) => g.items);

export default function ResumePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-semibold mb-4">My Resume / CV</h1>
      <p className="text-(--text-primary) leading-relaxed mb-8">
        I&apos;m a JavaScript developer building production-grade web
        applications with the MERN stack and Next.js. Below you can find my tech
        stack and work history.
      </p>

      <section className="mb-10">
        <p className="text-xs uppercase tracking-wide text-(--text-secondary) mb-1">
          Skills
        </p>
        <p className="text-sm text-(--text-secondary) mb-4">
          Frameworks, libraries, and tools I have experience with.
        </p>
        <div className="flex flex-wrap gap-2">
          {ALL_SKILLS.map(({ name, Icon }) => (
            <span
              key={name}
              className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded border border-(--border) text-(--text-primary)"
            >
              <Icon size={13} color="default" />
              {name}
            </span>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs uppercase tracking-wide text-(--text-secondary)">
            Work History
          </p>
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-1.5 text-xs text-(--accent) underline"
          >
            <FileText size={12} /> download resume
          </a>
        </div>
        <div className="space-y-6">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.company}
              className="border-l-2 border-(--accent) pl-4"
            >
              <h3 className="font-semibold text-(--text-primary)">
                {exp.role}
              </h3>
              <p className="text-sm text-(--accent)">
                {exp.company} · {exp.location}
              </p>
              <p className="text-xs text-(--text-secondary) mb-2">
                {exp.duration}
              </p>
              <ul className="space-y-1">
                {exp.points.map((point, i) => (
                  <li
                    key={i}
                    className="text-sm text-(--text-secondary) leading-relaxed flex gap-2"
                  >
                    <span className="text-(--accent)">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
