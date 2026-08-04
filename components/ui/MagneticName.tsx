'use client';

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  MotionValue,
} from 'framer-motion';
import { useRef } from 'react';
import { PROFILE } from '@/lib/constants';

const NAME = PROFILE.name;

function Letter({
  char,
  mouseX,
}: {
  char: string;
  mouseX: MotionValue<number>;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const distance = useTransform(mouseX, (val) => {
    if (!ref.current) return Infinity;
    const rect = ref.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    return val - center;
  });

  const yRaw = useTransform(distance, [-80, 0, 80], [0, -10, 0]);
  const scaleRaw = useTransform(distance, [-80, 0, 80], [1, 1.2, 1]);

  const y = useSpring(yRaw, { stiffness: 300, damping: 20, mass: 0.5 });
  const scale = useSpring(scaleRaw, { stiffness: 300, damping: 20, mass: 0.5 });

  return (
    <motion.span
      ref={ref}
      style={{ y, scale, display: 'inline-block' }}
      className="origin-bottom"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
}

export default function MagneticName() {
  const mouseX = useMotionValue(Infinity);

  return (
    <h1
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold font-mono-terminal glow-text mb-2 whitespace-nowrap cursor-default"
    >
      {NAME.split('').map((char, i) => (
        <Letter key={i} char={char} mouseX={mouseX} />
      ))}
    </h1>
  );
}
