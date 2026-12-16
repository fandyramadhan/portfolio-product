import IntroGate from "@/components/IntroGate";
import SmoothScroll from "@/components/SmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import MarqueeBand from "@/components/MarqueeBand";
import AboutSection from "@/components/AboutSection";
import WorkSection from "@/components/WorkSection";
import ArchiveSection from "@/components/ArchiveSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import ExperienceSection from "@/components/ExperienceSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import ClientLogos from "@/components/ClientLogos";
import JournalSection from "@/components/JournalSection";

export default function Home() {
  return (
    <IntroGate>
      <SmoothScroll>
        <SiteHeader />
        <main>
          <HeroSection />
          <MarqueeBand />
          <ClientLogos />
          <AboutSection />
          <WorkSection />
          <ArchiveSection />
          <ServicesSection />
          <ProcessSection />
          <ExperienceSection />
          <TestimonialsSection />
          <JournalSection />
        </main>
        <ContactSection />
      </SmoothScroll>
    </IntroGate>
  );
}
