"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { finalCta } from "@/lib/content/howItWorks";

export function HowItWorksFinalCtaSection() {
  return (
    <AnimatedSection className="relative px-6 py-40 text-center md:px-8" delay={0.08}>
      <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <div className="h-[400px] w-[800px] rounded-full bg-primary/20 blur-[120px]" />
      </div>

      <FadeIn>
        <h2 className="mb-8 font-headline text-5xl font-extrabold">{finalCta.title}</h2>
        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
          {finalCta.description}
        </p>
        <motion.button
          whileHover={{ scale: 1.03, boxShadow: "0 18px 36px rgba(105,156,255,0.34)" }}
          whileTap={{ scale: 0.96 }}
          className="rounded-full bg-gradient-to-r from-primary to-primary-container px-12 py-5 text-xl font-bold text-[#001e4a] shadow-xl shadow-primary/20"
        >
          {finalCta.action}
        </motion.button>
      </FadeIn>
    </AnimatedSection>
  );
}
