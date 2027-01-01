"use client";

import React, { useState } from "react";
import { Quote, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { testimonials, testimonialsConfig } from "@/data/testimonials";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export function TestimonialsSection() {
  const approvedTestimonials = testimonials.filter((t) => t.approved);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative overflow-x-clip bg-[#05070D] py-20 sm:py-24 border-t border-blue-500/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Relationships"
          title={testimonialsConfig.heading}
        />

        <FadeIn delay={0.1} className="mx-auto mt-10 max-w-3xl">
          {approvedTestimonials.length === 0 ? (
            <div className="glass-card-dark rounded-2xl border border-dashed border-blue-500/30 p-8 text-center sm:p-10">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-400/25">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {testimonialsConfig.placeholderTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                {testimonialsConfig.placeholderDescription}
              </p>
            </div>
          ) : (
            <div className="glass-card-dark relative rounded-2xl p-8 sm:p-10">
              <Quote className="h-8 w-8 text-[#60A5FA]/30" />
              <blockquote className="mt-4 text-lg leading-relaxed text-white">
                &ldquo;{approvedTestimonials[activeIndex].feedback}&rdquo;
              </blockquote>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <div className="font-display text-base font-bold text-white">
                    {approvedTestimonials[activeIndex].clientName}
                  </div>
                  <div className="text-xs text-slate-400">
                    {approvedTestimonials[activeIndex].designation},{" "}
                    {approvedTestimonials[activeIndex].company}
                  </div>
                </div>

                {approvedTestimonials.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === 0 ? approvedTestimonials.length - 1 : prev - 1
                        )
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-300 hover:border-[#60A5FA] hover:text-white transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === approvedTestimonials.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-300 hover:border-[#60A5FA] hover:text-white transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
