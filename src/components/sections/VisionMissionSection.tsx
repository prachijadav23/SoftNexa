import React from "react";
import Image from "next/image";
import { Compass, Target, Lightbulb } from "lucide-react";
import { company } from "@/data/company";
import { DynamicIcon } from "@/components/ui/IconMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem, FadeIn, InteractiveCard } from "@/components/motion/MotionPrimitives";

export function VisionMissionSection() {
  return (
    <section className="bg-[#0B162C] py-20 sm:py-24 text-white relative overflow-hidden">
      {/* Subtle blended corporate photo background */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/about-1.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B162C] via-[#0B162C]/90 to-[#0B162C]" />
      </div>
      <div className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Vision, Mission & Values"
          watermark="VALUES"
          title="Guided by Purpose."
          highlightTitle="Built on Integrity."
          description="Every engagement is grounded in clear principles that prioritize long-term business impact over short-term complexity."
          theme="dark"
        />

        {/* Vision, Mission, Philosophy Cards */}
        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <StaggerItem>
            <InteractiveCard>
              <div className="h-full rounded-2xl border border-white/15 bg-[#132240]/85 p-7 backdrop-blur-sm transition-colors hover:border-[#06B6D4]/40">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">Our Vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {company.vision}
                </p>
              </div>
            </InteractiveCard>
          </StaggerItem>

          <StaggerItem>
            <InteractiveCard>
              <div className="h-full rounded-2xl border border-white/15 bg-[#132240]/85 p-7 backdrop-blur-sm transition-colors hover:border-[#06B6D4]/40">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#06B6D4]/20 text-[#06B6D4]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">Our Mission</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {company.mission}
                </p>
              </div>
            </InteractiveCard>
          </StaggerItem>

          <StaggerItem>
            <InteractiveCard>
              <div className="h-full rounded-2xl border border-white/15 bg-[#132240]/85 p-7 backdrop-blur-sm transition-colors hover:border-[#06B6D4]/40">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">Our Philosophy</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {company.philosophy}
                </p>
              </div>
            </InteractiveCard>
          </StaggerItem>
        </StaggerContainer>

        {/* Core Values */}
        <FadeIn delay={0.15} className="mt-14">
          <div className="mb-6 text-center">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#06B6D4]">
              Core Values
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {company.coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-xs transition-colors hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                    <DynamicIcon name={value.icon} className="h-4 w-4" />
                  </div>
                  <h4 className="font-display text-base font-bold text-white">
                    {value.title}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
