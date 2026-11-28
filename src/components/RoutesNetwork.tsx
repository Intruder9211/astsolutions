"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { MapPin, Search, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";

type GroupFilter = "All" | "6-9 Seater" | "10-12 Seater" | "13-15 Seater" | "Tempo Traveller" | "Innova / Car" | "Bus / Mini Bus";

const FILTERS: GroupFilter[] = [
  "All",
  "6-9 Seater",
  "10-12 Seater",
  "13-15 Seater",
  "Tempo Traveller",
  "Innova / Car",
  "Bus / Mini Bus",
];

export default function RoutesNetwork() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<GroupFilter>("All");
  const [expanded, setExpanded] = useState(false);

  const matchingSlugs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return new Set(
      ROUTES.filter((r) => {
        const matchesQuery = !q || r.title.toLowerCase().includes(q) || r.city.toLowerCase().includes(q);
        const matchesFilter =
          activeFilter === "All" ||
          r.capacityGroup === activeFilter ||
          r.vehicleType === activeFilter;
        return matchesQuery && matchesFilter;
      }).map((r) => r.slug)
    );
  }, [query, activeFilter]);

  const visibleSlugs = useMemo(() => {
    const arr = Array.from(matchingSlugs);
    if (expanded || query.trim().length > 0 || activeFilter !== "All") {
      return matchingSlugs;
    }
    return new Set(arr.slice(0, 12));
  }, [matchingSlugs, expanded, query, activeFilter]);

  return (
    <Section variant="alt" className="border-t border-[var(--line)]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] mb-3">
              <MapPin size={14} strokeWidth={1.5} />
              Pan India Network
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)]">
              Popular City Cabs &amp; Tempo Traveller Routes
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-soft)] max-w-sm">
            Explore dedicated city and seater options across Delhi, Ghaziabad, Bangalore, Chennai, Chandigarh, Jaipur, and Rishikesh.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[var(--surface)] rounded-[14px] border border-[var(--line)] p-5 md:p-6 shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)]">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-5">
            <div className="relative flex-1 max-w-md">
              <Search
                size={16}
                strokeWidth={1.5}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-soft)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city, seater, or vehicle…"
                aria-label="Search routes"
                className="w-full min-h-[44px] pl-10 pr-4 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm text-[var(--ink)]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <Chip
                  key={f}
                  active={activeFilter === f}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </Chip>
              ))}
            </div>
          </div>

          {/* All links kept in DOM for SEO; hidden via CSS when collapsed/filtered */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ROUTES.map((route) => {
              const showItem = visibleSlugs.has(route.slug);

              return (
                <Link
                  key={route.slug}
                  href={`/services/${route.slug}`}
                  className={
                    showItem
                      ? "flex items-center justify-between gap-2 min-h-[44px] px-4 py-2.5 rounded-[10px] border border-[var(--line)] bg-[var(--bg)] hover:border-[var(--accent-strong)]/40 hover:bg-[var(--accent-tint)]/30 text-sm font-medium text-[var(--ink)] transition-colors group"
                      : "hidden"
                  }
                >
                  <span className="truncate">{route.title}</span>
                  <ChevronRight
                    size={15}
                    strokeWidth={1.5}
                    className="text-[var(--ink-soft)] group-hover:text-[var(--accent-strong)] shrink-0 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              );
            })}
          </div>

          {matchingSlugs.size === 0 && (
            <p className="py-8 text-center text-sm text-[var(--ink-soft)]">
              No routes matched &ldquo;{query}&rdquo;. Try clearing your search.
            </p>
          )}

          {query.trim().length === 0 && activeFilter === "All" && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-[var(--ink)]/20 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors cursor-pointer"
              >
                {expanded ? (
                  <>
                    Show Less <ChevronUp size={16} strokeWidth={1.5} />
                  </>
                ) : (
                  <>
                    Show All {ROUTES.length} Routes <ChevronDown size={16} strokeWidth={1.5} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
