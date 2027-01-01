"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { Cpu, Database, Globe, Layers, ShieldCheck, TrendingUp } from "lucide-react";

const capabilityItems = [
  { label: "Custom ERP", icon: Database, href: "/services/erp-development" },
  { label: "CRM Platforms", icon: Layers, href: "/services/crm-development" },
  { label: "AI & n8n Automation", icon: Cpu, href: "/services/ai-business-automation" },
  { label: "Next.js Websites", icon: Globe, href: "/services/website-development" },
  { label: "Digital Growth", icon: TrendingUp, href: "/services/digital-marketing" },
  { label: "Cloud Security", icon: ShieldCheck, href: "/technologies" },
];

function MarqueeSet({ setKey }: { setKey: string }) {
  return (
    <div className="flex shrink-0 items-center gap-3.5 pr-3.5 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6">
      {capabilityItems.map((item) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={`${setKey}-${item.label}`}
            whileHover={{ y: -4, scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
          >
            <Link
              href={item.href}
              className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-black/55 px-3.5 py-2 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_24px_rgba(0,0,0,0.45)] transition-colors hover:border-blue-400/60 hover:bg-[#0A1328]/80 sm:px-5 sm:py-2.5"
            >
              <span className="icon-3d-cube flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#93C5FD] transition-transform duration-200 group-hover:scale-110 group-hover:text-white sm:h-8 sm:w-8">
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <span className="whitespace-nowrap font-display text-xs font-bold tracking-tight text-white/95 group-hover:text-white sm:text-sm lg:text-base">
                {item.label}
              </span>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}

export function ServiceTickerRibbon() {
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  // Seamless infinite frame-based scroll that slows smoothly on hover without jumping
  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || !trackRef.current) return;
    const halfWidth = trackRef.current.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const speed = isHovered ? 18 : 62; // px per second
    let nextX = x.get() - (speed * delta) / 1000;
    if (nextX <= -halfWidth) {
      nextX += halfWidth;
    }
    x.set(nextX);
  });

  return (
    <section
      aria-label="Core SoftNexa Capabilities"
      className="relative overflow-hidden bg-black py-12 sm:py-16 lg:py-20"
    >
      {/* Breathing Animated Cobalt Blue Horizontal Wave Band */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_92%_78%_at_50%_50%,rgba(37,99,235,0.78)_0%,rgba(29,78,216,0.42)_46%,transparent_82%)]"
      />

      {/* Subtle Animated Light Sweep Across Band */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-blue-300/12 to-transparent skew-x-12"
        />
      )}

      {/* Smooth Black Top & Bottom Edge Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 sm:h-12 bg-gradient-to-b from-black to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-12 bg-gradient-to-t from-black to-transparent"
      />

      {/* Animated Heading & Subtitle */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8"
      >
        <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
          Core Capabilities
        </h2>
        <p className="mt-1.5 text-xs text-blue-100/85 sm:text-sm">
          Engineering reliable software, automation, and digital growth systems
        </p>
      </motion.div>

      {/* Seamless Responsive Infinite Marquee */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative z-10 mt-7 sm:mt-9 overflow-hidden py-2"
      >
        {/* Left & Right Edge Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-24 lg:w-32 bg-gradient-to-r from-black via-black/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-24 lg:w-32 bg-gradient-to-l from-black via-black/70 to-transparent"
        />

        {shouldReduceMotion ? (
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4">
            <MarqueeSet setKey="static" />
          </div>
        ) : (
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max will-change-transform"
          >
            {/* 4 copies ensure zero gaps on mobile, tablet, desktop, and ultrawide monitors */}
            <MarqueeSet setKey="a" />
            <MarqueeSet setKey="b" />
            <MarqueeSet setKey="c" />
            <MarqueeSet setKey="d" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
