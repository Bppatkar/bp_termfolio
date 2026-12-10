'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  Flame,
  RefreshCw,
  Trophy,
} from 'lucide-react';
import { SiGithub, SiLeetcode } from '@icons-pack/react-simple-icons';
import { PROFILE } from '@/lib/constants';

interface Submission {
  title: string;
  statusDisplay: string;
  lang: string;
}

interface StatsData {
  github: {
    publicRepos: number;
    followers: number;
    currentStreak: number;
    longestStreak: number;
    yearlyContributions: Record<string, number>;
  };
  leetcode: {
    solved: number;
    easy: number;
    medium: number;
    hard: number;
    ranking?: number;
    recentSubmissions?: Submission[];
    totals?: { easy: number; medium: number; hard: number };
  };
  lastUpdated?: string;
}

export default function CodingStats() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch('/stats.json')
      .then((res) => {
        if (!res.ok) throw new Error('Stats not available');
        return res.json() as Promise<Partial<StatsData>>;
      })
      .then((data) => {
        if (cancelled) return;
        if (data?.github && data?.leetcode) {
          setStats(data as StatsData);
          const years = Object.keys(data.github.yearlyContributions || {}).sort(
            (a, b) => Number(b) - Number(a)
          );
          if (years[0]) setSelectedYear(years[0]);
        } else {
          setStats(null);
        }
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setStats(null);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <section
        id="coding-stats"
        className="scroll-mt-20 border-t border-(--border)/80 py-16"
      >
        <div className="mb-10 space-y-2">
          <div className="h-3 w-32 animate-pulse rounded bg-(--border)" />
          <div className="h-8 w-64 animate-pulse rounded bg-(--border)" />
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="h-80 animate-pulse rounded-2xl border border-(--border) bg-(--surface)" />
          <div className="h-80 animate-pulse rounded-2xl border border-(--border) bg-(--surface)" />
        </div>
      </section>
    );
  }

  // Real data sync hone se pehle koi fake/hardcoded stats nahi dikhenge
  if (!stats) return null;

  const { github: gh, leetcode: lc } = stats;

  const yearlyEntries = Object.entries(gh.yearlyContributions || {}).sort(
    (a, b) => Number(b[0]) - Number(a[0])
  );
  const activeYear = selectedYear || yearlyEntries[0]?.[0] || '';
  const activeYearCount = activeYear
    ? gh.yearlyContributions?.[activeYear] ?? 0
    : 0;
  const maxYearCount = Math.max(
    1,
    ...yearlyEntries.map(([, count]) => count)
  );
  const totalGhContributions = yearlyEntries.reduce(
    (sum, [, count]) => sum + count,
    0
  );

  const solvedSafe = Math.max(1, lc.solved);
  const easyArc = (lc.easy / solvedSafe) * 100;
  const mediumArc = (lc.medium / solvedSafe) * 100;
  const hardArc = (lc.hard / solvedSafe) * 100;

  const lcGrandTotal = lc.totals
    ? lc.totals.easy + lc.totals.medium + lc.totals.hard
    : null;

  const updatedLabel = stats.lastUpdated
    ? new Date(stats.lastUpdated).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;

  const tiers = [
    {
      label: 'Easy',
      val: lc.easy,
      total: lc.totals?.easy,
      color: '#10b981',
    },
    {
      label: 'Medium',
      val: lc.medium,
      total: lc.totals?.medium,
      color: '#f59e0b',
    },
    {
      label: 'Hard',
      val: lc.hard,
      total: lc.totals?.hard,
      color: '#ef4444',
    },
  ];

  return (
    <section
      id="coding-stats"
      className="scroll-mt-20 border-t border-(--border)/80 py-16"
    >
      {/* Header */}
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">
            Coding Telemetry
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
            GitHub & LeetCode Activity
          </h2>
        </div>

        {updatedLabel && (
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-(--border) bg-(--surface) px-3 py-1 font-mono text-[11px] text-(--text-secondary)">
            <RefreshCw className="h-3 w-3 text-(--accent)" />
            <span>Synced via GitHub Actions · {updatedLabel}</span>
          </div>
        )}
      </div>

      {/* Two Balanced Frosted Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Card 1: GitHub Activity */}
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="flex flex-col justify-between rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-xl transition-colors hover:border-(--accent-border) sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-(--border)/80 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--bg) text-(--text-primary)">
                  <SiGithub size={18} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-(--text-primary)">
                    GitHub Contributions
                  </h3>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-(--accent) hover:underline"
                  >
                    @Bppatkar
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {yearlyEntries.length > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-(--accent-border) bg-(--accent-soft) px-2.5 py-1 font-mono text-[10px] font-medium text-(--accent)">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-(--accent)" />
                  {totalGhContributions.toLocaleString()} total
                </span>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-(--border) bg-(--bg) p-3">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-(--text-secondary)">
                  <Flame className="h-3.5 w-3.5 text-amber-500" />
                  Streak
                </div>
                <div className="mt-1.5 font-mono text-lg font-semibold text-(--text-primary)">
                  {gh.currentStreak}d
                </div>
              </div>

              <div className="rounded-xl border border-(--border) bg-(--bg) p-3">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-(--text-secondary)">
                  <Trophy className="h-3.5 w-3.5 text-(--accent)" />
                  Longest
                </div>
                <div className="mt-1.5 font-mono text-lg font-semibold text-(--text-primary)">
                  {gh.longestStreak}d
                </div>
              </div>

              <div className="rounded-xl border border-(--border) bg-(--bg) p-3">
                <div className="font-mono text-[10px] text-(--text-secondary)">
                  Public Repos
                </div>
                <div className="mt-1.5 font-mono text-lg font-semibold text-(--text-primary)">
                  {gh.publicRepos}
                </div>
              </div>

              {activeYear && (
                <div className="rounded-xl border border-(--border) bg-(--bg) p-3">
                  <div className="font-mono text-[10px] text-(--text-secondary)">
                    Year {activeYear}
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-semibold text-(--accent)">
                    {activeYearCount.toLocaleString()}
                  </div>
                </div>
              )}
            </div>

            {yearlyEntries.length > 0 && (
              <div className="mt-5 rounded-xl border border-(--border) bg-(--bg) p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-(--text-secondary)">
                    Yearly Contribution Velocity
                  </span>
                  <span className="font-mono text-[10px] text-(--accent)">
                    Click year to inspect
                  </span>
                </div>

                <div className="space-y-2.5">
                  {yearlyEntries.map(([year, count]) => {
                    const isSelected = year === activeYear;
                    const pct = Math.max(
                      6,
                      Math.round((count / maxYearCount) * 100)
                    );

                    return (
                      <button
                        key={year}
                        type="button"
                        onClick={() => setSelectedYear(year)}
                        className={`group flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-left transition ${
                          isSelected ? 'bg-(--surface)' : 'hover:bg-(--surface)/60'
                        }`}
                      >
                        <span
                          className={`w-10 font-mono text-xs ${
                            isSelected
                              ? 'font-semibold text-(--accent)'
                              : 'text-(--text-secondary)'
                          }`}
                        >
                          {year}
                        </span>

                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-(--border)/60">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isSelected ? 'bg-(--accent)' : 'bg-(--text-secondary)/45'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <span
                          className={`w-14 text-right font-mono text-xs ${
                            isSelected
                              ? 'font-semibold text-(--text-primary)'
                              : 'text-(--text-secondary)'
                          }`}
                        >
                          {count >= 1000
                            ? `${(count / 1000).toFixed(1)}k`
                            : count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <p className="mt-4 font-mono text-[11px] text-(--text-secondary)">
            Live GitHub GraphQL telemetry synced via automated workflow.
          </p>
        </div>

        {/* Card 2: LeetCode Progress */}
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="flex flex-col justify-between rounded-2xl border border-(--border) bg-(--surface) p-5 backdrop-blur-xl transition-colors hover:border-(--accent-border) sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-(--border)/80 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--bg) text-[#FFA116]">
                  <SiLeetcode size={18} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-(--text-primary)">
                    LeetCode DSA Progress
                  </h3>
                  <a
                    href={PROFILE.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#FFA116] hover:underline"
                  >
                    @Bppatkar
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {typeof lc.ranking === 'number' && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--bg) px-2.5 py-1 font-mono text-[10px] text-(--text-secondary)">
                  <Award className="h-3 w-3 text-[#FFA116]" />
                  Rank #{lc.ranking.toLocaleString()}
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-col items-center gap-5 rounded-xl border border-(--border) bg-(--bg) p-4 sm:flex-row">
              <div className="relative h-24 w-24 shrink-0">
                <svg viewBox="0 0 36 36" className="h-24 w-24 -rotate-90">
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray={`${easyArc} 100`}
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeDasharray={`${mediumArc} 100`}
                    strokeDashoffset={`${-easyArc}`}
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3"
                    strokeDasharray={`${hardArc} 100`}
                    strokeDashoffset={`${-(easyArc + mediumArc)}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-xl font-bold leading-none text-(--text-primary)">
                    {lc.solved}
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] text-(--text-secondary)">
                    solved
                  </span>
                </div>
              </div>

              <div className="w-full flex-1 space-y-2.5">
                {tiers.map((tier) => {
                  const pct = tier.total
                    ? Math.min(100, (tier.val / Math.max(1, tier.total)) * 100)
                    : Math.min(100, (tier.val / solvedSafe) * 100);

                  return (
                    <div key={tier.label} className="space-y-1">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span
                          className="font-medium"
                          style={{ color: tier.color }}
                        >
                          {tier.label}
                        </span>
                        <span className="text-(--text-secondary)">
                          <strong className="text-(--text-primary)">
                            {tier.val}
                          </strong>
                          {tier.total ? `/${tier.total}` : ''}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-(--border)/70">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: tier.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {lc.recentSubmissions && lc.recentSubmissions.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-(--text-secondary)">
                  <Activity className="h-3 w-3 text-(--accent)" />
                  Recent Submissions
                </p>
                <div className="space-y-1.5">
                  {lc.recentSubmissions.slice(0, 3).map((sub, idx) => (
                    <div
                      key={`${sub.title}-${idx}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-(--border) bg-(--bg) px-3 py-2 text-xs"
                    >
                      <span className="truncate font-medium text-(--text-primary)">
                        {sub.title}
                      </span>
                      <div className="flex shrink-0 items-center gap-2 font-mono text-[10px]">
                        <span
                          className={
                            sub.statusDisplay === 'Accepted'
                              ? 'font-medium text-emerald-500'
                              : 'text-amber-500'
                          }
                        >
                          {sub.statusDisplay}
                        </span>
                        <span className="rounded border border-(--border) px-1.5 py-0.5 text-(--text-secondary)">
                          {sub.lang}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="mt-4 font-mono text-[11px] text-(--text-secondary)">
            {lcGrandTotal
              ? `${((lc.solved / lcGrandTotal) * 100).toFixed(1)}% of ${lcGrandTotal.toLocaleString()} catalog problems · JavaScript DSA track.`
              : 'JavaScript DSA track · Live LeetCode GraphQL telemetry.'}
          </p>
        </div>
      </div>
    </section>
  );
}