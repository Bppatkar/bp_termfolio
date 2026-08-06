'use client';

import { TECH_STACK } from '@/lib/constants';

const ALL_TECH = TECH_STACK.flatMap((group) => group.items);

export default function TechMarquee() {
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-3">
        {[...ALL_TECH, ...ALL_TECH].map(({ name, Icon }, i) => (
          <span
            key={`${name}-${i}`}
            className="flex items-center gap-2 text-sm px-3 py-2 rounded border border-(--border) bg-black text-(--text-primary) whitespace-nowrap"
          >
            <Icon size={15} color="default" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
