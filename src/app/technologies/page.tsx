import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Verified technology stack used by SoftNexa Technologies: React.js, Next.js, Node.js, Python, PostgreSQL, Supabase, n8n, LLMs, AWS, Vercel, and Power BI.",
  alternates: { canonical: "/technologies" },
};

export default function TechnologiesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Technology Stack"
        title="Powered by Modern, Proven Technologies."
        description="We select maintainable, production-ready frameworks, databases, automation tools, and cloud platforms suited to your business scale."
        breadcrumbs={[{ label: "Technologies" }]}
      />

      <TechnologiesSection />
      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}
