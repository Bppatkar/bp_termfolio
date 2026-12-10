'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, FolderKanban, Home, Mail } from 'lucide-react';

const DOCK_ITEMS = [
  { href: '/', label: 'Home', icon: Home, accent: '#10B981' },
  { href: '/projects', label: 'Projects', icon: FolderKanban, accent: '#3B82F6' },
  { href: '/resume', label: 'Resume', icon: FileText, accent: '#8B5CF6' },
  { href: '/contact', label: 'Contact', icon: Mail, accent: '#F59E0B' },
];

export default function AppleDock() {
  const pathname = usePathname();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <>
      {/* DESKTOP: macOS Sonoma Floating Magnification Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 hidden justify-center sm:flex">
        <nav
          aria-label="macOS Dock navigation"
          onMouseLeave={() => setHoveredIdx(null)}
          style={{ boxShadow: '0 16px 40px rgba(0, 0, 0, 0.28)' }}
          className="pointer-events-auto flex items-end gap-2 rounded-2xl border border-(--border) bg-(--surface)/85 px-3 py-2 backdrop-blur-2xl"
        >
          {DOCK_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            // Real macOS neighbor magnification physics
            let scale = 1;
            let liftY = 0;
            if (hoveredIdx !== null) {
              const dist = Math.abs(hoveredIdx - idx);
              if (dist === 0) {
                scale = 1.32;
                liftY = -10;
              } else if (dist === 1) {
                scale = 1.14;
                liftY = -4;
              }
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="group relative flex flex-col items-center px-1"
              >
                {/* Floating macOS Tooltip */}
                <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-(--border) bg-(--bg)/95 px-2.5 py-0.5 font-mono text-[10px] font-medium text-(--text-primary) opacity-0 shadow-md backdrop-blur-md transition-all duration-150 group-hover:-translate-y-1 group-hover:opacity-100">
                  {item.label}
                </span>

                {/* App Icon Tile */}
                <span
                  style={{
                    transform: `translateY(${liftY}px) scale(${scale})`,
                    borderColor: isActive ? 'var(--accent-border)' : undefined,
                    backgroundColor: isActive ? 'var(--accent-soft)' : undefined,
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-(--border) bg-(--bg)/90 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: isActive ? 'var(--accent)' : item.accent }}
                  />
                </span>

                {/* Active App Indicator Dot */}
                <span
                  className={`mt-1.5 h-1 w-1 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-(--accent) opacity-100 shadow-[0_0_8px_var(--accent)]'
                      : 'opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>
      </div>

      {/* MOBILE: iPhone Floating Frosted Tab Bar + Home Indicator */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex flex-col items-center px-4 sm:hidden">
        <nav
          aria-label="iOS bottom navigation"
          style={{ boxShadow: '0 12px 32px rgba(0, 0, 0, 0.25)' }}
          className="pointer-events-auto grid w-full max-w-sm grid-cols-4 gap-1 rounded-2xl border border-(--border) bg-(--surface)/90 p-1.5 backdrop-blur-2xl"
        >
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={
                  isActive
                    ? { backgroundColor: 'var(--accent-soft)' }
                    : undefined
                }
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 transition-all active:scale-95 ${
                  isActive
                    ? 'text-(--accent)'
                    : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Subtle iPhone Home Indicator Pill */}
        <div
          aria-hidden="true"
          className="mt-2 h-1 w-28 rounded-full bg-(--text-secondary)/30"
        />
      </div>
    </>
  );
}