import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-black pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-36 md:pb-20 border-b border-blue-500/15">
      <div className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 overflow-hidden opacity-55"
      >
        <div className="bg-perspective-3d h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#3B82F6]/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#2563EB]/12 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 sm:mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="hover:text-[#60A5FA] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#60A5FA] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-slate-200 font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <FadeIn className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#0C101C]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#60A5FA] ring-1 ring-blue-500/25">
            <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_8px_#60A5FA]" />
            {eyebrow}
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
