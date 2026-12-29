import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { industries } from "@/data/industries";
import { PageBanner } from "@/components/ui/PageBanner";
import { DynamicIcon } from "@/components/ui/IconMap";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { InteractiveCard } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Discover how SoftNexa Technologies delivers custom ERP, CRM, AI automation, and web solutions across Manufacturing, Healthcare, Retail, Real Estate, Logistics, and SMEs.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Industries"
        title="Technology for Every Business Ambition."
        description="Practical software, automation, and digital growth systems tailored to the operational realities of your sector."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {industries.map((industry) => (
              <InteractiveCard key={industry.id} lift={-4}>
                <article
                  id={industry.id}
                  className="scroll-mt-28 h-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 transition-colors hover:bg-white hover:border-[#2563EB]/40 hover:shadow-md"
                >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B162C] text-[#06B6D4]">
                      <DynamicIcon name={industry.icon} className="h-6 w-6" />
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0F172A]">
                      {industry.name}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {industry.summary}
                </p>

                <div className="mt-4 rounded-xl border border-slate-200/80 bg-white p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Operational Focus
                  </div>
                  <p className="mt-1 text-sm text-[#0F172A]">{industry.keyFocus}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {industry.solutions.map((sol) => (
                    <span
                      key={sol}
                      className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {sol}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70">
                  <Link
                    href="/contact"
                    className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    Discuss {industry.name} Solutions
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </article>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
