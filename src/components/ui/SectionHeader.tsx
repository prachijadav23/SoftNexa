import React from "react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion/MotionPrimitives";

interface SectionHeaderProps {
  eyebrow?: string;
  watermark?: string;
  title: string;
  highlightTitle?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  watermark,
  title,
  highlightTitle,
  description,
  align = "center",
  theme = "light",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <FadeIn
      className={cn(
        "relative max-w-3xl",
        isCenter ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {watermark && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none select-none font-display text-[34px] font-extrabold uppercase tracking-widest sm:text-5xl lg:text-7xl",
            isCenter ? "left-1/2 -translate-x-1/2" : "left-0",
            "absolute -top-4 sm:-top-6 z-0 max-w-full overflow-hidden whitespace-nowrap opacity-60",
            isDark ? "text-white/[0.04]" : "text-slate-200/70"
          )}
        >
          {watermark}
        </span>
      )}

      <div className="relative z-10">
        {eyebrow && (
          <div
            className={cn(
              "mb-2.5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider sm:text-sm",
              isDark ? "text-[#06B6D4]" : "text-[#2563EB]"
            )}
          >
            <span className="font-mono font-bold">{"//"}</span>
            <span>{eyebrow}</span>
          </div>
        )}
        <h2
          className={cn(
            "font-display text-2xl font-bold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.15]",
            isDark ? "text-white" : "text-[#0F172A]"
          )}
        >
          {title}
          {highlightTitle && (
            <>
              {" "}
              <span className={isDark ? "text-[#06B6D4]" : "text-[#2563EB]"}>
                {highlightTitle}
              </span>
            </>
          )}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 text-base leading-relaxed sm:text-lg",
              isDark ? "text-slate-300" : "text-[#475569]"
            )}
          >
            {description}
          </p>
        )}
      </div>
    </FadeIn>
  );
}
