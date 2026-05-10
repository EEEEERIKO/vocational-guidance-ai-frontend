"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { howItWorksHero } from "@/lib/content/howItWorks";

export function HowItWorksHeroSection() {
  return (
    <FadeIn className="mx-auto mb-32 max-w-7xl px-6 text-center md:px-8">
      <h1 className="mb-8 bg-gradient-to-b from-white to-slate-400 bg-clip-text font-headline text-5xl font-extrabold tracking-tight text-transparent md:text-7xl">
        {howItWorksHero.title}
      </h1>
      <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-on-surface-variant">
        {howItWorksHero.description}
      </p>
    </FadeIn>
  );
}
