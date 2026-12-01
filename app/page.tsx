import { AboutSection } from "@/components/sections/about-section";
import { CareerPathsSection } from "@/components/sections/CareerPathsSection";
import { DevelopmentPlanSection } from "@/components/sections/DevelopmentPlanSection";
import { EvidenceSection } from "@/components/sections/evidence-section";
import { FutureProspectsSection } from "@/components/sections/FutureProspectsSection";
import { HeroSection } from "@/components/sections/hero-section";
import { NetworkSecuritySection } from "@/components/sections/NetworkSecuritySection";
import { ReflectionSection } from "@/components/sections/ReflectionSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ScrollReveal } from "@/components/interactions/scroll-reveal";
import { SiteHeader } from "@/components/navigation/site-header";

export default function Home() {
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
      >
        Skip to content
      </a>
      <ScrollReveal />
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CareerPathsSection />
        <NetworkSecuritySection />
        <FutureProspectsSection />
        <SkillsSection />
        <DevelopmentPlanSection />
        <ReflectionSection />
        <EvidenceSection />
      </main>
      <footer className="site-footer">
        <p>GOKULNATH · Network Security Career Portfolio</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
