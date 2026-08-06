'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import type { Project } from '@/lib/projects';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto border border-(--border) rounded-lg bg-(--bg-elevated)"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-(--border) sticky top-0 bg-(--bg-elevated)">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <p className="font-mono-terminal text-xs text-(--text-secondary) truncate max-w-[60%]">
                {project.title}
              </p>
              <button
                onClick={onClose}
                className="text-(--text-secondary) hover:text-(--neon) transition"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 font-mono-terminal text-sm space-y-5">
              <div>
                <p className="text-(--neon) mb-2">$ cat readme.md</p>
                <h2 className="font-sans font-bold text-lg text-(--text-primary) mb-2">
                  {project.title}
                </h2>
                <p className="font-sans text-(--text-secondary) leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <p className="text-(--neon) mb-2">$ ls tech/</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded bg-black border border-(--border) text-(--text-primary)"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-(--neon) mb-2">$ cat features.log</p>
                <ul className="font-sans space-y-1.5">
                  {project.features.map((f, i) => (
                    <li
                      key={i}
                      className="text-(--text-secondary) text-sm flex gap-2"
                    >
                      <span className="text-(--neon)">▸</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-(--neon) text-black font-semibold rounded text-sm hover:opacity-90 transition"
                >
                  <ExternalLink size={14} /> live demo
                </a>
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-(--border) rounded text-sm hover:border-(--neon) hover:text-(--neon) transition"
                >
                  <SiGithub size={14} /> source code
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
