export type AnimationEasing = "linear" | "easeOut" | "easeInOut" | "spring";

export type AnimationPreset = {
  duration: number;
  delay: number;
  easing: AnimationEasing;
  intensity: number;
  reducedMotion: "none" | "fade";
  sound?: string;
  autoPlay: boolean;
};

/** Neutral defaults. The visual identity belongs to the future feature tasks. */
export const ANIMATION_PRESETS = {
  fade: { duration: 0.22, delay: 0, easing: "easeOut", intensity: 1, reducedMotion: "fade", autoPlay: false },
  scale: { duration: 0.28, delay: 0, easing: "easeOut", intensity: 1, reducedMotion: "fade", autoPlay: false },
  slide: { duration: 0.3, delay: 0, easing: "easeOut", intensity: 1, reducedMotion: "fade", autoPlay: false },
  spring: { duration: 0.45, delay: 0, easing: "spring", intensity: 1, reducedMotion: "fade", autoPlay: false },
  cardEntrance: { duration: 0.32, delay: 0, easing: "easeOut", intensity: 1, reducedMotion: "fade", autoPlay: false },
} satisfies Record<string, AnimationPreset>;

export type AnimationPresetName = keyof typeof ANIMATION_PRESETS;

export function getAnimationPreset(name: AnimationPresetName, reducedMotion: boolean): AnimationPreset {
  const preset = ANIMATION_PRESETS[name];
  return reducedMotion
    ? { ...preset, duration: Math.min(preset.duration, 0.12), intensity: 0, reducedMotion: "fade" }
    : preset;
}
