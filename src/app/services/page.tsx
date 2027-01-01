import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { DynamicIcon } from "@/components/ui/IconMap";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { FadeIn, InteractiveCard } from "@/components/motion/MotionPrimitives";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SoftNexa Technologies services: Custom ERP Development, CRM Software, Website Development, AI & Business Automation, Digital Marketing, and Consulting.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Services"
        title="Solutions Designed Around Your Business."
        description="End-to-end software development, intelligent automation, and digital marketing built to simplify operations and drive measurable growth."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="bg-[#000000] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {services.map((service, index) => (
            <FadeIn key={service.slug} delay={index * 0.04}>
              <InteractiveCard lift={-4}>
                <article className="glass-card-dark grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-400/25 shadow-[0_0_20px_rgba(6,182,212,0.18)]">
                        <DynamicIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#60A5FA]">
                        0{index + 1} / SERVICE
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm font-semibold text-[#60A5FA]">{service.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {service.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/services/${service.slug}`}
                        className="btn-blue-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white"
                      >
                        View Service Details
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#60A5FA] hover:text-blue-300"
                      >
                        Request a Consultation
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Key Offerings
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                        {service.offerings.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </InteractiveCard>
            </FadeIn>
          ))}
        </div>
      </section>

      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}
