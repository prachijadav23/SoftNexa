import React from "react";
import { Compass, Target, Lightbulb } from "lucide-react";
import { company } from "@/data/company";
import { DynamicIcon } from "@/components/ui/IconMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  StaggerContainer,
  StaggerItem,
  FadeIn,
  InteractiveCard,
} from "@/components/motion/MotionPrimitives";

export function VisionMissionSection() {
  return (
    <section className="relative overflow-hidden bg-[#05070D] py-20 sm:py-24 text-white border-y border-blue-500/10">
      <div className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Vision, Mission & Values"
          watermark="VALUES"
          title="Guided by Purpose."
          highlightTitle="Built on Integrity."
          description="Every engagement is grounded in clear principles that prioritize long-term business impact over short-term complexity."
        />

        {/* Vision, Mission, Philosophy Cards */}
        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <StaggerItem>
            <InteractiveCard>
              <div className="glass-card-dark h-full rounded-2xl p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-400/25">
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
              <div className="glass-card-dark h-full rounded-2xl p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#60A5FA] ring-1 ring-blue-400/25">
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
              <div className="glass-card-dark h-full rounded-2xl p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#60A5FA] ring-1 ring-white/15">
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
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#60A5FA]">
              Core Values
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {company.coreValues.map((value) => (
              <div
                key={value.title}
                className="glass-card-dark rounded-xl p-5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#60A5FA] ring-1 ring-blue-400/25">
                    <DynamicIcon name={value.icon} className="h-4 w-4" />
                  </div>
                  <h4 className="font-display text-base font-bold text-white">
                    {value.title}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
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
