import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
  showSubtext?: boolean;
}

export function BrandLogo({
  variant = "dark",
  className,
  showSubtext = false,
}: BrandLogoProps) {
  const isLightText = variant === "light";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0B162C] via-[#132240] to-[#2563EB] shadow-sm ring-1 ring-white/15">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M4 16.5L10.5 10L14 13.5L20 7.5"
            stroke="#3B82F6"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 7.5H20V12"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="4" cy="16.5" r="1.75" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-bold tracking-tight",
            isLightText ? "text-white" : "text-[#0B162C]"
          )}
        >
          Soft<span className="text-[#60A5FA]">Nexa</span>
        </span>
        {showSubtext && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em]",
              isLightText ? "text-slate-300" : "text-slate-500"
            )}
          >
            Technologies
          </span>
        )}
      </div>
    </div>
  );
}
