"use client";

import { useMemo } from "react";
import { motion } from "motion/react";

type StarConfettiProps = { milestone: boolean; reducedMotion: boolean };
type Star = { id: number; side: "left" | "right"; startY: number; midX: number; endX: number; arcY: number; fallY: number; size: number; rotation: number; delay: number; color: string };

const palette = ["#eac26c", "#f4d58f", "#b88be8", "#77c9bc", "#fffdf7"];

function pseudoRandom(seed: number): number {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function createStars(count: number, milestone: boolean): Star[] {
  return Array.from({ length: count }, (_, index) => {
    const side = index % 2 === 0 ? "left" : "right";
    const random = (offset: number) => pseudoRandom(index * 17 + offset + (milestone ? 97 : 0));
    const startY = 5 + random(1) * 88;
    const endX = side === "left" ? 15 + random(2) * 78 : -(15 + random(2) * 78);
    const midX = endX * (0.4 + random(3) * 0.35);
    return {
      id: index,
      side,
      startY,
      midX,
      endX,
      arcY: -35 - random(4) * 125,
      fallY: 130 + random(5) * 260,
      size: 6 + random(6) * (milestone ? 12 : 9),
      rotation: (random(7) - 0.5) * 720,
      delay: (index % 5) * 0.055 + random(8) * 0.15,
      color: palette[index % palette.length],
    };
  });
}

export function StarConfetti({ milestone, reducedMotion }: StarConfettiProps) {
  const stars = useMemo(() => createStars(milestone ? 76 : 64, milestone), [milestone]);
  if (reducedMotion) return null;

  return (
    <div className="star-confetti" aria-hidden="true">
      {stars.map(star => {
        const startX = star.side === "left" ? -35 : 100;
        const midX = star.side === "left" ? star.midX : -star.midX;
        const endX = star.side === "left" ? star.endX : -star.endX;
        return (
          <motion.svg
            key={star.id}
            className="star-confetti__star"
            viewBox="0 0 100 100"
            style={{ left: `${startX}vw`, top: `${star.startY}vh`, width: star.size, height: star.size, color: star.color }}
            initial={{ opacity: 0, scale: 0.2, rotate: 0 }}
            animate={{
              opacity: [0, 1, 0.95, 0],
              scale: [0.2, 1.15, 0.95, 0.55],
              x: [0, `${midX}vw`, `${endX}vw`],
              y: [0, star.arcY, star.fallY],
              rotate: star.rotation,
            }}
            transition={{ duration: 0.95 + star.delay * 0.25, delay: star.delay, ease: "easeOut", times: [0, 0.22, 0.58, 1] }}
          >
            <path d="M50 3 L61 38 L98 38 L68 59 L79 96 L50 74 L21 96 L32 59 L2 38 L39 38 Z" fill="currentColor" />
          </motion.svg>
        );
      })}
    </div>
  );
}
