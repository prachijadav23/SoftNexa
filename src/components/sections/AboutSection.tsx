import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Layers, Cpu } from "lucide-react";
import { company } from "@/data/company";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export function AboutSection() {
  return (
    <section className="bg-white py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:gap-14 lg:grid-cols-12">
          {/* Left: 4-Photo Bento Collage with Electric-Blue Accents & Center Badge */}
          <div className="lg:col-span-6">
            <FadeIn>
              <div className="relative mx-auto max-w-lg">
                {/* Decorative blue offset accents */}
                <div
                  aria-hidden="true"
                  className="absolute -left-3 -top-3 h-32 w-32 rounded-3xl bg-[#2563EB]/15"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 h-36 w-36 rounded-3xl bg-[#2563EB]"
                />

                <div className="relative grid grid-cols-12 gap-3.5">
                  {/* Top Left Wide Photo */}
                  <div className="col-span-7 overflow-hidden rounded-2xl border-2 border-white shadow-md">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src="/images/about-1.jpg"
                        alt="SoftNexa engineering and consulting team collaborating"
                        fill
                        sizes="(max-width: 768px) 60vw, 28vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Top Right Portrait Photo */}
                  <div className="col-span-5 overflow-hidden rounded-2xl border-2 border-white shadow-md">
                    <div className="relative aspect-[3/4] h-full w-full">
                      <Image
                        src="/images/about-2.jpg"
                        alt="SoftNexa technology strategy session"
                        fill
                        sizes="(max-width: 768px) 40vw, 20vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Bottom Left Photo */}
                  <div className="col-span-5 overflow-hidden rounded-2xl border-2 border-white shadow-md">
                    <div className="relative aspect-[4/4] h-full w-full">
                      <Image
                        src="/images/about-3.jpg"
                        alt="UI/UX and software engineering workspace"
                        fill
                        sizes="(max-width: 768px) 40vw, 20vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Bottom Right Wide Photo */}
                  <div className="col-span-7 overflow-hidden rounded-2xl border-2 border-white shadow-md">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src="/images/about-4.jpg"
                        alt="Business analysts reviewing operational dashboards"
                        fill
                        sizes="(max-width: 768px) 60vw, 28vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Center Circular Partner Badge */}
                  <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                    <div className="flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border-4 border-white bg-[#2563EB] text-center text-white shadow-xl">
                      <span className="font-display text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">
                        SoftNexa
                      </span>
                      <span className="mt-0.5 text-[8px] sm:text-[9px] font-medium uppercase tracking-widest text-blue-100">
                        Tech Partner
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right: Editorial Copy & Capability Pillars */}
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="About Us"
              watermark="ABOUT US"
              title="Technology Meets"
              highlightTitle="Business Understanding."
              align="left"
            />
            <FadeIn delay={0.1} className="mt-6 space-y-4 text-base leading-relaxed text-[#475569]">
              {company.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </FadeIn>

            {/* Clean capability summary row (no invented metrics) */}
            <FadeIn delay={0.15} className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                  <Layers className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">Connected Systems</div>
                  <div className="text-xs text-[#475569]">ERP, CRM &amp; web platforms built to work together</div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#06B6D4]/15 text-[#0284C7]">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">AI &amp; Automation</div>
                  <div className="text-xs text-[#475569]">Reducing repetitive manual work safely</div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5"
              >
                Discover SoftNexa
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                Tailored to your workflows
              </span>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
