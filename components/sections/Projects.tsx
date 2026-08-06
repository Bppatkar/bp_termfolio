'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileCode } from 'lucide-react';
import { PROJECTS, CATEGORIES, type Project } from '@/lib/projects';
import ProjectModal from '@/components/ui/ProjectModal';

export default function Projects() {
  const [filter, setFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative px-4 sm:px-6 py-20 sm:py-28">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono-terminal text-sm text-(--neon) mb-3">
          {'// projects'}
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8">
          {`ls projects/ (${filtered.length})`}
        </h2>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`font-mono-terminal text-xs px-3 py-1.5 rounded border transition ${
                filter === cat.value
                  ? 'border-(--neon) text-(--neon) bg-(--neon-dim)'
                  : 'border-(--border) text-(--text-secondary) hover:border-(--neon) hover:text-(--neon)'
              }`}
            >
              --{cat.label}
            </button>
          ))}
        </div>

        {/* File list */}
        <div className="grid sm:grid-cols-2 gap-3">
          {filtered.map((project, i) => (
            <motion.button
              key={project.title}
              onClick={() => setSelected(project)}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              className="text-left flex items-start gap-3 p-4 border border-(--border) rounded-lg hover:border-(--neon) hover:neon-glow-border transition group"
            >
              <FileCode size={18} className="text-(--neon) shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-mono-terminal text-sm text-(--text-primary) truncate group-hover:text-(--neon) transition">
                  {project.title}
                </p>
                <p className="font-mono-terminal text-xs text-(--text-secondary) mt-1">
                  {project.category} · click to open
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
