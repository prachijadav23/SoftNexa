import React from "react";
import { ClipboardList, Compass, PenTool, Code2, ShieldCheck, LifeBuoy } from "lucide-react";
import { company } from "@/data/company";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  StaggerContainer,
  StaggerItem,
  InteractiveCard,
} from "@/components/motion/MotionPrimitives";

const stepIcons = [ClipboardList, Compass, PenTool, Code2, ShieldCheck, LifeBuoy];

export function ProcessSection() {
  return (
    <section className="relative overflow-x-clip bg-[#05070D] py-20 sm:py-24 border-y border-blue-500/10">
      <div className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Work Process"
          watermark="WORK PROCESS"
          title="Our Proven"
          highlightTitle="Work Process"
          description="From understanding requirements to ongoing support, our six-step workflow keeps every project clear, measurable, and on track."
        />

        <div className="relative mt-16">
          <StaggerContainer className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {company.processSteps.map((item, idx) => {
              const Icon = stepIcons[idx] || ClipboardList;
              return (
                <StaggerItem key={item.step}>
                  <InteractiveCard>
                    <div className="glass-card-dark group relative flex h-full flex-col items-center rounded-2xl p-7 text-center transition-all duration-200">
                      <div className="relative mb-5">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB]/20 text-[#60A5FA] ring-1 ring-blue-400/35 shadow-[0_0_24px_rgba(6,182,212,0.22)] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#3B82F6] group-hover:text-white">
                          <Icon className="h-7 w-7" />
                        </div>
                        <span className="absolute -right-2 -top-1 flex h-7 w-7 items-center justify-center rounded-full border border-blue-400/40 bg-[#000000] font-mono text-[11px] font-bold text-[#60A5FA] shadow-sm">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                      <span className="mt-4 inline-block rounded-full bg-blue-500/15 px-3 py-1 text-[11px] font-semibold text-[#60A5FA] ring-1 ring-blue-400/25">
                        {item.deliverable}
                      </span>
                    </div>
                  </InteractiveCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
