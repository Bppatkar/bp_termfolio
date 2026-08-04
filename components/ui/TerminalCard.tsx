'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const LINES = [
  { cmd: 'whoami', output: ['bhanu.patkar'] },
  {
    cmd: 'cat role.txt',
    output: ['javascript developer', 'MERN & Next.js stack'],
  },
  {
    cmd: 'ls repos/ --stars',
    output: [
      'JS_Knowledge ★ 1',
      'learning_c_cpp_dsa ★ 2',
      '110+ repositories total',
    ],
  },
  {
    cmd: 'cat leetcode.txt',
    output: ['169+ problems solved · rank #1,001,252'],
  },
];

export default function TerminalCard() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= LINES.length) return;
    const timer = setTimeout(() => {
      setVisibleLines((prev) => prev + 1);
    }, 600);
    return () => clearTimeout(timer);
  }, [visibleLines]);

  return (
    <div className="  w-full max-w-2xl border border-(--border) rounded-lg overflow-hidden bg-(--bg-elevated)">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-(--border)">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <p className="font-mono-terminal text-xs text-(--text-secondary)">
          Bppatkar@portfolio · zsh
        </p>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-(--neon) animate-pulse" />
          <span className="font-mono-terminal text-xs text-(--text-secondary)">
            online
          </span>
        </div>
      </div>

      {/* Terminal body */}
      <div className="p-5  font-mono-terminal text-sm space-y-3 min-h-45 lg:min-h-40">
        {LINES.slice(0, visibleLines).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-(--neon)">
              <span className="text-(--text-secondary)">$</span> {line.cmd}
            </p>
            {line.output.map((out, j) => (
              <p key={j} className="text-(--text-secondary) pl-4">
                {out}
              </p>
            ))}
          </motion.div>
        ))}

        {visibleLines >= LINES.length && (
          <p className="text-(--neon)">
            <span className="text-(--text-secondary)">$</span> scroll
            <span className="cursor-blink">▍</span>
          </p>
        )}
      </div>
    </div>
  );
}
