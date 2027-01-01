import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { FadeIn, MagneticWrapper } from "@/components/motion/MotionPrimitives";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24 text-white border-t border-blue-500/15">
      <div className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 overflow-hidden opacity-55"
      >
        <div className="bg-perspective-3d h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#60A5FA] sm:text-sm">
            <span className="font-mono font-bold">{"//"}</span>
            <span>Let&apos;s Build Together</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Move Your{" "}
            <span className="text-[#60A5FA]">Business Forward?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
            Let&apos;s discuss your business goals and explore how the right technology can help you achieve them.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticWrapper className="w-full sm:w-auto">
              <Link
                href="/contact"
                className="btn-blue-glow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticWrapper>

            <Link
              href="/contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-blue-400/30 bg-[#0C101C]/60 px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-[#60A5FA] hover:bg-[#151F3A] hover:text-white"
            >
              <MessageSquare className="h-4 w-4 text-[#60A5FA]" />
              Contact Our Team
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
