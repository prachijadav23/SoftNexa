import React from "react";
import Link from "next/link";
import { ShieldCheck, Cpu, Layers, Zap } from "lucide-react";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  InteractiveCard,
} from "@/components/motion/MotionPrimitives";

const pillars = [
  {
    icon: Layers,
    title: "Unified Systems",
    description: "Custom ERP, CRM & web platforms built around your exact workflows.",
    href: "/services/erp-development",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description: "Role-based access, clean architecture, and dependable data control.",
    href: "/technologies",
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    description: "Practical AI workflows and n8n integrations that cut manual effort.",
    href: "/services/ai-business-automation",
  },
  {
    icon: Zap,
    title: "Operational Efficiency",
    description: "Faster execution, real-time visibility, and measurable business value.",
    href: "/services",
  },
];

export function TrustPositioningSection() {
  return (
    <section className="relative overflow-x-clip bg-[#000000] py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Why <span className="text-[#60A5FA]">SoftNexa?</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            We combine business understanding with modern engineering to replace fragmented tools with connected systems.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <InteractiveCard>
                  <Link
                    href={item.href}
                    className="glass-card-dark group flex h-full flex-col rounded-2xl p-6 transition-all duration-300"
                  >
                    <div className="icon-3d-cube flex h-12 w-12 items-center justify-center rounded-xl text-[#93C5FD] transition-all duration-300 group-hover:scale-110 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </Link>
                </InteractiveCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
