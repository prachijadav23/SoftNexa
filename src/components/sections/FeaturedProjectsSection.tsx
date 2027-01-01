"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Info, LayoutGrid, GalleryHorizontalEnd } from "lucide-react";
import { projects, projectCategories, type ProjectCategory } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  "Demo Concept": "bg-[#000000]/85 text-[#60A5FA] ring-blue-400/35",
  "In Development": "bg-amber-950/85 text-amber-300 ring-amber-400/35",
  Completed: "bg-emerald-950/85 text-emerald-300 ring-emerald-400/35",
};

export function FeaturedProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [mobileView, setMobileView] = useState<"swipe" | "grid">("swipe");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative overflow-x-clip bg-[#000000] py-20 sm:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          watermark="PROJECTS"
          title="Turning Ideas Into"
          highlightTitle="Working Solutions."
          description="Explore our solution architectures and in-development systems across ERP, CRM, corporate web platforms, AI automation, and business analytics."
        />

        {/* Honest Placeholder Notice */}
        <FadeIn delay={0.08} className="mx-auto mt-6 max-w-2xl">
          <div className="flex items-start gap-2.5 rounded-xl border border-blue-500/20 bg-[#080B14]/80 px-4 py-3 text-xs text-slate-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
            <span>
              The showcases below are editable demo blueprints and in-development architectures. Approved client case studies will be published as they complete sign-off.
            </span>
          </div>
        </FadeIn>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {projectCategories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  isSelected
                    ? "text-white"
                    : "bg-[#0C101C] text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="btn-blue-glow absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile & Tablet View Mode Switcher (< lg) */}
        <div className="mt-5 flex items-center justify-center lg:hidden">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#080B14] p-1">
            <button
              type="button"
              onClick={() => setMobileView("swipe")}
              className={cn(
                "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                mobileView === "swipe" ? "text-white" : "text-zinc-400"
              )}
            >
              {mobileView === "swipe" && (
                <motion.span
                  layoutId="projectViewMode"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#2563EB]"
                />
              )}
              <GalleryHorizontalEnd className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Swipe Deck</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileView("grid")}
              className={cn(
                "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                mobileView === "grid" ? "text-white" : "text-zinc-400"
              )}
            >
              {mobileView === "grid" && (
                <motion.span
                  layoutId="projectViewMode"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#2563EB]"
                />
              )}
              <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Grid View</span>
            </button>
          </div>
        </div>

        {/* Project Cards Grid / Mobile Swipe Deck */}
        <motion.div
          layout
          className={cn(
            "mt-8 lg:mt-10",
            mobileView === "swipe"
              ? "flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible"
              : "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                whileHover={{
                  y: -6,
                  transition: { type: "spring", stiffness: 380, damping: 24 },
                }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "glass-card-dark group flex flex-col justify-between overflow-hidden rounded-2xl transition-all duration-300",
                  mobileView === "swipe" && "w-[84vw] sm:w-[62vw] md:w-[46vw] shrink-0 snap-center lg:w-auto lg:shrink"
                )}
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#080B14]">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/45 to-transparent" />

                    <div className="relative flex h-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#3B82F6]/90 px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
                          {project.category}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 backdrop-blur-sm",
                            statusColors[project.status] || "bg-[#000000] text-slate-200"
                          )}
                        >
                          {project.status}
                        </span>
                      </div>

                      <div className="text-xs font-medium text-slate-300">
                        Industry: {project.industry}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-slate-300 ring-1 ring-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="border-t border-white/10 px-6 py-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#60A5FA] hover:text-blue-300"
                  >
                    View Project
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-[#0C101C]/60 px-7 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-[#60A5FA] hover:bg-[#151F3A] hover:text-white"
          >
            View All Projects &amp; Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
