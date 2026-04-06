"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { mentors, type Mentor } from "@/lib/content/testimonials";

const toneClass: Record<Mentor["tone"], string> = {
  primary: "border-primary",
  secondary: "border-secondary",
  tertiary: "border-tertiary",
};

const roleClass: Record<Mentor["tone"], string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
};

export function MentorSpotlightSection() {
  return (
    <AnimatedSection className="relative z-10 mx-auto mb-32 max-w-7xl px-6 md:px-8" delay={0.06}>
      <FadeIn className="mb-12 flex flex-col items-end justify-between gap-6 md:flex-row">
        <div className="max-w-xl">
          <h2 className="mb-4 font-headline text-3xl font-bold">Perspectiva de Mentores</h2>
          <p className="text-on-surface-variant">
            Nuestros guias expertos validan el camino trazado por la IA, aportando el toque humano
            indispensable.
          </p>
        </div>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant transition-colors hover:bg-surface-variant"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant transition-colors hover:bg-surface-variant"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </div>
      </FadeIn>

      <StaggerContainer className="no-scrollbar flex gap-6 overflow-x-auto pb-8" stagger={0.12}>
        {mentors.map((mentor) => (
          <StaggerItem key={mentor.name}>
            <motion.article
              whileHover={{ y: -6, scale: 1.01 }}
              className={`min-w-[320px] rounded-xl border-l-4 bg-surface-container p-8 ${toneClass[mentor.tone]}`}
            >
            <div className="mb-6 flex items-center gap-4">
              <Image
                alt={`Retrato de ${mentor.name}`}
                className="h-14 w-14 rounded-full object-cover"
                src={mentor.image}
                width={56}
                height={56}
              />
              <div>
                <p className="font-bold">{mentor.name}</p>
                <p className={`text-xs font-medium uppercase tracking-widest ${roleClass[mentor.tone]}`}>
                  {mentor.role}
                </p>
              </div>
            </div>
            <p className="leading-relaxed text-on-background italic">{mentor.quote}</p>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </AnimatedSection>
  );
}
