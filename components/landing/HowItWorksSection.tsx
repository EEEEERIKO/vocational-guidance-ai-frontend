"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { howItWorksSteps } from "@/lib/content/landing";
import { Network, SearchCheck, Route } from "lucide-react";

const stepIconMap = {
  evaluation: SearchCheck,
  mapping: Network,
  route: Route,
} as const;

export function HowItWorksSection() {
  return (
    <AnimatedSection id="how-it-works" className="relative bg-surface-container-low py-24">
      <div className="mx-auto max-w-screen-2xl px-6 md:px-8">
        <FadeIn className="mx-auto mb-20 max-w-3xl text-center">
          <h2 className="mb-6 font-headline text-4xl font-bold md:text-5xl">Como funciona</h2>
          <p className="text-lg text-on-surface-variant">
            Un proceso disenado para eliminar la incertidumbre y potenciar tus fortalezas naturales a
            traves de 3 pilares fundamentales.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {howItWorksSteps.map((step) => (
            <StaggerItem key={step.title}>
              <motion.article
                whileHover={{ y: -8, scale: 1.01, boxShadow: "0 20px 45px rgba(7,16,44,0.45)" }}
                transition={{ duration: 0.25 }}
                className="group rounded-xl bg-surface-container-high p-8"
              >
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 transition-transform group-hover:scale-110">
                  {(() => {
                    const Icon = stepIconMap[step.icon];
                    return <Icon className={`h-8 w-8 ${step.iconClass}`} />;
                  })()}
                </div>
                <h3 className="mb-4 font-headline text-2xl font-bold">{step.title}</h3>
                <p className="leading-relaxed text-on-surface-variant">{step.description}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  );
}
