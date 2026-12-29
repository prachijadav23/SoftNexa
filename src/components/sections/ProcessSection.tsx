import React from "react";
import { ClipboardList, Compass, PenTool, Code2, ShieldCheck, LifeBuoy } from "lucide-react";
import { company } from "@/data/company";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem, InteractiveCard } from "@/components/motion/MotionPrimitives";

const stepIcons = [ClipboardList, Compass, PenTool, Code2, ShieldCheck, LifeBuoy];

export function ProcessSection() {
  return (
    <section className="overflow-x-clip bg-white py-20 sm:py-24 border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                    <div className="group relative flex h-full flex-col items-center rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-7 text-center transition-colors duration-200 hover:bg-white hover:border-[#2563EB]/40 hover:shadow-lg">
                    {/* Circular Electric Blue Icon Node + Dark Navy Number Badge */}
                    <div className="relative mb-5">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-md shadow-blue-600/20 transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="absolute -right-2 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#0B162C] font-mono text-[11px] font-bold text-white shadow-sm">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                    <span className="mt-4 inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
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
