import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { PageBanner } from "@/components/ui/PageBanner";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { InteractiveCard } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Practical guides on custom ERP software, CRM pipelines, AI & n8n business automation, and digital transformation from SoftNexa Technologies.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageBanner
        eyebrow="Insights & Resources"
        title="Technology & Business Perspectives."
        description="Practical guides on ERP architecture, CRM adoption, AI workflow automation, and building systems that support sustainable growth."
        breadcrumbs={[{ label: "Blog & Insights" }]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <InteractiveCard key={post.slug}>
                <article
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors duration-200 hover:bg-white hover:border-[#2563EB]/40 hover:shadow-lg"
                >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-[#2563EB]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <BookOpen className="h-3.5 w-3.5" />
                    {post.publishedLabel}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    Read Article
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
