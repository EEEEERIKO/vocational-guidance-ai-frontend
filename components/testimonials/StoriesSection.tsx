"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Parallax } from "@/components/animations/Parallax";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { featuredTestimonial, methodologySpotlight, secondaryTestimonials } from "@/lib/content/testimonials";

export function StoriesSection() {
  return (
    <AnimatedSection className="relative z-10 mx-auto mb-32 max-w-7xl px-6 md:px-8" delay={0.05}>
      <StaggerContainer className="grid grid-cols-1 items-start gap-6 md:grid-cols-12" stagger={0.1}>
        <StaggerItem className="md:col-span-8">
          <motion.article
            whileHover={{ y: -6, scale: 1.004 }}
            className="rounded-xl border border-white/5 bg-[rgba(20,36,73,0.4)] p-10 backdrop-blur-2xl md:flex md:min-h-[400px] md:items-center md:gap-8"
          >
          <div className="mb-6 h-48 w-48 shrink-0 overflow-hidden rounded-xl md:mb-0">
            <Image
              alt="Estudiante sonriendo en biblioteca universitaria"
              className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              src={featuredTestimonial.image}
              width={192}
              height={192}
            />
          </div>
          <div>
            <span className="mb-4 inline-block rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              {featuredTestimonial.track}
            </span>
            <p className="mb-6 font-headline text-2xl font-bold leading-snug italic">{featuredTestimonial.quote}</p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary-container" />
              <div>
                <p className="font-bold text-on-background">{featuredTestimonial.name}</p>
                <p className="text-sm text-on-surface-variant">{featuredTestimonial.institution}</p>
              </div>
            </div>
          </div>
          </motion.article>
        </StaggerItem>

        {secondaryTestimonials.map((item, index) => {
          const tone = index === 0 ? "secondary" : "tertiary";
          return (
            <StaggerItem key={item.name} className="md:col-span-4">
              <motion.article
                whileHover={{ y: -6, scale: 1.01, boxShadow: "0 14px 34px rgba(7,16,44,0.35)" }}
                className="flex h-full flex-col rounded-xl bg-surface-container-high p-8"
              >
              <span
                className={`mb-6 self-start rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  tone === "secondary" ? "bg-secondary/20 text-secondary" : "bg-tertiary/20 text-tertiary"
                }`}
              >
                {item.track}
              </span>
              <p className="mb-8 leading-relaxed text-on-background">{item.quote}</p>
              <div className="mt-auto flex items-center gap-4">
                <Image
                  alt={`Retrato de ${item.name}`}
                  className="h-12 w-12 rounded-full object-cover"
                  src={item.image}
                  width={48}
                  height={48}
                />
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-xs text-on-surface-variant">{item.institution}</p>
                </div>
              </div>
              </motion.article>
            </StaggerItem>
          );
        })}

        <StaggerItem className="md:col-span-8">
          <Parallax speed={0.14}>
            <motion.article
              whileHover={{ y: -4, scale: 1.004 }}
              className="group rounded-xl bg-gradient-to-br from-surface-container-high to-surface p-1"
            >
              <div className="flex h-full w-full flex-col items-center justify-between gap-8 rounded-[2.9rem] bg-surface p-10 md:flex-row">
            <div className="max-w-md">
              <h3 className="mb-4 font-headline text-2xl font-bold">{methodologySpotlight.title}</h3>
              <p className="mb-6 text-on-surface-variant">{methodologySpotlight.description}</p>
              <motion.button
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 font-bold text-primary transition-all hover:gap-4"
              >
                {methodologySpotlight.action}
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="relative h-48 w-full overflow-hidden rounded-xl md:w-64">
              <Image
                alt="Visualizacion abstracta del flujo de datos IA"
                className="h-full w-full object-cover"
                src={methodologySpotlight.image}
                fill
                sizes="(max-width: 768px) 100vw, 256px"
              />
            </div>
              </div>
            </motion.article>
          </Parallax>
        </StaggerItem>
      </StaggerContainer>
    </AnimatedSection>
  );
}
