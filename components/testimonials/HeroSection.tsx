"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { heroContent } from "@/lib/content/testimonials";

export function TestimonialsHeroSection() {
  return (
    <FadeIn className="relative z-10 mx-auto max-w-7xl px-6 py-16 text-center md:px-8">
      <h1 className="mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text font-headline text-5xl font-extrabold tracking-tight text-transparent md:text-7xl">
        {heroContent.title}
      </h1>
      <p className="mx-auto max-w-2xl text-lg leading-relaxed text-on-surface-variant md:text-xl">
        {heroContent.description}
      </p>
    </FadeIn>
  );
}
