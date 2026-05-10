"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { partnerInstitutions } from "@/lib/content/testimonials";

export function PartnersSection() {
  return (
    <AnimatedSection className="relative z-10 mx-auto mb-32 max-w-7xl px-6 md:px-8" delay={0.08}>
      <FadeIn>
        <h2 className="mb-12 text-center font-headline text-sm uppercase tracking-[0.3em] text-on-surface-variant">
          Instituciones que confian en nosotros
        </h2>
      </FadeIn>

      <StaggerContainer className="grid grid-cols-2 items-center gap-8 opacity-60 md:grid-cols-4 lg:grid-cols-6" stagger={0.06}>
        {partnerInstitutions.map((partner) => (
          <StaggerItem key={partner}>
            <motion.div
              whileHover={{ y: -3, scale: 1.02 }}
              className="flex h-12 items-center justify-center rounded-lg bg-white/5 font-headline text-lg font-bold transition-colors hover:bg-white/10"
            >
              {partner}
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </AnimatedSection>
  );
}
