"use client";

import { Particles, ParticlesProvider } from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import type { CSSProperties } from "react";
import { useAnimationInfrastructure } from "@/components/animation/AnimationInfrastructureProvider";

type ParticlesEffectProps = {
  id: string;
  options: ISourceOptions;
  className?: string;
  style?: CSSProperties;
  enabled?: boolean;
};

/** Inert unless explicitly enabled by a future effect. No continuous simulation by default. */
export function ParticlesEffect({ id, options, className, style, enabled = false }: ParticlesEffectProps) {
  const { reducedMotion } = useAnimationInfrastructure();
  if (!enabled || reducedMotion) return null;

  return (
    <ParticlesProvider init={loadSlim}>
      <Particles id={id} options={options} className={className} style={style} />
    </ParticlesProvider>
  );
}
