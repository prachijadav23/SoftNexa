import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare } from "lucide-react";
import { FadeIn, MagneticWrapper } from "@/components/motion/MotionPrimitives";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B162C] py-20 sm:py-24 text-white">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-team.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B162C] via-[#0B162C]/90 to-[#0B162C]" />
      </div>
      <div className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#06B6D4] sm:text-sm">
            <span className="font-mono font-bold">{"//"}</span>
            <span>Let&apos;s Build Together</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Move Your Business Forward?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Let&apos;s discuss your business goals and explore how the right technology can help you achieve them.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticWrapper className="w-full sm:w-auto">
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticWrapper>

            <Link
              href="/contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              <MessageSquare className="h-4 w-4 text-[#06B6D4]" />
              Contact Our Team
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
