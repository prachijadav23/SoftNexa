import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import {
  FadeIn,
  MagneticWrapper,
  ScrollWordReveal,
  MouseParallax3D,
  FloatingGlowVisual,
} from "@/components/motion/MotionPrimitives";

export function AboutSection() {
  const combinedText = company.aboutParagraphs.join(" ");

  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 -translate-y-1/2 rounded-full bg-[#2563EB]/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Bold Pure White Heading + 3D Isometric Mini Stage + Pill CTA */}
          <div className="lg:col-span-5">
            <FadeIn>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                About Us
              </h2>

              <div className="mt-6 max-w-xs">
                <MouseParallax3D intensity={12}>
                  <FloatingGlowVisual>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                      <Image
                        src="/images/isometric-network.jpg"
                        alt="3D isometric enterprise architecture"
                        fill
                        sizes="(max-width: 1024px) 100vw, 320px"
                        className="object-contain mix-blend-lighten"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#000000_96%)]"
                      />
                    </div>
                  </FloatingGlowVisual>
                </MouseParallax3D>
              </div>

              <div className="mt-6">
                <MagneticWrapper className="w-full sm:w-auto">
                  <Link
                    href="/about"
                    className="btn-cyan-glow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
                  >
                    Discover SoftNexa
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticWrapper>
              </div>
            </FadeIn>
          </div>

          {/* Right: Scroll-Driven Word-by-Word Opacity Reveal */}
          <div className="lg:col-span-7">
            <ScrollWordReveal
              text={combinedText}
              className="font-display text-lg leading-relaxed font-medium sm:text-2xl sm:leading-relaxed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
