'use client';

interface AnimatedNameProps {
  name: string;
}

export default function AnimatedName({ name }: AnimatedNameProps) {
  const words = name.split(' ');
  let globalCharIndex = 0;

  return (
    <h1
      aria-label={name}
      className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-3xl font-semibold leading-[1.15] tracking-tight text-(--text-primary) sm:text-5xl"
    >
      {words.map((word, wordIdx) => {
        const isFirstWord = wordIdx === 0;

        return (
          <span
            key={`${word}-${wordIdx}`}
            className={`relative inline-flex whitespace-nowrap ${
              isFirstWord ? 'px-2 py-0.5' : ''
            }`}
          >
            {/* Hand-drawn Pencil Sketch Oval around First Name */}
            {isFirstWord && (
              <svg
                aria-hidden="true"
                viewBox="0 0 210 78"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] overflow-visible"
              >
                {/* Main hand-drawn rough loop */}
                <path
                  d="M 24 14 C 66 2, 168 3, 194 24 C 212 39, 196 66, 134 72 C 74 78, 12 68, 8 42 C 5 22, 34 10, 82 9"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-pencil-draw"
                  style={{ animationDelay: '2.35s' }}
                />
                {/* Second faint over-sketch stroke like real pencil */}
                <path
                  d="M 18 22 C 62 7, 174 8, 198 30 C 208 46, 178 70, 114 73"
                  stroke="var(--accent)"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  className="animate-pencil-draw"
                  style={{ animationDelay: '2.55s' }}
                />
              </svg>
            )}

            {/* Ups & Downs Kinetic Letters */}
            {word.split('').map((char, charIdx) => {
              const idx = globalCharIndex++;
              const startY = idx % 2 === 0 ? '-16px' : '16px';
              const startR = idx % 2 === 0 ? '-5deg' : '5deg';
              // Intro (1.9s) khatam hote hi wave start hogi
              const delay = `${1.95 + idx * 0.032}s`;

              return (
                <span
                  key={`${char}-${charIdx}`}
                  className="animate-letter-wave inline-block transition-transform duration-200 hover:-translate-y-1 hover:text-(--accent)"
                  style={
                    {
                      animationDelay: delay,
                      '--start-y': startY,
                      '--start-r': startR,
                    } as React.CSSProperties
                  }
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}