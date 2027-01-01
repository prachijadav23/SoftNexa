import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { FadeIn, MagneticWrapper } from "@/components/motion/MotionPrimitives";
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

      <section className="bg-[#000000] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <FadeIn className="lg:col-span-7 space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
              {company.aboutParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
              <div className="pt-2">
                <MagneticWrapper className="w-full sm:w-auto">
                  <Link
                    href="/services"
                    className="btn-blue-glow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
                  >
                    Explore Our Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticWrapper>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="glass-card-dark rounded-2xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-bold text-white">
                  How We Partner With Businesses
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <strong className="text-[#60A5FA] block mb-0.5">Business-First Discovery</strong>
                    We map operational bottlenecks before proposing technical architecture.
                  </li>
                  <li className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <strong className="text-[#60A5FA] block mb-0.5">Unified Capabilities</strong>
                    Software engineering, AI automation, and digital growth under one roof.
                  </li>
                  <li className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <strong className="text-[#60A5FA] block mb-0.5">Practical Execution</strong>
                    Transparent milestones, clean interfaces, and budget-conscious recommendations.
                  </li>
                </ul>
              </div>
            </FadeIn>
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
