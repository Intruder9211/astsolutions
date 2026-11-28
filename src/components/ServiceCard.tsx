import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ServiceItem } from "@/lib/services";

interface ServiceCardProps {
  service: ServiceItem;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group rounded-[14px] bg-[var(--surface)] border border-[var(--line)] overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)] transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-alt)]">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[var(--surface)]/90 text-[var(--ink)] text-[11px] font-semibold">
          {service.category}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent-strong)] transition-colors">
          {service.title}
        </h3>
        <p className="mt-2 text-sm text-[var(--ink-soft)] line-clamp-2 flex-1">
          {service.shortDesc}
        </p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strong)]">
          <span>Explore Service</span>
          <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
