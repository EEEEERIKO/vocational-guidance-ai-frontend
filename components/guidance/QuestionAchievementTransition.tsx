"use client";

import { ParticleCelebration } from "@/components/guidance/ParticleCelebration";
import type { CelebrationPreset } from "@/lib/animation/celebrationEngine";

export type AchievementEffect = CelebrationPreset;

type QuestionAchievementTransitionProps = {
  effect: AchievementEffect;
  reducedMotion: boolean;
  phaseChange?: boolean;
};

/** Visual-only feedback. It does not expose labels, controls, or test data. */
export function QuestionAchievementTransition({
  effect,
  reducedMotion,
  phaseChange = false,
}: QuestionAchievementTransitionProps) {
  return (
    <ParticleCelebration
      effect={effect}
      milestone={phaseChange}
      reducedMotion={reducedMotion}
    />
  );
}
