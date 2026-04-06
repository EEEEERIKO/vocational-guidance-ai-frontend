"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { Parallax } from "@/components/animations/Parallax";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { technologyCards, technologyStats, technologyVisualImage } from "@/lib/content/howItWorks";

const statTone = {
  primary: "text-primary",
  secondary: "text-secondary",
};

export function TechnologySection() {
  return (
    <AnimatedSection className="mx-auto mb-40 max-w-7xl px-6 md:px-8" delay={0.05}>
      <FadeIn>
        <h2 className="mb-16 text-center font-headline text-4xl font-bold">Nuestra Tecnologia</h2>
      </FadeIn>

      <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.1}>
        <StaggerItem className="col-span-1 md:col-span-2">
          <Parallax speed={0.12}>
            <motion.article
              whileHover={{ scale: 1.01, y: -4 }}
              className="group relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-xl bg-surface-container p-8"
            >
          <Image
            alt="Visualizacion abstracta de nodos neuronales brillantes"
            className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-110"
            src={technologyVisualImage}
            fill
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="relative z-10">
            <div className="mb-4 inline-block rounded-full bg-tertiary/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-tertiary">
              {technologyCards.main.tag}
            </div>
            <h4 className="mb-4 font-headline text-3xl font-bold">{technologyCards.main.title}</h4>
            <p className="max-w-lg text-on-surface-variant">{technologyCards.main.description}</p>
          </div>
            </motion.article>
          </Parallax>
        </StaggerItem>

        <StaggerItem>
          <motion.article
            whileHover={{ y: -6, scale: 1.01, boxShadow: "0 16px 38px rgba(7,16,44,0.34)" }}
            className="flex flex-col items-center justify-center rounded-xl bg-surface-variant p-8 text-center"
          >
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-secondary/20 transition-transform">
              <Activity className="h-10 w-10 text-secondary" />
            </div>
            <h4 className="mb-4 font-headline text-2xl font-bold">{technologyCards.side.title}</h4>
            <p className="text-sm text-on-surface-variant">{technologyCards.side.description}</p>
          </motion.article>
        </StaggerItem>

        <StaggerItem className="col-span-1 md:col-span-3">
          <motion.article
            whileHover={{ y: -4, scale: 1.005 }}
            className="flex flex-col items-center justify-between gap-8 rounded-xl border border-outline-variant/5 bg-surface-container-high p-8 md:flex-row"
          >
          <div className="md:max-w-md">
            <h4 className="mb-4 font-headline text-2xl font-bold">{technologyCards.quote.title}</h4>
            <p className="italic text-on-surface-variant">{technologyCards.quote.description}</p>
          </div>

          <div className="flex gap-4">
            {technologyStats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center rounded-lg bg-background/50 px-6 py-4"
              >
                <span className={`text-3xl font-bold ${statTone[stat.tone]}`}>{stat.value}</span>
                <span className="text-xs uppercase tracking-tighter text-on-surface-variant">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
          </motion.article>
        </StaggerItem>
      </StaggerContainer>
    </AnimatedSection>
  );
}
