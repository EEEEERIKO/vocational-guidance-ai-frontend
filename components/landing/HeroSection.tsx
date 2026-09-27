"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BrainCircuit, PlayCircle, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { FadeIn } from "@/components/animations/FadeIn";
import { Parallax } from "@/components/animations/Parallax";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { authService } from "@/lib/auth/authService";
import { students } from "@/lib/content/landing";

export function HeroSection() {
  const router = useRouter();

  function handleStartAssessment() {
    router.push(
      authService.isAuthenticated()
        ? "/platform/dashboard"
        : "/login/register",
    );
  }

  function handleShowDemo() {
    router.push("/how-it-works");
  }

  return (
    <section className="relative flex min-h-[880px] items-center overflow-hidden pt-16 md:pt-20">
      <Parallax className="absolute inset-0 -z-10" speed={0.2}>
        <div className="nebula-glow h-full w-full" />
      </Parallax>

      <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-center gap-12 px-6 md:px-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant/20 bg-surface-container-highest px-4 py-2 text-xs font-bold uppercase tracking-widest text-tertiary">
              <Sparkles className="h-4 w-4" />
              Nueva Era de Orientacion
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h1 className="font-headline text-4xl font-extrabold leading-[1.1] tracking-tight text-on-background md:text-6xl lg:text-7xl">
              Descubre que estudiar con{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                inteligencia artificial
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.14}>
            <p className="max-w-2xl text-lg font-light leading-relaxed text-on-surface-variant md:text-xl">
              Guia de carrera personalizada y prevencion de abandono universitario. Nuestra IA analiza tu
              potencial para conectarte con el futuro que realmente te apasiona.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <motion.button
                type="button"
                onClick={handleStartAssessment}
                whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(105,156,255,0.30)" }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full bg-gradient-to-r from-primary to-primary-container px-8 py-4 text-lg font-bold text-on-primary-container"
              >
                Comenzar evaluacion
              </motion.button>
              <motion.button
                type="button"
                onClick={handleShowDemo}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 rounded-full border border-outline-variant/30 px-8 py-4 font-semibold text-on-background transition-all hover:bg-surface-variant/40"
              >
                Ver demostracion
                <PlayCircle className="h-5 w-5" />
              </motion.button>
            </div>
          </FadeIn>

          <FadeIn delay={0.28}>
            <div className="flex items-center gap-6 border-t border-outline-variant/10 pt-8">
              <StaggerContainer className="flex -space-x-3" stagger={0.07}>
                {students.map((student) => (
                  <StaggerItem key={student.src}>
                    <Image
                      alt={student.alt}
                      className="h-10 w-10 rounded-full border-2 border-surface object-cover"
                      src={student.src}
                      width={40}
                      height={40}
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
              <p className="text-sm text-on-surface-variant">
                <span className="font-bold text-primary">+10k estudiantes</span> ya encontraron su camino
              </p>
            </div>
          </FadeIn>
        </div>

        <div className="relative lg:col-span-5">
          <Parallax className="relative aspect-square w-full overflow-hidden rounded-xl shadow-2xl" speed={0.22}>
            <div className="absolute inset-0 z-10 bg-gradient-to-tr from-primary/20 via-transparent to-tertiary/20 mix-blend-overlay" />
            <Image
              alt="Ilustracion abstracta de una red neuronal brillante en el espacio"
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDufjf47Nmkugh_18OCmoYybfj3qg3LjE8vit3ReZwqFmbd-zigyhXUXVdbvjYXaWQ42V_7nd-WEbTMHeEPQlerBzWX_IdzKMhB2-JDfwhhZKJI2FUxA4pDIpyFSZ4kPP7OvAzaMkYuF_DEdDH55jJQLm7yLmeaVsRKMbwSm590nYy_GHHAEUh5608essyJMpcfr1baHJYibA9ckQH-62hs0OBBNrJ7P1hpIwEzn01j2MahYWn6CQklQJ3PFs2_YGRGZmDX3ekodARx"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
            />

            <div className="absolute bottom-6 left-6 right-6 z-20 rounded-xl border border-outline-variant/20 bg-surface-container-highest/80 p-6 shadow-2xl backdrop-blur-xl">
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                  <BrainCircuit className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-on-background">Analisis Cuantico</h4>
                  <p className="text-xs text-on-surface-variant">Procesando afinidades academicas...</p>
                </div>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-low">
                <div className="h-full w-[85%] rounded-full bg-primary shadow-[0_0_10px_#699cff]" />
              </div>
            </div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
