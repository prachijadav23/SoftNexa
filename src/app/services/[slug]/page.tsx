import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import { PageBanner } from "@/components/ui/PageBanner";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <PageBanner
        eyebrow="Service Detail"
        title={service.title}
        description={service.description}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="bg-[#000000] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-12">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  What We Deliver
                </h2>
                <p className="mt-2 text-sm text-slate-400">{service.tagline}</p>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.offerings.map((offering) => (
                    <div
                      key={offering}
                      className="glass-card-dark flex items-center gap-3 rounded-xl px-4 py-3.5"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#60A5FA]" />
                      <span className="text-sm font-semibold text-white">{offering}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Business Benefits
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="glass-card-dark flex items-start gap-3 rounded-xl p-4"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#60A5FA]" />
                      <span className="text-sm leading-relaxed text-slate-300 sm:text-base">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Implementation Workflow
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.workflow.map((item, idx) => (
                    <div
                      key={item.step}
                      className="glass-card-dark rounded-2xl p-5"
                    >
                      <span className="font-mono text-xs font-bold text-[#60A5FA]">
                        STEP 0{idx + 1}
                      </span>
                      <h3 className="mt-2 font-display text-base font-bold text-white">
                        {item.step}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-400">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="glass-card-dark rounded-2xl p-6 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#60A5FA] ring-1 ring-blue-400/25">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">Ideal For</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {service.idealFor}
                </p>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <Link
                    href="/contact"
                    className="btn-blue-glow flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white"
                  >
                    Discuss {service.shortTitle}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="glass-card-dark rounded-2xl p-6">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-400">
                  Other Services
                </h3>
                <ul className="mt-4 space-y-2">
                  {services
                    .filter((s) => s.slug !== service.slug)
                    .map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/services/${other.slug}`}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/[0.06] hover:text-[#60A5FA] transition-colors"
                        >
                          <span>{other.title}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
