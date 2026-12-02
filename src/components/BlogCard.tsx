import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BlogPost } from "@/lib/blogs";

interface BlogCardProps {
  blog: BlogPost;
  featured?: boolean;
}

export default function BlogCard({ blog, featured = false }: BlogCardProps) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className={`group rounded-[14px] bg-[var(--surface)] border border-[var(--line)] overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)] transition-all duration-300 hover:-translate-y-1 ${
        featured ? "md:col-span-2 lg:col-span-1" : ""
      }`}
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--bg-alt)]">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          unoptimized={blog.image.startsWith("data:")}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-3 text-xs text-[var(--ink-soft)]">
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>
        <h3 className="mt-2 text-xl font-bold text-[var(--ink)] group-hover:text-[var(--accent-strong)] transition-colors leading-snug">
          {blog.title}
        </h3>
        <p className="mt-2.5 text-sm text-[var(--ink-soft)] line-clamp-3 flex-1">
          {blog.excerpt}
        </p>
        <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strong)]">
          <span>Read Article</span>
          <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
