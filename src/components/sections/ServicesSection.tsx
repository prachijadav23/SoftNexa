"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronDown, Check } from "lucide-react";
import { services } from "@/data/services";
import { DynamicIcon } from "@/components/ui/IconMap";
import {
  FadeIn,
  MagneticWrapper,
  MouseParallax3D,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const servicePreviews: Record<string, string> = {
  "erp-development": "/images/project-erp.jpg",
  "crm-development": "/images/project-crm.jpg",
  "website-development": "/images/project-web.jpg",
  "ai-business-automation": "/images/project-ai.jpg",
  "digital-marketing": "/images/project-analytics.jpg",
  "business-consulting": "/images/about-1.jpg",
};

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];
  const previewImage = servicePreviews[activeService.slug] || "/images/about-1.jpg";

  return (
    <section
      id="services"
      className="relative overflow-x-clip bg-black py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching "What We Do" */}
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            What We Do
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Comprehensive technology solutions across multiple industries
          </p>
        </FadeIn>

        {/* Interactive 2-Column Accordion + Cross-Fading Visual Preview */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive Glowing Accordion Stack */}
          <div className="lg:col-span-6 space-y-3">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={service.slug}
                  layout
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-all duration-300",
                    isActive
                      ? "border-[#2563EB]/80 bg-gradient-to-br from-[#0B1224] to-[#050811] shadow-[0_0_28px_rgba(37,99,235,0.22)]"
                      : "border-white/10 bg-[#07090E] hover:border-white/20"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-4.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all",
                          isActive
                            ? "icon-3d-cube text-[#93C5FD]"
                            : "bg-white/[0.05] text-zinc-400 border border-white/10"
                        )}
                      >
                        <DynamicIcon name={service.icon} className="h-5 w-5" />
                      </div>
                      <span
                        className={cn(
                          "font-display text-base font-bold sm:text-lg",
                          isActive ? "text-white" : "text-zinc-300"
                        )}
                      >
                        {service.title}
                      </span>
                    </div>

                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform duration-300",
                        isActive ? "rotate-180 text-[#60A5FA]" : "text-zinc-500"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-5 pb-5 pt-4 sm:px-6">
                          <p className="text-sm leading-relaxed text-zinc-300">
                            {service.description}
                          </p>
                          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {service.offerings.slice(0, 4).map((item) => (
                              <div
                                key={item}
                                className="flex items-center gap-2 text-xs text-zinc-300"
                              >
                                <Check className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                                <span className="truncate">{item}</span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-5">
                            <Link
                              href={`/services/${service.slug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#60A5FA] hover:text-blue-300"
                            >
                              Explore {service.shortTitle}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Live 3D Cross-Fading Visual Preview Card */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <MouseParallax3D intensity={10}>
              <div className="glass-card-dark relative overflow-hidden rounded-3xl p-2.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.slug}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={previewImage}
                      alt={activeService.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <span className="inline-block rounded-full bg-[#2563EB]/90 px-3 py-1 text-[11px] font-semibold text-white">
                    {activeService.shortTitle}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {activeService.tagline}
                  </h3>
                </div>
              </div>
            </div>
            </MouseParallax3D>

            <div className="mt-6 flex justify-end">
              <MagneticWrapper>
                <Link
                  href="/services"
                  className="btn-cyan-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  View All Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticWrapper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
