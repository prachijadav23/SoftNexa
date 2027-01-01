"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Cpu, Database, Globe, Layers, ShieldCheck, TrendingUp } from "lucide-react";

const capabilityItems = [
  { label: "Custom ERP", icon: Database },
  { label: "CRM Platforms", icon: Layers },
  { label: "AI & n8n Automation", icon: Cpu },
  { label: "Next.js Websites", icon: Globe },
  { label: "Digital Growth", icon: TrendingUp },
  { label: "Cloud Security", icon: ShieldCheck },
];

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
      {capabilityItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="flex items-center gap-2.5 text-white/90 transition-opacity hover:text-white"
          >
            <Icon className="h-5 w-5 shrink-0 text-white" />
            <span className="whitespace-nowrap font-display text-sm font-bold tracking-tight sm:text-base">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function ServiceTickerRibbon() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Core SoftNexa Capabilities"
      className="relative overflow-hidden bg-black py-14 sm:py-16"
    >
      {/* Glowing Cobalt Blue Horizontal Wave Band matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_75%_at_50%_50%,rgba(37,99,235,0.75)_0%,rgba(29,78,216,0.4)_45%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
          Core Capabilities
        </h2>
        <p className="mt-1.5 text-xs text-blue-100/80 sm:text-sm">
          Engineering reliable software, automation, and digital growth systems
        </p>
      </div>

      {/* Continuous Infinite Marquee */}
      <div className="relative z-10 mt-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-black via-black/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-black via-black/60 to-transparent"
        />

        {shouldReduceMotion ? (
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4">
            <MarqueeTrack />
          </div>
        ) : (
          <motion.div
            className="flex w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <MarqueeTrack />
            <MarqueeTrack />
          </motion.div>
        )}
      </div>
    </section>
  );
}
