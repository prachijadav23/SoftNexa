import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { DynamicIcon } from "@/components/ui/IconMap";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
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

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {services.map((service, index) => (
            <article
              key={service.slug}
              className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm">
                    <DynamicIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#2563EB]">
                    0{index + 1} / SERVICE
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm font-semibold text-[#2563EB]">{service.tagline}</p>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B162C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132240]"
                  >
                    View Service Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    Request a Consultation
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-slate-200/90 bg-white p-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Key Offerings
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                    {service.offerings.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}
