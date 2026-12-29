import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info, Layers } from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import { PageBanner } from "@/components/ui/PageBanner";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <PageBanner
        eyebrow={`${project.category} • ${project.status}`}
        title={project.title}
        description={project.shortDescription}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {project.isPlaceholder && (
            <div className="mb-10 flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-slate-700">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
              <div>
                <strong className="text-[#0F172A]">Editable Solution Blueprint ({project.status}):</strong>{" "}
                This case study represents a SoftNexa reference architecture. No client names or unverified metrics are fabricated here; final screenshots and approved client outcomes will be added upon project sign-off.
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Main Case Study Content */}
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Business Challenge
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {project.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Proposed Solution
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Key Features &amp; Capabilities
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white p-4 text-sm text-[#0F172A]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual Preview Image */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B162C] shadow-sm">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-white/10 bg-[#0B162C] px-6 py-4 text-xs text-slate-300">
                  Reference solution preview — request a live walkthrough with our engineering team for interactive demonstrations.
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Target Operational Outcomes
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.expectedOutcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#475569]">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#06B6D4]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Layers className="h-4 w-4 text-[#2563EB]" />
                  Project Metadata
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <dt className="text-slate-500">Industry</dt>
                    <dd className="font-semibold text-[#0F172A]">{project.industry}</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <dt className="text-slate-500">Category</dt>
                    <dd className="font-semibold text-[#0F172A]">{project.category}</dd>
                  </div>
                  <div className="flex justify-between pb-1">
                    <dt className="text-slate-500">Status</dt>
                    <dd className="font-semibold text-[#2563EB]">{project.status}</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-5 border-t border-slate-200">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                  >
                    Request a Similar Solution
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#2563EB]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Projects
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
