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
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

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
            "absolute -top-4 sm:-top-6 z-0 max-w-full overflow-hidden whitespace-nowrap text-white/[0.03]"
          )}
        >
          {watermark}
        </span>
      )}

      <div className="relative z-10">
        {eyebrow && (
          <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#60A5FA] sm:text-sm">
            <span className="font-mono font-bold">{"//"}</span>
            <span>{eyebrow}</span>
          </div>
        )}
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
          {title}
          {highlightTitle && (
            <>
              {" "}
              <span className="text-[#60A5FA]">{highlightTitle}</span>
            </>
          )}
        </h2>
        {description && (
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base lg:text-lg">
            {description}
          </p>
        )}
      </div>
    </FadeIn>
  );
}
