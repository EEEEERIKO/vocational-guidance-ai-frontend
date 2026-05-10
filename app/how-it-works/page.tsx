import { HowItWorksFinalCtaSection } from "@/components/how-it-works/FinalCtaSection";
import { HowItWorksHeroSection } from "@/components/how-it-works/HeroSection";
import { PillarsFlowSection } from "@/components/how-it-works/PillarsFlowSection";
import { TechnologySection } from "@/components/how-it-works/TechnologySection";
import { TrustSection } from "@/components/how-it-works/TrustSection";
import { Parallax } from "@/components/animations/Parallax";
import { Footer } from "@/components/layout/Footer";
import { TopNavbar } from "@/components/layout/TopNavbar";

export default function HowItWorksPage() {
  return (
    <div className="bg-background text-on-background">
      <TopNavbar />

      <main className="relative overflow-hidden pt-20 md:pt-24">
        <Parallax className="absolute left-1/2 top-0 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 opacity-60" speed={0.14}>
          <div className="nebula-glow h-full w-full" />
        </Parallax>

        <HowItWorksHeroSection />
        <PillarsFlowSection />
        <TechnologySection />
        <TrustSection />
        <HowItWorksFinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
