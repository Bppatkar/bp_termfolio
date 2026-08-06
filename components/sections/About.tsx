'use client';

import { motion } from 'framer-motion';
import TechMarquee from '../ui/TechMarquee';
import {
  ABOUT_INTRO,
  ABOUT_OPEN_TO,
  ABOUT_STATUS,
  EXPERIENCE,
} from '@/lib/constants';

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-dvh flex flex-col justify-center px-4 sm:px-6 py-16 sm:py-20 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono-terminal text-sm text-(--neon) mb-3"
        >
          {'// about'}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-10 leading-snug"
        >
          {ABOUT_INTRO}
        </motion.h2>

        {/* Tech stack marquee */}
        <div className="mb-10">
          <p className="font-mono-terminal text-xs text-(--neon) mb-4">
            $ ls -la stack/
          </p>
          <TechMarquee />
        </div>

        {/* Currently + open to */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          <p className="text-sm sm:text-base text-(--text-secondary) leading-relaxed">
            <span className="text-(--neon) font-mono-terminal text-xs mr-2">
              $ cat status.log
            </span>
            {ABOUT_STATUS}
          </p>
          <p className="text-sm sm:text-base text-(--text-secondary) leading-relaxed">
            <span className="text-(--neon) font-mono-terminal text-xs mr-2">
              $ cat contact.txt
            </span>
            {ABOUT_OPEN_TO}
          </p>
        </motion.div>

        {/* Experience timeline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10"
        >
          <p className="font-mono-terminal text-xs text-(--neon) mb-4">
            $ cat experience.log
          </p>
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.company}
              className="border border-(--border) rounded-lg p-5 hover:border-(--neon) transition"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-semibold text-(--text-primary)">
                  {exp.role}
                </h3>
                <span className="font-mono-terminal text-xs text-(--text-secondary)">
                  {exp.duration}
                </span>
              </div>
              <p className="text-sm text-(--neon) mb-3">
                {exp.company} · {exp.location}
              </p>
              <ul className="space-y-2">
                {exp.points.map((point, i) => (
                  <li
                    key={i}
                    className="text-sm text-(--text-secondary) leading-relaxed flex gap-2"
                  >
                    <span className="text-(--neon)">▸</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.a
          href="#projects"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-mono-terminal text-sm text-(--neon) inline-flex items-center gap-2 mt-8 hover:underline"
        >
          {'$ cd ../projects'} <span className="cursor-blink">▍</span>
        </motion.a>
      </div>
    </section>
  );
}