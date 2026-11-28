import React from "react";
import { BLOGS } from "@/lib/blogs";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import BlogCard from "@/components/BlogCard";

export default function TravelInsightsSection() {
  return (
    <Section variant="default">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              Travel Insights
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--ink)]">
              Guides &amp;{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Stories
              </span>
            </h2>
          </div>
          <Button href="/blogs" variant="secondary" showArrow>
            View All Blogs
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOGS.map((blog, idx) => (
            <BlogCard key={blog.slug} blog={blog} featured={idx === 0} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
