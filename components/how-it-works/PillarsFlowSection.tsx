"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, Network, Brain } from "lucide-react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { pillars, type Pillar } from "@/lib/content/howItWorks";

const toneClasses: Record<Pillar["tone"], string> = {
  primary: "bg-primary/20 text-primary",
  secondary: "bg-secondary/20 text-secondary",
  tertiary: "bg-tertiary/20 text-tertiary",
};

const glowClasses: Record<Pillar["tone"], string> = {
  primary: "bg-primary/10",
  secondary: "bg-secondary/10",
  tertiary: "bg-tertiary/10",
};

const iconMap = {
  evaluation: Brain,
  mapping: Network,
  plan: Compass,
} as const;

function PillarCard({ pillar, large = false }: { pillar: Pillar; large?: boolean }) {
  const Icon = iconMap[pillar.icon];

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01, boxShadow: "0 20px 45px rgba(7,16,44,0.45)" }}
      transition={{ duration: 0.25 }}
      className="group relative"
    >
      <div
        className={`absolute -inset-4 rounded-xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100 ${glowClasses[pillar.tone]}`}
      />
      <div
        className={`relative rounded-xl border border-outline-variant/10 bg-surface-container-high ${
          large ? "flex flex-col items-start gap-8 p-10 md:flex-row md:items-center" : "p-10"
        }`}
      >
        <div
          className={`flex shrink-0 items-center justify-center rounded-full ${toneClasses[pillar.tone]} ${
            large ? "h-24 w-24" : "h-16 w-16"
          }`}
        >
          <Icon className={large ? "h-10 w-10" : "h-8 w-8"} />
        </div>
        <div>
          <h3 className="mb-4 font-headline text-3xl font-bold text-white">{pillar.title}</h3>
          <p className="leading-relaxed text-on-surface-variant">{pillar.description}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function PillarsFlowSection() {
  return (
    <AnimatedSection className="mx-auto mb-40 max-w-7xl px-6 md:px-8" delay={0.04}>
      <StaggerContainer className="grid grid-cols-1 items-center gap-12 md:grid-cols-12" stagger={0.14}>
        <StaggerItem className="md:col-span-5">
          <PillarCard pillar={pillars[0]} />
        </StaggerItem>

        <StaggerItem className="flex justify-center py-8 md:col-span-2">
          <ArrowRight className="h-12 w-12 rotate-90 text-primary/30 md:rotate-0" />
        </StaggerItem>

        <StaggerItem className="relative mt-12 md:col-span-5 md:mt-0">
          <PillarCard pillar={pillars[1]} />
        </StaggerItem>

        <StaggerItem className="mt-12 md:col-start-4 md:col-span-6">
          <PillarCard pillar={pillars[2]} large />
        </StaggerItem>
      </StaggerContainer>
    </AnimatedSection>
  );
}
