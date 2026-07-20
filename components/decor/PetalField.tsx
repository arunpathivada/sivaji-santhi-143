"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Petal = {
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  hue: string;
  rotate: number;
};

const HUES = ["#FF9A00", "#F57C00", "#FFB74D", "#E6C976"];

function MarigoldPetal({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 20 24" width="100%" height="100%" aria-hidden="true">
      <path
        d="M10 0 C15 6 15 14 10 24 C5 14 5 6 10 0 Z"
        fill={color}
        opacity="0.9"
      />
      <path d="M10 3 C13 8 13 15 10 22" stroke="#C9631B" strokeWidth="0.6" fill="none" opacity="0.5" />
    </svg>
  );
}

export default function PetalField({ count = 16 }: { count?: number }) {
  const reduce = useReducedMotion();
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate on the client only, to avoid SSR hydration mismatch.
    const next: Petal[] = Array.from({ length: count }).map(() => ({
      left: Math.random() * 100,
      size: 10 + Math.random() * 16,
      delay: Math.random() * 12,
      duration: 12 + Math.random() * 12,
      drift: (Math.random() - 0.5) * 120,
      hue: HUES[Math.floor(Math.random() * HUES.length)],
      rotate: Math.random() * 360,
    }));
    setPetals(next);
  }, [count]);

  if (reduce) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p, i) => (
        <motion.div
          key={i}
          className="absolute -top-10"
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 1.2 }}
          initial={{ y: -60, opacity: 0, rotate: p.rotate }}
          animate={{
            y: ["-6vh", "108vh"],
            x: [0, p.drift, 0],
            opacity: [0, 0.9, 0.9, 0],
            rotate: [p.rotate, p.rotate + 220],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <MarigoldPetal color={p.hue} />
        </motion.div>
      ))}
    </div>
  );
}
