'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/theme/ThemeToggle';

const NAV_LINKS = [
  { href: '/projects', label: 'Projects' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-(--border)/80 bg-(--bg)/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-wide text-(--text-primary)"
          >
            <span className="h-2 w-2 rounded-full bg-(--accent) shadow-[0_0_10px_var(--accent)]" />
            <span>Bhanu.pratap</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 text-sm sm:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition ${
                    isActive
                      ? 'font-medium text-(--accent)'
                      : 'text-(--text-secondary) hover:text-(--text-primary)'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <ThemeToggle />
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 sm:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-(--border) bg-(--surface) text-(--text-primary) transition hover:border-(--accent)"
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Theme-Aware Full-Height Frosted Wall + Floating Menu */}
      {menuOpen && (
        <>
          <div
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
            style={{ backgroundColor: 'var(--backdrop)' }}
            className="fixed inset-x-0 top-14 z-40 h-[calc(100dvh-3.5rem)] bg-(--bg)/70 backdrop-blur-md sm:hidden"
          />
          <nav
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-14 z-50 border-b border-(--border) bg-(--bg)/95 px-4 py-4 shadow-lg backdrop-blur-xl sm:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm transition ${
                      isActive
                        ? 'bg-(--accent-soft) font-medium text-(--accent)'
                        : 'text-(--text-secondary) hover:bg-(--surface) hover:text-(--text-primary)'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>
        </>
      )}
    </>
  );
}
