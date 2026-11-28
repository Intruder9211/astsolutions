"use client";

import React from "react";
import Image from "next/image";
import { Phone, MessageCircle, Users, Briefcase } from "lucide-react";
import { Vehicle } from "@/lib/vehicles";
import { SITE_CONFIG } from "@/lib/site-config";
import { useInquiry } from "@/components/InquiryDrawer";

interface VehicleCardProps {
  vehicle: Vehicle;
  className?: string;
}

export default function VehicleCard({ vehicle, className = "" }: VehicleCardProps) {
  const { openInquiry } = useInquiry();

  return (
    <article
      className={`group rounded-[14px] bg-[var(--surface)] border border-[var(--line)] overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)] transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-alt)]">
        <Image
          src={vehicle.image}
          alt={vehicle.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[var(--navy)]/85 backdrop-blur-sm text-white text-[11px] font-semibold tracking-wider uppercase">
          {vehicle.category}
        </span>
        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[var(--surface)]/95 text-[var(--ink)] text-xs font-bold shadow-sm">
          {vehicle.price}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-[var(--ink)]">{vehicle.title}</h3>
        <p className="mt-1.5 text-sm text-[var(--ink-soft)] line-clamp-2 flex-1">
          {vehicle.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[var(--ink-soft)] border-t border-[var(--line)] pt-3">
          <span className="inline-flex items-center gap-1">
            <Users size={14} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
            {vehicle.passengers}
          </span>
          <span className="inline-flex items-center gap-1">
            <Briefcase size={14} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
            {vehicle.bags}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {vehicle.features.map((f) => (
            <span
              key={f}
              className="px-2.5 py-0.5 rounded-full bg-[var(--bg-alt)] text-[11px] font-medium text-[var(--ink)]"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <a
            href={vehicle.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] rounded-[10px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageCircle size={15} strokeWidth={1.5} />
            Book on WhatsApp
          </a>
          <div className="grid grid-cols-2 gap-1.5">
            <a
              href={SITE_CONFIG.primaryPhoneHref}
              aria-label={`Call about ${vehicle.title}`}
              className="min-h-[44px] rounded-[10px] border border-[var(--line)] hover:bg-[var(--bg-alt)] text-[var(--ink)] text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <Phone size={14} strokeWidth={1.5} />
              Call
            </a>
            <button
              type="button"
              onClick={() => openInquiry({ vehiclePreference: vehicle.title })}
              className="min-h-[44px] rounded-[10px] border border-[var(--ink)]/20 hover:bg-[var(--ink)] hover:text-white text-[var(--ink)] text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer"
            >
              Quote
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
