import { TopNavbar } from "@/components/layout/TopNavbar";
import { Parallax } from "@/components/animations/Parallax";
import { TestimonialsCtaSection } from "@/components/testimonials/CtaSection";
import { TestimonialsHeroSection } from "@/components/testimonials/HeroSection";
import { MentorSpotlightSection } from "@/components/testimonials/MentorSpotlightSection";
import { MetricsSection } from "@/components/testimonials/MetricsSection";
import { PartnersSection } from "@/components/testimonials/PartnersSection";
import { StoriesSection } from "@/components/testimonials/StoriesSection";
import { TestimonialsFooter } from "@/components/testimonials/TestimonialsFooter";

export default function TestimonialsPage() {
  return (
    <div className="bg-background text-on-background">
      <TopNavbar />

      <main className="relative overflow-hidden pb-20 pt-24">
        <Parallax className="pointer-events-none absolute left-1/2 top-0 h-[800px] w-full -translate-x-1/2" speed={0.12}>
          <div className="nebula-glow h-full w-full" />
        </Parallax>
        <Parallax className="pointer-events-none absolute -right-24 top-[10%] h-96 w-96 rounded-full bg-primary/10 blur-[120px]" speed={0.18}>
          <span className="block h-full w-full" />
        </Parallax>
        <Parallax className="pointer-events-none absolute -left-24 top-[40%] h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" speed={0.16}>
          <span className="block h-full w-full" />
        </Parallax>

        <TestimonialsHeroSection />
        <MetricsSection />
        <StoriesSection />
        <MentorSpotlightSection />
        <PartnersSection />
        <TestimonialsCtaSection />
      </main>

      <TestimonialsFooter />
    </div>
  );
}
