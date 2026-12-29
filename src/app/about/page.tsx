import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SoftNexa Technologies—our mission, vision, values, and business-first approach to ERP, CRM, AI automation, and digital solutions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About SoftNexa"
        title={company.aboutHeading}
        description="We are a business technology and digital solutions partner focused on building connected, practical, and scalable systems."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#475569] sm:text-lg">
              {company.aboutParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7">
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  How We Partner With Businesses
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#475569]">
                  <li className="rounded-xl bg-white p-4 border border-slate-200/80">
                    <strong className="text-[#0F172A] block">Business-First Discovery</strong>
                    We map operational bottlenecks before proposing technical architecture.
                  </li>
                  <li className="rounded-xl bg-white p-4 border border-slate-200/80">
                    <strong className="text-[#0F172A] block">Unified Capabilities</strong>
                    Software engineering, AI automation, and digital growth under one roof.
                  </li>
                  <li className="rounded-xl bg-white p-4 border border-slate-200/80">
                    <strong className="text-[#0F172A] block">Practical Execution</strong>
                    Transparent milestones, clean interfaces, and budget-conscious recommendations.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VisionMissionSection />
      <WhyChooseSection />
      <TeamSection />
      <FinalCtaSection />
    </>
  );
}
