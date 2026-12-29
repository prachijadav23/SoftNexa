"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Info } from "lucide-react";
import { projects, projectCategories, type ProjectCategory } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  "Demo Concept": "bg-white/95 text-[#2563EB] ring-blue-200",
  "In Development": "bg-amber-50/95 text-amber-700 ring-amber-200",
  Completed: "bg-emerald-50/95 text-emerald-700 ring-emerald-200",
};

export function FeaturedProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="overflow-x-clip bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          watermark="PROJECTS"
          title="Turning Ideas Into"
          highlightTitle="Working Solutions."
          description="Explore our solution architectures and in-development systems across ERP, CRM, corporate web platforms, AI automation, and business analytics."
        />

        {/* Honest Placeholder Notice */}
        <FadeIn delay={0.08} className="mx-auto mt-6 max-w-2xl">
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 shadow-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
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
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#2563EB] shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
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
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors duration-300 hover:border-[#2563EB] hover:shadow-xl"
              >
                {/* Visual Photo Preview Header */}
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#0B162C]">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B162C]/85 via-[#0B162C]/25 to-transparent" />

                    <div className="relative flex h-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
                          {project.category}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1",
                            statusColors[project.status] || "bg-white text-slate-700"
                          )}
                        >
                          {project.status}
                        </span>
                      </div>

                      <div className="text-xs font-medium text-slate-200">
                        Industry: {project.industry}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="border-t border-slate-100 px-6 py-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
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
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-[#0F172A] transition-all hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            View All Projects &amp; Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
