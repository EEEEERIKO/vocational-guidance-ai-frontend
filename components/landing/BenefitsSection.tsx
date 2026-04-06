"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, GraduationCap, Lightbulb, Sparkles, TrendingDown, Gauge } from "lucide-react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { Parallax } from "@/components/animations/Parallax";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { benefitItems } from "@/lib/content/landing";

const benefitIconMap = {
  verified: BadgeCheck,
  trendingDown: TrendingDown,
  speed: Gauge,
} as const;

export function BenefitsSection() {
  return (
    <AnimatedSection className="overflow-hidden py-24" delay={0.04}>
      <div className="mx-auto max-w-screen-2xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <FadeIn>
              <h2 className="mb-8 font-headline text-4xl font-bold leading-tight md:text-5xl">
                Por que elegir <span className="text-primary">OrientaAI</span>
              </h2>
            </FadeIn>

            <StaggerContainer className="space-y-6" stagger={0.1}>
              {benefitItems.map((item) => (
                <StaggerItem key={item.title}>
                  <motion.article
                    whileHover={{ scale: 1.01, y: -4, boxShadow: "0 16px 34px rgba(7,16,44,0.38)" }}
                    className="flex gap-4 rounded-lg bg-surface-container p-4 transition-colors hover:bg-surface-container-highest"
                  >
                    <div className={item.iconColor}>
                      {(() => {
                        const Icon = benefitIconMap[item.icon];
                        return <Icon className="h-6 w-6" />;
                      })()}
                    </div>
                    <div>
                      <h4 className="mb-1 font-bold">{item.title}</h4>
                      <p className="text-sm text-on-surface-variant">{item.description}</p>
                    </div>
                  </motion.article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="space-y-4 sm:pt-12">
              <motion.article
                whileHover={{ scale: 1.01, y: -6, boxShadow: "0 22px 42px rgba(7,16,44,0.4)" }}
                className="group relative flex aspect-square flex-col justify-end overflow-hidden rounded-xl bg-surface-container-highest p-8"
              >
                <div className="absolute right-0 top-0 p-4 opacity-10 transition-opacity group-hover:opacity-20">
                  <GraduationCap className="h-20 w-20" />
                </div>
                <div className="relative z-10">
                  <div className="mb-2 text-4xl font-black text-primary">92%</div>
                  <div className="text-xs font-medium uppercase tracking-widest text-on-background">
                    Precision Predictiva
                  </div>
                </div>
              </motion.article>

              <motion.article
                whileHover={{ scale: 1.01, y: -4 }}
                className="flex aspect-video items-center justify-center rounded-xl border border-primary/20 bg-primary/10 p-8"
              >
                <div className="text-center">
                  <Sparkles className="mx-auto mb-4 h-12 w-12 text-primary" />
                  <p className="font-headline font-bold">University Partner</p>
                </div>
              </motion.article>
            </div>

            <div className="space-y-4">
              <Parallax speed={0.18}>
                <motion.article
                  whileHover={{ scale: 1.01, y: -4 }}
                  className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br from-surface-container-highest to-surface-container"
                >
                <Image
                  alt="Grupo de estudiantes colaborando en una sala moderna"
                  className="h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc0KM1JRNp0XSzxRac_FhEKnOHddzwuCL5Ors-dHr5MXucWgt7HdaZL6mC17V8q0eSh0pDPo7D_RrFtHAPdiLnFQmQ8X01ZbyhlcAp70R9RTMMfwAzQxjzu2x22yWeSGEEt1ywAwHwpi5WABCFGDhgTwUo2JVgIUCe8WUZX9t8S4tqoWUAzJvffTm0Vdt_ZzdIiaQjB8u9YROYl4ANtp9vRonFQzXERIZb32e_vNcb98MZ3FRe8Hl0zTw8tL3aAFZSyZt0payX0izu"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background to-transparent p-8">
                  <h3 className="mb-2 font-headline text-xl font-bold">Comunidad Global</h3>
                  <p className="text-sm text-on-surface-variant">
                    Unete a una red de estudiantes orientados por IA en todo el mundo.
                  </p>
                </div>
                </motion.article>
              </Parallax>

              <motion.article
                whileHover={{ scale: 1.01, y: -4 }}
                className="flex flex-col justify-center gap-4 rounded-xl bg-tertiary-container p-8 text-on-tertiary-container"
              >
                <Lightbulb className="h-10 w-10" />
                <h4 className="text-xl font-bold">Tu futuro empieza hoy</h4>
              </motion.article>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
