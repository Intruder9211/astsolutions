"use client";

import React from "react";
import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG, whatsappLink } from "@/lib/site-config";
import { useInquiry } from "@/components/InquiryDrawer";
import { Container } from "@/components/ui/Container";

export default function FinalCtaSection() {
  const { openInquiry } = useInquiry();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[var(--navy)] text-white">
      <Image
        src="/images/gallery/32.webp"
        alt="AST Solutions highway travel"
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-[var(--navy)]/75" />

      <Container className="relative z-10 text-center max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)] block mb-4">
          Ready to Travel?
        </span>
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Plan Your Next Journey With{" "}
          <span className="font-editorial-italic font-normal text-[var(--accent)]">
            AST Solutions
          </span>
        </h2>
        <p className="mt-4 text-base md:text-lg text-white/80">
          24x7 dispatch across Delhi NCR &amp; Pan-India. Request a transparent quote or speak directly with our team.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[14px] bg-white text-[var(--navy)] font-semibold text-sm hover:bg-white/90 transition-colors"
          >
            <Phone size={16} strokeWidth={1.5} />
            Call Now
          </a>
          <a
            href={whatsappLink("Hello AST Solutions, I would like to request a travel quote.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[14px] border border-white/30 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
          >
            <MessageCircle size={16} strokeWidth={1.5} />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => openInquiry()}
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-[14px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Get a Quote
          </button>
        </div>
      </Container>
    </section>
  );
}
