"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DynamicIcon } from "@/components/ui/IconMap";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div
        className={cn(
          "transition-all duration-300 border-b",
          scrolled
            ? "bg-black/90 backdrop-blur-xl border-white/10 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.65)]"
            : "bg-black/60 backdrop-blur-md border-white/[0.06] py-4"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            aria-label="SoftNexa Technologies Home"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
          >
            <BrandLogo variant="light" />
          </Link>

          {/* Center: Clean Minimal Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navigation.main.map((item) => {
              const active = isActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={cn(
                        "group relative inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                        active ? "text-[#60A5FA]" : "text-slate-300 hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          servicesOpen && "rotate-180"
                        )}
                      />
                      <span
                        className={cn(
                          "absolute bottom-1 left-3.5 right-3.5 h-[2px] origin-left rounded-full bg-[#60A5FA] shadow-[0_0_8px_rgba(56,189,248,0.8)] transition-transform duration-200",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 top-full mt-2.5 w-[540px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl border border-white/15 bg-[#070A12]/95 p-4 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                        >
                          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5 px-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Business Technology Solutions
                            </span>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#60A5FA] hover:text-blue-300"
                            >
                              View All Services <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {services.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/[0.05]"
                              >
                                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#60A5FA] ring-1 ring-blue-500/20 group-hover:bg-[#3B82F6] group-hover:text-white transition-colors">
                                  <DynamicIcon name={service.icon} className="h-4 w-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-white group-hover:text-[#60A5FA] transition-colors">
                                    {service.title}
                                  </div>
                                  <div className="line-clamp-1 text-xs text-slate-400">
                                    {service.tagline}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    active ? "text-[#60A5FA]" : "text-slate-300 hover:text-white"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute bottom-1 left-3.5 right-3.5 h-[2px] origin-left rounded-full bg-[#60A5FA] shadow-[0_0_8px_rgba(56,189,248,0.8)] transition-transform duration-200",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Glowing Cyan Pill CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} className="hidden sm:block">
              <Link
                href={navigation.cta.href}
                className="btn-blue-glow inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold text-white"
              >
                {navigation.cta.label}
              </Link>
            </motion.div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 lg:hidden transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/15 bg-black/95 backdrop-blur-xl lg:hidden shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-4">
              {navigation.main.map((item) => {
                const active = isActive(item.href);

                if (item.hasDropdown) {
                  return (
                    <div key={item.href} className="space-y-1">
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium",
                          active ? "bg-blue-500/15 text-[#60A5FA]" : "text-slate-200 hover:bg-white/5"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            mobileServicesOpen && "rotate-180"
                          )}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="ml-3 space-y-1 border-l border-blue-500/25 pl-3">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#60A5FA]"
                          >
                            All Services Overview
                          </Link>
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-base font-medium",
                      active ? "bg-blue-500/15 text-[#60A5FA]" : "text-slate-200 hover:bg-white/5"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-white/10">
                <Link
                  href={navigation.cta.href}
                  onClick={() => setMobileOpen(false)}
                  className="btn-blue-glow flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white"
                >
                  {navigation.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
