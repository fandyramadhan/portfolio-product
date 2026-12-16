"use client";

// Everything below the intro loader. Loaded as its own chunk (see LazyHome) so
// the first paint only waits for the loader's code.
import SmoothScroll from "@/components/SmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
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

export default function HomeContent() {
  return (
    <SmoothScroll>
      <SiteHeader />
      <main>
        <HeroSection />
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
  );
}
