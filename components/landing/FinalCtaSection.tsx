"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { authService } from "@/lib/auth/authService";

export function FinalCtaSection() {
  const router = useRouter();

  function handleStartAssessment() {
    router.push(
      authService.isAuthenticated()
        ? "/platform/dashboard"
        : "/login/register",
    );
  }

  return (
    <AnimatedSection className="py-24" delay={0.08}>
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-xl border border-outline-variant/10 bg-gradient-to-b from-surface-container-high to-surface-container-low px-6 py-16 text-center md:px-8">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />

        <FadeIn className="relative z-10 mx-auto max-w-2xl">
          <h2 className="mb-8 font-headline text-4xl font-bold md:text-5xl">
            Listo para encontrar tu vocacion?
          </h2>
          <p className="mb-10 text-lg font-light text-on-surface-variant">
            Unete a los miles de estudiantes que ya han transformado su futuro profesional con
            OrientaAI.
          </p>
          <motion.button
            type="button"
            onClick={handleStartAssessment}
            whileHover={{ scale: 1.02, boxShadow: "0 0 50px rgba(105,156,255,0.4)" }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-gradient-to-r from-primary to-primary-container px-10 py-5 text-lg font-bold text-on-primary-container md:text-xl"
          >
            Comenzar evaluacion gratuita
          </motion.button>
        </FadeIn>
      </div>
    </AnimatedSection>
  );
}
