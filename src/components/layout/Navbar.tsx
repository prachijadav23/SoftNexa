"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, ArrowRight, MapPin, Clock, Mail, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DynamicIcon } from "@/components/ui/IconMap";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { company } from "@/data/company";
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
      setScrolled(window.scrollY > 24);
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
      {/* Top Dark Navy Utility Bar */}
      <div className="hidden md:block bg-[#0B162C] text-slate-300 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 lg:gap-6 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#06B6D4] whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
              ENTERPRISE SOFTWARE &amp; AI AUTOMATION
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
              {company.contact.city}, {company.contact.state}, {company.contact.country}
            </span>
          </div>

          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
              {company.contact.businessHours}
            </span>
            <a
              href={`mailto:${company.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
              {company.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main White Sticky Navigation Bar */}
      <div
        className={cn(
          "bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all duration-300",
          scrolled ? "py-2.5 shadow-md" : "py-3.5 shadow-xs"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            aria-label="SoftNexa Technologies Home"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <BrandLogo variant="dark" showSubtext />
          </Link>

          {/* Centre: Desktop Navigation */}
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
                        active ? "text-[#2563EB]" : "text-slate-700 hover:text-[#0B162C]"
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
                          "absolute bottom-1 left-3.5 right-3.5 h-0.5 origin-left rounded-full bg-[#2563EB] transition-transform duration-200",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 top-full mt-2 w-[540px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl ring-1 ring-slate-900/5"
                        >
                          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5 px-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                              Business Technology Solutions
                            </span>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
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
                                className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                              >
                                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                                  <DynamicIcon name={service.icon} className="h-4 w-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-slate-900 group-hover:text-[#2563EB]">
                                    {service.title}
                                  </div>
                                  <div className="line-clamp-1 text-xs text-slate-500">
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
                    active ? "text-[#2563EB]" : "text-slate-700 hover:text-[#0B162C]"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute bottom-1 left-3.5 right-3.5 h-0.5 origin-left rounded-full bg-[#2563EB] transition-transform duration-200",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Phone + CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-2.5 text-left">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-[#2563EB]">
                <Phone className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Connect
                </div>
                <div className="text-xs font-bold text-[#0F172A]">{company.contact.phone}</div>
              </div>
            </div>

            <Link
              href={navigation.cta.href}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5"
            >
              {navigation.cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 lg:hidden transition-colors"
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
            className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b border-slate-200 bg-white lg:hidden shadow-lg"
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
                          active ? "bg-blue-50 text-[#2563EB]" : "text-slate-800 hover:bg-slate-50"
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
                        <div className="ml-3 space-y-1 border-l-2 border-slate-100 pl-3">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#2563EB]"
                          >
                            All Services Overview
                          </Link>
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900"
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
                      active ? "bg-blue-50 text-[#2563EB]" : "text-slate-800 hover:bg-slate-50"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-slate-100">
                <Link
                  href={navigation.cta.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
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
