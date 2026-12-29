import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore SoftNexa Technologies solution blueprints, in-development systems, and case studies across ERP, CRM, websites, AI automation, and analytics.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Portfolio & Blueprints"
        title="Turning Ideas Into Working Solutions."
        description="Browse our modular software blueprints and in-development systems. Each case study outlines the operational challenge, proposed architecture, and technology stack."
        breadcrumbs={[{ label: "Projects" }]}
      />

      <FeaturedProjectsSection />
      <FinalCtaSection />
    </>
  );
}
