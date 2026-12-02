"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { useInquiry } from "@/components/InquiryDrawer";

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

const FLEET_LINKS = [
  { label: "Cars & Sedans", href: "/cars" },
  { label: "Tempo Travellers", href: "/tempo" },
  { label: "Force Urbania", href: "/urbania" },
  { label: "All Services", href: "/services" },
];

const SERVICE_LINKS = [
  { label: "Local & Outstation Cab", href: "/services/local-outstation-cab-service" },
  { label: "Tempo Traveller & Urbania", href: "/services/tempo-traveller-urbania" },
  { label: "Airport & Railway Transfers", href: "/services/airport-railway-transfers" },
  { label: "Corporate Travel", href: "/services/corporate-travel" },
  { label: "Wedding & Event Cars", href: "/services/wedding-event-cars" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Request a Quote", href: "/contact" },
];

export default function Footer() {
  const pathname = usePathname();
  const { openInquiry } = useInquiry();
  const [live, setLive] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    fetch("/api/settings/public")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.settings) setLive(d.settings);
      })
      .catch(() => {});
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  const primaryPhone = live?.primary_phone || SITE_CONFIG.primaryPhone;
  const secondaryPhone = live?.secondary_phone || SITE_CONFIG.secondaryPhone;
  const headEmail = live?.email || SITE_CONFIG.offices.head.email;
  const headAddress = live?.head_address || SITE_CONFIG.offices.head.address;
  const branchAddress = live?.branch_address || SITE_CONFIG.offices.branch.address;

  return (
    <footer className="relative bg-[var(--navy)] text-white mt-20 pt-1 pb-20 lg:pb-8">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Floating Card (half above, half inside) */}
        <div className="relative z-20 -mt-20 rounded-[20px] bg-[radial-gradient(ellipse_at_center,_#FFFFFF_0%,_#FAF9F6_55%,_#FFE9DD_100%)] text-[var(--ink)] p-6 md:p-10 shadow-2xl border border-[var(--line)]">
          {/* Card Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--line)]">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/ast_logo.png"
                alt="AST Solutions"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
              <div>
                <span className="font-bold text-lg tracking-tight block leading-none">
                  AST Solutions
                </span>
                <span className="text-xs text-[var(--ink-soft)]">
                  Your Journey, Our Responsibility!
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-xs font-medium text-[var(--ink-soft)]">
                Find The Perfect Ride
              </span>
              <button
                type="button"
                onClick={() => openInquiry()}
                className="min-h-[44px] px-6 py-2.5 rounded-full bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Book Your Trip
              </button>
            </div>
          </div>

          {/* 4-Column Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)] mb-4">
                Company
              </h3>
              <nav className="flex flex-col gap-2.5" aria-label="Company Links">
                {COMPANY_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent-strong)] hover:translate-x-1 transition-all duration-200 w-fit">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)] mb-4">
                Our Fleet
              </h3>
              <nav className="flex flex-col gap-2.5" aria-label="Fleet Links">
                {FLEET_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent-strong)] hover:translate-x-1 transition-all duration-200 w-fit">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)] mb-4">
                Popular Services
              </h3>
              <nav className="flex flex-col gap-2.5" aria-label="Service Links">
                {SERVICE_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent-strong)] hover:translate-x-1 transition-all duration-200 w-fit">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)] mb-4">
                Legal &amp; Support
              </h3>
              <nav className="flex flex-col gap-2.5" aria-label="Legal Links">
                {LEGAL_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent-strong)] hover:translate-x-1 transition-all duration-200 w-fit">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Dark Navy Contact Strip */}
        <div className="py-8 border-b border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/80 text-center">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-[var(--accent)] shrink-0" />
            <span>{headAddress}</span>
          </span>
          <a href={`tel:${primaryPhone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white">
            <Phone size={14} className="text-[var(--accent)] shrink-0" />
            <span>{primaryPhone}</span>
          </a>
          <a href={`tel:${secondaryPhone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white">
            <Phone size={14} className="text-[var(--accent)] shrink-0" />
            <span>{secondaryPhone}</span>
          </a>
          <a href={`mailto:${headEmail}`} className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white">
            <Mail size={14} className="text-[var(--accent)] shrink-0" />
            <span>{headEmail}</span>
          </a>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-[var(--accent)] shrink-0" />
            <span>{branchAddress}</span>
          </span>
        </div>

        {/* Social Icons */}
        <div className="pt-6 flex items-center justify-center gap-3">
          {SITE_CONFIG.socials
            .filter((s) => Boolean(s.href))
            .map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                title={s.name}
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-[var(--accent-strong)] hover:border-[var(--accent-strong)] hover:-translate-y-1 hover:scale-105 text-white flex items-center justify-center transition-all duration-200"
              >
                {s.name === "Facebook" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                )}
                {s.name === "Instagram" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                )}
                {s.name === "X" && (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
                )}
                {s.name === "LinkedIn" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                )}
                {s.name === "YouTube" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                )}
              </a>
            ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>{SITE_CONFIG.copyright}</p>
          <p className="text-center">
            Built with ❤️ by{" "}
            <a
              href="https://clownbros.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[var(--accent)] underline-offset-4 hover:underline"
            >
              clownbros
            </a>
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
