import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { company } from "@/data/company";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  StaggerContainer,
  StaggerItem,
  FadeIn,
  InteractiveCard,
} from "@/components/motion/MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section className="relative overflow-x-clip bg-[#000000] py-20 sm:py-24">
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
              <div className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-[#080B14] shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
                <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full">
                  <Image
                    src="/images/about-4.jpg"
                    alt="SoftNexa team reviewing business workflows and technology architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/35 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-center justify-between gap-2.5 p-4 sm:p-5 text-white">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-200 sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                    <span>Practical, scalable software aligned with real operations</span>
                  </div>
                  <Link
                    href="/contact"
                    className="btn-blue-glow inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold text-white"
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
                <div className="glass-card-dark group h-full rounded-2xl p-6 transition-all duration-200">
                  <div className="inline-flex items-center justify-center rounded-lg bg-[#2563EB]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#60A5FA] ring-1 ring-blue-400/25 transition-colors group-hover:bg-[#3B82F6] group-hover:text-white">
                    {adv.number}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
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
