import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { technologyCategories } from "@/data/technologies";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  StaggerContainer,
  StaggerItem,
  FadeIn,
  InteractiveCard,
} from "@/components/motion/MotionPrimitives";

export function TechnologiesSection() {
  return (
    <section id="technologies" className="relative overflow-x-clip bg-[#000000] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Stack"
          title="Powered by"
          highlightTitle="Modern Technologies."
          description="We build on proven, maintainable technologies across frontend, backend, databases, AI, automation, cloud, and business analytics."
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {technologyCategories.map((group) => (
            <StaggerItem key={group.category}>
              <InteractiveCard lift={-4}>
                <div className="glass-card-dark h-full rounded-2xl p-6 transition-all duration-200">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-bold text-white">
                      {group.category}
                    </h3>
                    <span className="text-xs font-mono font-semibold text-[#60A5FA]">
                      {group.items.length} Tools
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {group.description}
                  </p>

                  <div className="mt-4 space-y-2">
                    {group.items.map((tech) => (
                      <div
                        key={`${group.category}-${tech.name}`}
                        className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition-all duration-150 hover:border-blue-400/40 hover:bg-white/[0.06]"
                      >
                        <span className="text-sm font-semibold text-white">
                          {tech.name}
                        </span>
                        <span className="text-xs text-slate-400 text-right">{tech.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.12} className="mt-10 text-center">
          <Link
            href="/technologies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-blue-300"
          >
            Explore Our Full Technology Architecture
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
