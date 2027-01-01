import React from "react";
import Image from "next/image";
import { ExternalLink, Info } from "lucide-react";
import { teamMembers } from "@/data/team";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  StaggerContainer,
  StaggerItem,
  FadeIn,
  InteractiveCard,
} from "@/components/motion/MotionPrimitives";

const rolePhotos = [
  "/images/about-2.jpg",
  "/images/about-1.jpg",
  "/images/about-3.jpg",
  "/images/about-4.jpg",
];

export function TeamSection() {
  return (
    <section className="overflow-x-clip bg-[#05070D] py-20 sm:py-24 border-t border-blue-500/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Team"
          watermark="TEAM"
          title="The People Behind"
          highlightTitle="SoftNexa."
          description="A multidisciplinary team uniting business consulting, software engineering, AI automation, and digital design."
        />

        <FadeIn delay={0.08} className="mx-auto mt-6 max-w-2xl">
          <div className="flex items-start gap-2.5 rounded-xl border border-blue-500/20 bg-[#080B14]/80 px-4 py-3 text-xs text-slate-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
            <span>
              Team member profiles below are editable role placeholders pending official individual names and biographies.
            </span>
          </div>
        </FadeIn>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, idx) => (
            <StaggerItem key={member.id}>
              <InteractiveCard>
                <article className="glass-card-dark group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-200">
                  <div className="relative h-48 w-full overflow-hidden bg-[#080B14]">
                    <Image
                      src={rolePhotos[idx % rolePhotos.length]}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105 opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="rounded-full bg-[#3B82F6]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                        Role Profile
                      </span>
                      {member.linkedinUrl && (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#000000]/85 text-[#60A5FA] ring-1 ring-blue-400/30 hover:bg-[#3B82F6] hover:text-white transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#60A5FA]">
                      {member.designation}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {member.bio}
                    </p>
                  </div>
                </article>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
