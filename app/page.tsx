import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { Footer } from "@/components/layout/Footer";
import { TopNavbar } from "@/components/layout/TopNavbar";

export default function Home() {
  return (
    <div className="bg-background text-on-background">
      <TopNavbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <BenefitsSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
