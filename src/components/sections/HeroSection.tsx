"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  Cpu,
  Layers,
  Globe,
  Sparkles,
  Zap,
  ChevronDown,
} from "lucide-react";
import { company } from "@/data/company";
import {
  MagneticWrapper,
  FloatingGlowVisual,
  ScrollParallax,
  MouseParallax3D,
} from "@/components/motion/MotionPrimitives";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const heroPillars = [
  { icon: Layers, label: "Custom ERP & CRM Systems" },
  { icon: Cpu, label: "AI & Process Automation" },
  { icon: Globe, label: "High-Speed Web Platforms" },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(500);
  const pointerY = useMotionValue(300);

  const cursorAura = useMotionTemplate`radial-gradient(520px circle at ${pointerX}px ${pointerY}px, rgba(37, 99, 235, 0.16), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[700px] lg:min-h-[820px] overflow-hidden bg-black pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 flex items-center"
    >
      {/* Subtle Cyber Grid + 3D Perspective Cyber Floor */}
      <div
        aria-hidden="true"
        className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden opacity-60"
      >
        <div className="bg-perspective-3d h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black" />
      </div>

      {/* Interactive Pointer-Tracking Cobalt Aura */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: cursorAura }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      {/* Drifting Ambient Cobalt & Violet Plasma Orbs */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [-20, 30, -20], y: [-15, 25, -15], scale: [1, 1.1, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-36 -left-32 h-[560px] w-[640px] rounded-full bg-[#1D4ED8]/32 blur-[150px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [20, -30, 20], y: [15, -25, 15], scale: [1.05, 0.95, 1.05] }
        }
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/4 right-0 h-[440px] w-[440px] rounded-full bg-[#4F46E5]/20 blur-[145px]"
      />

      {/* Subtle Animated Data-Stream Streaks */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: ["-15%", "115%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/25 to-transparent"
          />
          <motion.div
            animate={{ x: ["-20%", "120%"] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 1.2 }}
            className="absolute top-[18%] h-px w-48 bg-gradient-to-r from-transparent via-[#60A5FA]/50 to-transparent"
          />
          <motion.div
            animate={{ x: ["120%", "-20%"] }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear", delay: 2.5 }}
            className="absolute bottom-[22%] h-px w-56 bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Kinetic Typography, Pill CTAs & 3-Column Strip */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-[#0A1020]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#93C5FD] backdrop-blur-md shadow-[0_0_20px_rgba(37,99,235,0.2)]"
            >
              <motion.span
                animate={shouldReduceMotion ? undefined : { scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_10px_#60A5FA]"
              />
              <span>Next-Gen Software &amp; AI Engineering</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="font-display text-[36px] leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[62px]"
            >
              Building the Future of{" "}
              <motion.span
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                }
                transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% auto" }}
                className="bg-gradient-to-r from-[#BFDBFE] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent"
              >
                Tech Solutions
              </motion.span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-[17px]"
            >
              {company.heroSupportingText}
            </motion.p>

            {/* Pill Action Buttons */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5"
            >
              <MagneticWrapper className="w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="btn-cyan-glow group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </MagneticWrapper>

              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href="/services"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-black/70 px-7 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-md transition-all hover:border-blue-400/50 hover:bg-white/[0.06] hover:text-white"
                >
                  <Sparkles className="h-4 w-4 text-[#60A5FA]" />
                  <span>Explore Services</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Bottom 3-Column Mini Capability Strip */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10"
            >
              {heroPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className={`group flex items-center gap-2.5 ${idx > 0 ? "sm:pl-5" : ""} ${idx < 2 ? "sm:pr-4" : ""}`}
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-500/25 transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-medium leading-snug text-zinc-300 group-hover:text-white transition-colors">
                      {pillar.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right: 3D Isometric Cube Stage with Counter-Rotating Orbital Rings & Floating HUD Chips */}
          <div className="lg:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="relative mx-auto max-w-md lg:max-w-xl"
            >
              {/* Breathing Glow Core Behind Cube */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [0.95, 1.08, 0.95], opacity: [0.35, 0.6, 0.35] }
                }
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-12 rounded-full bg-gradient-to-tr from-[#2563EB]/30 via-[#6366F1]/25 to-[#60A5FA]/20 blur-[70px]"
              />

              {/* Dual Counter-Rotating 3D Tilted Orbital Rings */}
              {!shouldReduceMotion && (
                <div
                  aria-hidden="true"
                  style={{ perspective: 900 }}
                  className="pointer-events-none absolute inset-0"
                >
                  <motion.div
                    style={{ rotateX: 66, rotateY: -16 }}
                    animate={{ rotateZ: 360 }}
                    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-2 rounded-full border border-dashed border-blue-400/30"
                  >
                    <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#60A5FA] shadow-[0_0_16px_#60A5FA]" />
                  </motion.div>
                  <motion.div
                    style={{ rotateX: 66, rotateY: 18 }}
                    animate={{ rotateZ: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-8 rounded-full border border-indigo-400/25"
                  >
                    <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-indigo-400 shadow-[0_0_14px_#818CF8]" />
                  </motion.div>
                </div>
              )}

              <MouseParallax3D intensity={14}>
                <ScrollParallax offset={22}>
                  <FloatingGlowVisual>
                    <div className="relative aspect-square sm:aspect-[4/3] w-full overflow-hidden rounded-3xl">
                      <Image
                        src="/images/hero-isometric-cube.jpg"
                        alt="3D isometric glowing blue and violet tech cube with software and automation modules"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain mix-blend-lighten"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,#000000_98%)]"
                      />
                    </div>
                  </FloatingGlowVisual>
                </ScrollParallax>
              </MouseParallax3D>

              {/* Floating Animated Glass HUD Badges */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [-6, 6, -6] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.05 }}
                className="glass-card-dark hidden sm:flex items-center gap-2.5 absolute top-6 left-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
              >
                <span className="icon-3d-cube flex h-7 w-7 items-center justify-center rounded-lg text-[#93C5FD]">
                  <Layers className="h-3.5 w-3.5" />
                </span>
                <span>ERP &amp; CRM Core</span>
              </motion.div>

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [6, -6, 6] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                whileHover={{ scale: 1.05 }}
                className="glass-card-dark hidden sm:flex items-center gap-2.5 absolute bottom-10 right-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
              >
                <span className="icon-3d-cube flex h-7 w-7 items-center justify-center rounded-lg text-[#93C5FD]">
                  <Zap className="h-3.5 w-3.5" />
                </span>
                <span>AI &amp; n8n Automation</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Animated Scroll Cue */}
      <a
        href="#services"
        aria-label="Scroll to explore solutions"
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-400 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#60A5FA]" />
      </a>
    </section>
  );
}
