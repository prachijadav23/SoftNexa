"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Home, Layers, FolderKanban, Cpu, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const dockItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Layers },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Tech", href: "/technologies", icon: Cpu },
  { label: "Contact", href: "/contact", icon: MessageSquare },
];

export function MobileDock() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <motion.nav
      aria-label="Mobile & Tablet Quick Dock"
      initial={shouldReduceMotion ? { opacity: 1 } : { y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 lg:hidden"
    >
      <div className="glass-card-dark flex items-center justify-between rounded-2xl border border-white/15 bg-black/85 px-2 py-1.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold transition-colors",
                active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              {active && (
                <motion.span
                  layoutId="mobileDockActive"
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#2563EB]/35 to-[#1D4ED8]/20 ring-1 ring-blue-400/40 shadow-[0_0_16px_rgba(37,99,235,0.35)]"
                />
              )}
              <Icon
                className={cn(
                  "relative z-10 h-4 w-4 transition-transform duration-200",
                  active ? "text-[#60A5FA] scale-110" : "text-zinc-400"
                )}
              />
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
