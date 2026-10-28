"use client";

import { createContext, useContext, useEffect, useMemo, type PropsWithChildren } from "react";
import { createAnimationController, type AnimationController } from "@/lib/animation/controller";
import { useReducedMotionPreference } from "@/lib/animation/reducedMotion";

type AnimationInfrastructure = {
  controller: AnimationController;
  reducedMotion: boolean;
};

const AnimationInfrastructureContext = createContext<AnimationInfrastructure | null>(null);

export function AnimationInfrastructureProvider({ children }: PropsWithChildren) {
  const reducedMotion = useReducedMotionPreference();
  const controller = useMemo(() => createAnimationController(), []);

  useEffect(() => () => controller.dispose(), [controller]);

  const value = useMemo(() => ({ controller, reducedMotion }), [controller, reducedMotion]);
  return <AnimationInfrastructureContext.Provider value={value}>{children}</AnimationInfrastructureContext.Provider>;
}

export function useAnimationInfrastructure(): AnimationInfrastructure {
  const context = useContext(AnimationInfrastructureContext);
  if (!context) throw new Error("useAnimationInfrastructure must be used inside AnimationInfrastructureProvider");
  return context;
}
