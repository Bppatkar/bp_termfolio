'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { SiGithub, SiLeetcode } from '@icons-pack/react-simple-icons';
import { LinkedInIcon } from '../ui/icons';
import TerminalCard from '@/components/ui/TerminalCard';
import MagneticName from '@/components/ui/MagneticName';

const STATS = [
  { label: 'repositories', value: '120+' },
  { label: 'contributions', value: '2.2k+' },
  { label: 'problems solved', value: '169+' },
  { label: 'projects built', value: '20+' },
];

export default function Hero() {
  return (
    <section className="relative min-h-dvh flex flex-col justify-center px-4 sm:px-6 py-10 sm:py-14 lg:py-6 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-10 items-center">
        {/* Left column: text + stats + CTAs */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono-terminal text-xs sm:text-sm text-(--neon) mb-2"
          >
            {'> whoami'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <MagneticName />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-mono-terminal text-sm sm:text-base lg:text-base text-(--text-secondary) mb-5 sm:mb-6"
          >
            JavaScript Developer · building scalable web apps with Next.js,
            TypeScript &amp; MERN Stack.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-(--border) rounded-lg p-2.5 sm:p-3 text-center hover:border-(--neon) hover:neon-glow-border transition"
              >
                <p className="font-mono-terminal text-lg sm:text-xl font-bold text-(--neon) neon-glow">
                  {stat.value}
                </p>
                <p className="text-[10px] sm:text-xs text-(--text-secondary) mt-0.5 sm:mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a
              href="#projects"
              className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-(--neon) text-black font-mono-terminal text-sm sm:text-base font-semibold rounded hover:opacity-90 transition"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border border-(--border) font-mono-terminal text-sm sm:text-base rounded hover:border-(--neon) hover:text-(--neon) transition"
            >
              <Download size={16} /> Resume
            </a>

            {/* Social links */}
            <div className="flex items-center gap-3 sm:gap-4 ml-1 sm:ml-2">
              <a
                href="https://github.com/Bppatkar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-(--text-secondary) hover:text-(--neon) transition"
              >
                <SiGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/bppatkar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-(--text-secondary) hover:text-(--neon) transition"
              >
                <LinkedInIcon size={20} />
              </a>
              <a
                href="https://leetcode.com/u/Bppatkar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-(--text-secondary) hover:text-(--neon) transition"
              >
                <SiLeetcode size={20} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right column: terminal card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <TerminalCard />
        </motion.div>
      </div>
    </section>
  );
}
