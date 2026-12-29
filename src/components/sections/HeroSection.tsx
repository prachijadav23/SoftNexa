"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Layers, Compass } from "lucide-react";
import { company } from "@/data/company";
import { MagneticWrapper } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[600px] sm:min-h-[660px] lg:min-h-[740px] overflow-hidden bg-[#0B162C] pt-28 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28 flex items-center">
      {/* Full-bleed user-supplied glass office meeting photograph */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-meeting.jpg"
          alt="SoftNexa technology consultants and business leaders collaborating in a modern glass office"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        {/* Deep navy left-weighted scrim for strong editorial readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B162C]/95 via-[#0B162C]/75 to-[#0B162C]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B162C]/90 via-transparent to-[#0B162C]/50" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left">
          {/* Large Bold Two-Tone Display Brand Title */}
          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-display text-[32px] leading-[1.1] font-extrabold uppercase tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px] lg:leading-[1.06]"
          >
            SOFTNEXA{" "}
            <span className="text-[#38BDF8]">TECHNOLOGIES</span>
          </motion.h1>

          {/* Tagline Sub-heading */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-5 font-display text-base font-bold uppercase tracking-wider text-white sm:text-xl"
          >
            TECHNOLOGY THAT MOVES{" "}
            <span className="text-[#38BDF8]">BUSINESS FORWARD.</span>
          </motion.p>

          {/* Capabilities Pipe Strip + Supporting Text */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-3 text-sm font-medium text-slate-200 sm:text-base"
          >
            Custom ERP &nbsp;|&nbsp; CRM Development &nbsp;|&nbsp; Business Websites &nbsp;|&nbsp; AI &amp; Process Automation &nbsp;|&nbsp; Digital Marketing
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {company.heroSupportingText}
          </motion.p>

          {/* Action Buttons Row */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
          >
            <MagneticWrapper className="w-full sm:w-auto">
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5 sm:text-sm"
              >
                Let&apos;s Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticWrapper>

            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/services"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#0B162C]/70 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:bg-white/15 hover:border-white/40 sm:text-sm"
              >
                <Layers className="h-4 w-4 text-[#38BDF8]" />
                Explore Our Solutions
              </Link>
            </motion.div>

            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/projects"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#0B162C]/70 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:bg-white/15 hover:border-white/40 sm:text-sm"
              >
                <Compass className="h-4 w-4 text-[#38BDF8]" />
                View Projects
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Centered Scroll Indicator */}
      <a
        href="#services"
        aria-label="Scroll to explore solutions"
        className="absolute bottom-4 sm:bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-300 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#38BDF8]" />
      </a>
    </section>
  );
}
