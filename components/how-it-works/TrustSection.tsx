"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { faqItems, type FaqItem } from "@/lib/content/howItWorks";

const borderTone: Record<FaqItem["tone"], string> = {
  primary: "border-primary",
  secondary: "border-secondary",
  tertiary: "border-tertiary",
};

export function TrustSection() {
  return (
    <AnimatedSection className="bg-surface-container-low px-6 py-32 md:px-8" delay={0.06}>
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <h2 className="mb-12 text-center font-headline text-4xl font-bold">Por que confiar en nuestra IA?</h2>
        </FadeIn>

        <StaggerContainer className="space-y-6" stagger={0.1}>
          {faqItems.map((item) => (
            <StaggerItem key={item.question}>
              <motion.article
                whileHover={{ y: -4, scale: 1.005, boxShadow: "0 14px 28px rgba(7,16,44,0.28)" }}
                className={`group cursor-pointer rounded-lg border-l-4 bg-surface-container p-6 ${borderTone[item.tone]}`}
              >
                <h5 className="mb-2 flex items-center justify-between text-lg font-bold">
                  {item.question}
                  <ChevronDown className="h-5 w-5 transition-transform group-hover:translate-y-1" />
                </h5>
                <p className="text-sm text-on-surface-variant">{item.answer}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  );
}
