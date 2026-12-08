import { Package } from 'lucide-react';
import { SiGithub, SiLeetcode } from '@icons-pack/react-simple-icons';
import { LinkedInIcon } from '@/components/ui/icons';
import { PROFILE } from '@/lib/constants';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: PROFILE.github,
    icon: SiGithub,
    colorClass: 'text-(--text-primary)',
    hoverBorder: 'hover:border-(--text-secondary)/50',
  },
  {
    name: 'LinkedIn',
    href: PROFILE.linkedin,
    icon: LinkedInIcon,
    colorClass: 'text-[#0A66C2]',
    hoverBorder: 'hover:border-[#0A66C2]/50',
  },
  {
    name: 'LeetCode',
    href: PROFILE.leetcode,
    icon: SiLeetcode,
    colorClass: 'text-[#FFA116]',
    hoverBorder: 'hover:border-[#FFA116]/50',
  },
  {
    name: 'npm',
    href: PROFILE.npm,
    icon: Package,
    colorClass: 'text-[#CB3837]',
    hoverBorder: 'hover:border-[#CB3837]/50',
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-(--border)/80">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6">
        <p className="text-xs text-(--text-secondary)">
          © {currentYear} {PROFILE.name}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {SOCIAL_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg border border-(--border) bg-(--surface) px-2.5 py-1.5 text-xs text-(--text-secondary) transition hover:text-(--text-primary) ${item.hoverBorder}`}
              >
                <span className={item.colorClass}>
                  <Icon size={13} />
                </span>
                <span>{item.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}