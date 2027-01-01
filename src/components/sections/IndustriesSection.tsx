import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { DynamicIcon } from "@/components/ui/IconMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  StaggerContainer,
  StaggerItem,
  FadeIn,
  InteractiveCard,
} from "@/components/motion/MotionPrimitives";

export function IndustriesSection() {
  return (
    <section className="relative overflow-hidden bg-[#000000] py-20 sm:py-24 text-white">
      <div className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Technology for Every"
          highlightTitle="Business Ambition."
          description="We adapt our software, automation, and digital capabilities to the operational realities of diverse sectors."
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {industries.map((industry) => (
            <StaggerItem key={industry.id}>
              <InteractiveCard>
                <div className="glass-card-dark group flex h-full flex-col justify-between rounded-2xl p-5 transition-all duration-300">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-400/25 transition-all duration-200 group-hover:scale-110 group-hover:bg-[#3B82F6] group-hover:text-white">
                      <DynamicIcon name={industry.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {industry.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                    {industry.solutions.map((sol) => (
                      <span
                        key={sol}
                        className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-slate-300 ring-1 ring-white/10"
                      >
                        {sol}
                      </span>
                    ))}
                  </div>
                </div>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-10 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-[#0C101C]/60 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#60A5FA] hover:bg-[#151F3A]"
          >
            Explore Industry Solutions
            <ArrowRight className="h-4 w-4 text-[#60A5FA]" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
