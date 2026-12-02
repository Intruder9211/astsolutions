import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import { getPublishedBlogs } from "@/lib/cms";
import { SITE_CONFIG, whatsappLink } from "@/lib/site-config";

export const dynamic = "force-dynamic";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import BlogCard from "@/components/BlogCard";

export async function generateStaticParams() {
  const blogs = await getPublishedBlogs();
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blogs = await getPublishedBlogs();
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) {
    return { title: "Article Not Found" };
  }
  return {
    title: blog.title,
    description: blog.excerpt,
    alternates: { canonical: `/blogs/${blog.slug}` },
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.excerpt,
      images: [{ url: blog.image }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blogs = await getPublishedBlogs();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const related = blogs.filter((b) => b.slug !== blog.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.excerpt,
    author: { "@type": "Organization", name: blog.author },
    datePublished: blog.date,
    image: `${SITE_CONFIG.url}${blog.image}`,
  };

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Section className="!pt-8 !pb-12">
        <Container className="max-w-[760px]">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-strong)] hover:underline mb-6"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            Back to All Blogs
          </Link>

          <div className="flex items-center gap-3 text-xs text-[var(--ink-soft)] mb-3">
            <span>{blog.date}</span>
            <span>•</span>
            <span>{blog.readTime}</span>
            <span>•</span>
            <span>{blog.author}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-[var(--ink)]">
            {blog.title}
          </h1>

          <div className="relative aspect-[3/2] w-full rounded-[14px] overflow-hidden my-8 shadow-[0_12px_32px_-12px_rgba(23,33,43,.18)] bg-[var(--bg-alt)]">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              unoptimized={blog.image.startsWith("data:")}
              sizes="(max-width: 768px) 100vw, 760px"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 text-base md:text-lg text-[var(--ink)] leading-[1.75]">
            {blog.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Article CTA */}
          <div className="mt-12 p-6 rounded-[14px] bg-[var(--bg-alt)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">Planning a group trip?</h2>
              <p className="text-sm text-[var(--ink-soft)]">
                Get a transparent quote for your dates and group size.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={whatsappLink(`Hello AST Solutions, I read "${blog.title}" and would like to inquire about a Tempo Traveller.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[12px] bg-[var(--accent-strong)] text-white text-xs font-semibold"
              >
                <MessageCircle size={15} strokeWidth={1.5} />
                WhatsApp
              </a>
              <a
                href={SITE_CONFIG.primaryPhoneHref}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold"
              >
                <Phone size={15} strokeWidth={1.5} />
                Call
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related Articles */}
      <Section variant="alt" className="border-t border-[var(--line)]">
        <Container>
          <h2 className="text-2xl font-bold mb-6">More Travel Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((b) => (
              <BlogCard key={b.slug} blog={b} />
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
