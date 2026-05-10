"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { metrics } from "@/lib/content/testimonials";

const toneClass = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
} as const;

export function MetricsSection() {
  return (
    <AnimatedSection className="relative z-10 mx-auto mb-24 max-w-7xl px-6 md:px-8" delay={0.03}>
      <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-3" stagger={0.1}>
        {metrics.map((metric) => (
          <StaggerItem key={metric.label}>
            <motion.article
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 16px 36px rgba(7,16,44,0.34)" }}
              className="group flex flex-col items-center rounded-xl bg-surface-container-low p-8 text-center transition-all duration-500 hover:bg-surface-container-high"
            >
              <span className={`mb-2 font-headline text-4xl font-extrabold ${toneClass[metric.tone]}`}>
                {metric.value}
              </span>
              <span className="font-medium text-on-surface-variant">{metric.label}</span>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </AnimatedSection>
  );
}
