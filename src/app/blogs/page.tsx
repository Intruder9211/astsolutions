import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedBlogs } from "@/lib/cms";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-dynamic";
import { Section } from "@/components/ui/Section";
import BlogCard from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Travel Insights & Blogs",
  description:
    "Read expert travel guides, group trip tips, and Tempo Traveller sizing advice from AST Solutions.",
  alternates: { canonical: "/blogs" },
};

export default async function BlogsPage() {
  const blogs = await getPublishedBlogs();
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-10">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Blogs</span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              Travel Insights
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Guides &amp;{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Stories
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-[var(--ink-soft)]">
              Practical tips for planning group road trips, weekend getaways from Delhi, and choosing the right vehicle size.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="default" className="!pt-4">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <BlogCard key={blog.slug} blog={blog} />
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
