'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ABOUT_INTRO,
  ABOUT_OPEN_TO,
  ABOUT_STATUS,
  TECH_STACK,
} from '@/lib/constants';
import TechMarquee from '../ui/TechMarquee';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const stackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.tech-badge',
        { opacity: 0, y: 20, scale: 0.7 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: stackRef.current,
            start: 'top 85%',
          },
        }
      );

      // Fonts/layout shift ke baad trigger positions recalculate karo
      window.addEventListener('load', () => ScrollTrigger.refresh());
    },
    { scope: stackRef }
  );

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

        {/* Tech stack with staggered icon reveal */}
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
