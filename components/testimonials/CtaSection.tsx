"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { testimonialsCta } from "@/lib/content/testimonials";

export function TestimonialsCtaSection() {
  return (
    <AnimatedSection className="relative z-10 mx-auto mb-32 max-w-5xl px-6 md:px-8" delay={0.1}>
      <div className="relative overflow-hidden rounded-xl bg-[rgba(20,36,73,0.4)] p-16 text-center backdrop-blur-2xl">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />

        <FadeIn>
          <h2 className="relative z-10 mb-6 font-headline text-4xl font-extrabold md:text-5xl">
            {testimonialsCta.title}
          </h2>
          <p className="relative z-10 mx-auto mb-10 max-w-xl text-lg text-on-surface-variant">
            {testimonialsCta.description}
          </p>

          <div className="relative z-10 flex flex-col justify-center gap-4 sm:flex-row">
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 16px 36px rgba(105,156,255,0.34)" }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full bg-gradient-to-r from-primary to-primary-container px-10 py-4 text-lg font-bold text-[#001e4a] shadow-xl shadow-primary/20"
            >
              {testimonialsCta.primaryAction}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full border border-outline-variant/30 bg-surface-container-highest px-10 py-4 text-lg font-bold text-on-background"
            >
              {testimonialsCta.secondaryAction}
            </motion.button>
          </div>
        </FadeIn>
      </div>
    </AnimatedSection>
  );
}
