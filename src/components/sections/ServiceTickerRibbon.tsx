import React from "react";
import { Sparkles } from "lucide-react";

const ribbonItems = [
  "Custom ERP Development",
  "CRM Platforms",
  "Website Development",
  "AI & Business Automation",
  "Digital Marketing",
  "Business Consulting",
];

export function ServiceTickerRibbon() {
  return (
    <div
      aria-label="Core SoftNexa Services"
      className="relative overflow-hidden bg-[#2563EB] py-3 sm:py-3.5 text-white shadow-sm"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 sm:gap-x-6 sm:gap-y-2 sm:justify-between sm:px-6 lg:px-8">
        {ribbonItems.map((item, idx) => (
          <React.Fragment key={item}>
            <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
              {item}
            </span>
            {idx < ribbonItems.length - 1 && (
              <Sparkles
                aria-hidden="true"
                className="hidden h-3.5 w-3.5 shrink-0 text-cyan-200 sm:inline-block"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
