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

      <article className="bg-[#000000] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-4 border-b border-white/10 pb-4 text-xs font-medium text-slate-400">
            <span className="rounded-full bg-blue-500/15 px-3 py-1 font-semibold text-[#60A5FA] ring-1 ring-blue-400/25">
              {post.publishedLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#60A5FA]" />
              {post.readTime}
            </span>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-slate-300 sm:text-lg">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-blue-300"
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
