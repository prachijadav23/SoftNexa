import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceTickerRibbon } from "@/components/sections/ServiceTickerRibbon";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustPositioningSection } from "@/components/sections/TrustPositioningSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceTickerRibbon />
      <AboutSection />
      <ServicesSection />
      <TrustPositioningSection />
      <FeaturedProjectsSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
