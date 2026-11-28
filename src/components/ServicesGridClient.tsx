"use client";

import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { ALL_SERVICES } from "@/lib/services";
import ServiceCard from "@/components/ServiceCard";

const PAGE_SIZE = 9;

export default function ServicesGridClient() {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_SERVICES;
    return ALL_SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q)
    );
  }, [query]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div>
      <div className="mb-8 max-w-md relative">
        <Search
          size={16}
          strokeWidth={1.5}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-soft)]"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Search services or routes…"
          aria-label="Search services"
          className="w-full min-h-[44px] pl-10 pr-4 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-[var(--ink-soft)]">
          No services matched &ldquo;{query}&rdquo;.
        </p>
      )}

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="min-h-[44px] px-7 py-3 rounded-[14px] border border-[var(--ink)]/25 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors cursor-pointer"
          >
            Load More Services ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
