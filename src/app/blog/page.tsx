import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { PageBanner } from "@/components/ui/PageBanner";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import {
  StaggerContainer,
  StaggerItem,
  InteractiveCard,
} from "@/components/motion/MotionPrimitives";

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

      <section className="bg-[#000000] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <InteractiveCard>
                  <article className="glass-card-dark group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="rounded-full bg-blue-500/15 px-3 py-1 font-semibold text-[#60A5FA] ring-1 ring-blue-400/25">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Clock className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-xl font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        <BookOpen className="h-3.5 w-3.5 text-[#60A5FA]" />
                        {post.publishedLabel}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#60A5FA] hover:text-blue-300"
                      >
                        Read Article
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
