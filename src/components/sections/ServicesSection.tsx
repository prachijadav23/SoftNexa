import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { DynamicIcon } from "@/components/ui/IconMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem, InteractiveCard } from "@/components/motion/MotionPrimitives";

export function ServicesSection() {
  return (
    <section id="services" className="overflow-x-clip bg-[#F8FAFC] py-20 sm:py-24 border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Our Services"
            watermark="SERVICES"
            title="Solutions Designed"
            highlightTitle="Around Your Business."
            description="From core operational software to intelligent automation and digital growth, every service is structured to solve real business bottlenecks."
            align="left"
          />

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start md:self-auto rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5"
          >
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <InteractiveCard>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs transition-colors duration-300 hover:border-[#2563EB] hover:shadow-xl">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <DynamicIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 group-hover:bg-blue-50 group-hover:text-[#2563EB] transition-colors">
                      {service.offerings.length} Offerings
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {service.offerings.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-600 sm:text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] transition-colors group-hover:text-[#2563EB]"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
