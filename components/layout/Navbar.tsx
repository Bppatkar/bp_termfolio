'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/theme/ThemeToggle';

const ROUTE_LABEL: Record<string, string> = {
  '/': 'Overview',
  '/projects': 'Systems',
  '/resume': 'Resume',
  '/contact': 'Contact',
};

export default function Navbar() {
  const pathname = usePathname();
  const [clock, setClock] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setClock(formatted);
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const currentLabel = ROUTE_LABEL[pathname] ?? 'Portfolio';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-(--border)/80 bg-(--bg)/80 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Brand + Active App Window Name */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wide text-(--text-primary)"
          >
            <span className="h-2 w-2 rounded-full bg-(--accent) shadow-[0_0_10px_var(--accent)]" />
            <span>Bhanu.pratap</span>
          </Link>

          <span className="hidden text-(--border) sm:inline">/</span>
          <span className="hidden font-mono text-[11px] text-(--text-secondary) sm:inline">
            {currentLabel}
          </span>
        </div>

        {/* Right: macOS Live Status Clock + Theme Toggle */}
        <div className="flex items-center gap-3">
          {clock && (
            <span className="hidden rounded-md border border-(--border)/70 bg-(--surface) px-2.5 py-1 font-mono text-[11px] text-(--text-secondary) sm:inline-flex">
              {clock}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-(--accent-border) bg-(--accent-soft) px-2.5 py-0.5 font-mono text-[10px] font-medium text-(--accent) sm:hidden">
            <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
            {currentLabel}
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}