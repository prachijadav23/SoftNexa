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
    <section className="bg-[#F8FAFC] py-20 sm:py-24 border-t border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Relationships"
          title={testimonialsConfig.heading}
        />

        <FadeIn delay={0.1} className="mx-auto mt-10 max-w-3xl">
          {approvedTestimonials.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-xs sm:p-10">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                {testimonialsConfig.placeholderTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#475569]">
                {testimonialsConfig.placeholderDescription}
              </p>
            </div>
          ) : (
            <div className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <Quote className="h-8 w-8 text-[#2563EB]/25" />
              <blockquote className="mt-4 text-lg leading-relaxed text-[#0F172A]">
                &ldquo;{approvedTestimonials[activeIndex].feedback}&rdquo;
              </blockquote>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <div>
                  <div className="font-display text-base font-bold text-[#0F172A]">
                    {approvedTestimonials[activeIndex].clientName}
                  </div>
                  <div className="text-xs text-[#475569]">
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
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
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
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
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
