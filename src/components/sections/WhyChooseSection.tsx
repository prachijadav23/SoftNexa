import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { company } from "@/data/company";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem, FadeIn, InteractiveCard } from "@/components/motion/MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section className="overflow-x-clip bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Why Choose SoftNexa"
              watermark="ADVANTAGES"
              title="More Than Technology."
              highlightTitle="A Partner in Your Growth."
              description="At SoftNexa, we believe every business deserves technology that works around its needs, not the other way around. We combine business understanding with practical technology to develop solutions that simplify work and create meaningful value."
              align="left"
            />
          </div>

          <div className="lg:col-span-6">
            <FadeIn delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0B162C] shadow-md">
                <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full">
                  <Image
                    src="/images/about-4.jpg"
                    alt="SoftNexa team reviewing business workflows and technology architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B162C]/90 via-[#0B162C]/30 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-center justify-between gap-2.5 p-4 sm:p-5 text-white">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-100 sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                    <span>Practical, scalable software aligned with real operations</span>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                  >
                    Talk to Us <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {company.advantages.map((adv) => (
            <StaggerItem key={adv.number}>
              <InteractiveCard>
                <div className="group h-full rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 transition-colors duration-200 hover:bg-white hover:border-[#2563EB]/40 hover:shadow-lg">
                <div className="inline-flex items-center justify-center rounded-lg bg-[#0B162C] px-2.5 py-1 font-mono text-xs font-bold text-[#06B6D4] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                  {adv.number}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                  {adv.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {adv.description}
                </p>
              </div>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
