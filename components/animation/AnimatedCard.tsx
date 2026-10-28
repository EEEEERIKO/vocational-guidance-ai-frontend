"use client";

import { motion, type PanInfo } from "motion/react";
import type { PropsWithChildren } from "react";
import { getAnimationPreset } from "@/lib/animation/presets";
import { useAnimationInfrastructure } from "@/components/animation/AnimationInfrastructureProvider";

type AnimatedCardProps = PropsWithChildren<{
  className?: string;
  /** Deliberately opt-in: real assessment cards are not enabled by this infrastructure task. */
  interactive?: boolean;
  onSwipe?: (direction: "left" | "right", info: PanInfo) => void;
}>;

/** Future card primitive. It is not mounted by the questionnaire yet. */
export function AnimatedCard({ children, className, interactive = false, onSwipe }: AnimatedCardProps) {
  const { reducedMotion } = useAnimationInfrastructure();
  const preset = getAnimationPreset("cardEntrance", reducedMotion);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: preset.duration, ease: "easeOut" }}
      drag={interactive && !reducedMotion ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_, info) => {
        if (!interactive || Math.abs(info.offset.x) < 80 || !onSwipe) return;
        onSwipe(info.offset.x < 0 ? "left" : "right", info);
      }}
    >
      {children}
    </motion.div>
  );
}
