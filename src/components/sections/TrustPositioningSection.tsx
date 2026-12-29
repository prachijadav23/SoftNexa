import React from "react";
import Link from "next/link";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { DynamicIcon } from "@/components/ui/IconMap";
import { FadeIn, StaggerContainer, StaggerItem, InteractiveCard } from "@/components/motion/MotionPrimitives";

export function TrustPositioningSection() {
  return (
    <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            {company.trustHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
            {company.trustIntro}
          </p>
        </FadeIn>

        <StaggerContainer className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
          {services.map((service) => (
            <StaggerItem key={service.slug}>
              <InteractiveCard lift={-4}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col items-center justify-center rounded-xl border border-slate-200/90 bg-white p-4 text-center shadow-xs transition-colors duration-200 hover:border-[#2563EB]/50 hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB] transition-all duration-200 group-hover:scale-110 group-hover:bg-[#2563EB] group-hover:text-white">
                    <DynamicIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <span className="mt-3 text-xs font-semibold text-slate-800 sm:text-sm group-hover:text-[#2563EB] transition-colors">
                    {service.shortTitle}
                  </span>
                </Link>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
