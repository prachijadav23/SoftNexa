import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { PageBanner } from "@/components/ui/PageBanner";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <PageBanner
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: "Blog & Insights", href: "/blog" },
          { label: post.title },
        ]}
      />

      <article className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-4 border-b border-slate-200 pb-4 text-xs font-medium text-slate-500">
            <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-[#2563EB]">
              {post.publishedLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-[#475569] sm:text-lg">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-12 border-t border-slate-200 pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Insights
            </Link>
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
