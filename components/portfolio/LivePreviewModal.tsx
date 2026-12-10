'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Loader2,
  Lock,
  Monitor,
  RefreshCw,
  Smartphone,
} from 'lucide-react';

interface LivePreviewModalProps {
  title: string;
  url: string;
  onClose: () => void;
}

export default function LivePreviewModal({
  title,
  url,
  onClose,
}: LivePreviewModalProps) {
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleReload = () => {
    setLoading(true);
    setReloadKey((prev) => prev + 1);
  };

  const cleanHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${title}`}
      className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-5"
    >
      {/* Frosted Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{ backgroundColor: 'var(--backdrop)' }}
        className="fixed inset-0 backdrop-blur-md"
      />

      {/* macOS Safari-Style Preview Window */}
      <div
        style={{ boxShadow: '0 24px 70px rgba(0, 0, 0, 0.45)' }}
        className={`animate-mac-zoom relative z-10 flex flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--surface) backdrop-blur-2xl transition-all duration-300 ${
          expanded
            ? 'h-[95dvh] w-[98vw]'
            : 'h-[86dvh] w-full max-w-6xl'
        }`}
      >
        {/* Top Browser Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-(--border) bg-(--bg)/90 px-3 py-2.5 sm:px-4">
          {/* Left: Traffic Lights (Red = Close, Green = Expand) */}
          <div className="group flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              title="Close preview (Esc)"
              aria-label="Close preview"
              className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-[#FF5F56] text-[10px] font-bold leading-none text-black/75 transition-transform hover:scale-110 sm:h-3 sm:w-3"
            >
              <span className="opacity-70 sm:opacity-0 sm:group-hover:opacity-100">
                ×
              </span>
            </button>
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rounded-full bg-[#FFBD2E]/50 sm:h-3 sm:w-3"
            />
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              title={expanded ? 'Restore size' : 'Expand window'}
              aria-label={expanded ? 'Restore size' : 'Expand window'}
              className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-[#27C93F] text-[10px] font-bold leading-none text-black/75 transition-transform hover:scale-110 sm:h-3 sm:w-3"
            >
              <span className="opacity-70 sm:opacity-0 sm:group-hover:opacity-100">
                {expanded ? '↙' : '+'}
              </span>
            </button>
          </div>

          {/* Center: Safari Address Pill */}
          <div className="flex min-w-0 flex-1 max-w-xl items-center justify-between gap-2 rounded-lg border border-(--border) bg-(--surface) px-2.5 py-1">
            <div className="flex min-w-0 items-center gap-1.5">
              <Lock className="h-3 w-3 shrink-0 text-(--accent)" />
              <span className="truncate font-mono text-[11px] text-(--text-secondary)">
                {cleanHost}
              </span>
            </div>
            <button
              type="button"
              onClick={handleReload}
              title="Reload preview"
              aria-label="Reload preview"
              className="shrink-0 cursor-pointer text-(--text-secondary) transition hover:text-(--text-primary)"
            >
              <RefreshCw
                className={`h-3 w-3 ${loading ? 'animate-spin text-(--accent)' : ''}`}
              />
            </button>
          </div>

          {/* Right: Desktop/Mobile Switcher + Open in New Tab */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden items-center rounded-lg border border-(--border) bg-(--surface) p-0.5 sm:flex">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                title="Desktop viewport"
                aria-label="Desktop viewport"
                style={
                  viewport === 'desktop'
                    ? {
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }
                    : undefined
                }
                className={`cursor-pointer rounded-md p-1 transition ${
                  viewport === 'desktop'
                    ? ''
                    : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                title="Mobile viewport (390px)"
                aria-label="Mobile viewport"
                style={
                  viewport === 'mobile'
                    ? {
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }
                    : undefined
                }
                className={`cursor-pointer rounded-md p-1 transition ${
                  viewport === 'mobile'
                    ? ''
                    : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-(--text-primary) px-2.5 py-1.5 font-mono text-[11px] font-medium text-(--bg) transition hover:opacity-90"
            >
              <span className="hidden sm:inline">Open</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Live App Viewport */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-(--bg)">
          {/* Loading Overlay */}
          {loading && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-(--bg)/90 px-6 text-center backdrop-blur-sm">
              <Loader2 className="h-6 w-6 animate-spin text-(--accent)" />
              <div>
                <p className="text-xs font-medium text-(--text-primary)">
                  Loading {title}...
                </p>
                <p className="mt-1 font-mono text-[11px] text-(--text-secondary)">
                  Free-tier servers may take a few seconds · Or click Open ↗
                </p>
              </div>
            </div>
          )}

          {/* Iframe Container (Switches cleanly between Desktop & iPhone Frame) */}
          <div
            className={`relative h-full transition-all duration-300 ${
              viewport === 'mobile'
                ? 'my-3 h-[calc(100%-24px)] w-[390px] max-w-[92%] overflow-hidden rounded-[28px] border-4 border-(--border) shadow-2xl'
                : 'w-full'
            }`}
          >
            <iframe
              key={`${url}-${reloadKey}`}
              src={url}
              title={`Live preview of ${title}`}
              onLoad={() => setLoading(false)}
              className="h-full w-full border-0 bg-white"
              allow="clipboard-read; clipboard-write"
            />
          </div>
        </div>
      </div>
    </div>
  );
}