import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { DynamicIcon } from "@/components/ui/IconMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem, FadeIn, InteractiveCard } from "@/components/motion/MotionPrimitives";

export function IndustriesSection() {
  return (
    <section className="bg-[#0B162C] py-20 sm:py-24 text-white relative overflow-hidden">
      <div className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Technology for Every Business Ambition."
          description="We adapt our software, automation, and digital capabilities to the operational realities of diverse sectors."
          theme="dark"
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {industries.map((industry) => (
            <StaggerItem key={industry.id}>
              <InteractiveCard>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#132240]/70 p-5 transition-colors duration-200 hover:border-[#06B6D4]/50 hover:bg-[#132240] hover:shadow-lg hover:shadow-cyan-500/10">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#06B6D4] transition-all duration-200 group-hover:scale-110 group-hover:bg-[#2563EB] group-hover:text-white">
                      <DynamicIcon name={industry.icon} className="h-5 w-5" />
                    </div>
                  <h3 className="mt-4 font-display text-base font-bold text-white">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {industry.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {industry.solutions.map((sol) => (
                    <span
                      key={sol}
                      className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300 ring-1 ring-white/10"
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
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
          >
            Explore Industry Solutions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
