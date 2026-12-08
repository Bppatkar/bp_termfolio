'use client';

import { useEffect, useState } from 'react';

const GREETINGS = [
  'Hello',
  'नमस्ते',
  'Bonjour',
  'Hola',
  'こんにちは',
  'Ciao',
  'Hello.',
];

export default function HelloIntro() {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const stepInterval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= GREETINGS.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 240);

    const exitTimer = setTimeout(() => {
      setExiting(true);
      document.body.style.overflow = '';
    }, 1900);

    const doneTimer = setTimeout(() => {
      setDone(true);
    }, 2450);

    return () => {
      clearInterval(stepInterval);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (done) return null;

  const handleSkip = () => {
    setExiting(true);
    document.body.style.overflow = '';
    setTimeout(() => setDone(true), 450);
  };

  return (
    <div
      onClick={handleSkip}
      role="status"
      aria-label="Welcome greeting"
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-(--bg) text-(--text-primary) transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Theme-Aware Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, var(--hub-glow), transparent 55%)',
        }}
      />

      {/* Active Greeting */}
      <div className="relative z-10 flex items-center gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-(--accent) shadow-[0_0_16px_var(--accent)]" />
        <span
          key={GREETINGS[index]}
          className="animate-hello-word text-4xl font-light tracking-tight sm:text-6xl"
        >
          {GREETINGS[index]}
        </span>
      </div>

      {/* Subtle Bottom Hint */}
      <p className="absolute bottom-8 font-mono text-[11px] uppercase tracking-widest text-(--text-secondary)">
        Bhanu Pratap Patkar · Click to skip
      </p>
    </div>
  );
}