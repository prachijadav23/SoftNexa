import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceTickerRibbon } from "@/components/sections/ServiceTickerRibbon";
import { TrustPositioningSection } from "@/components/sections/TrustPositioningSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceTickerRibbon />
      <TrustPositioningSection />
      <AboutSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
