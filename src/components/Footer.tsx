"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, ShieldCheck, Car, Clock, CreditCard, Map } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Cars", href: "/cars" },
  { label: "Tempo Traveller", href: "/tempo" },
  { label: "Force Urbania", href: "/urbania" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Local & Outstation Cab", href: "/services/local-outstation-cab-service" },
  { label: "Tempo Traveller & Urbania", href: "/services/tempo-traveller-urbania" },
  { label: "Airport & Railway Transfers", href: "/services/airport-railway-transfers" },
  { label: "Corporate Travel", href: "/services/corporate-travel" },
  { label: "Wedding & Event Cars", href: "/services/wedding-event-cars" },
];

const STRENGTHS = [
  { icon: Car, text: "Large fleet of clean and well-maintained vehicles" },
  { icon: Map, text: "Trained and verified drivers with local route knowledge" },
  { icon: Clock, text: "24/7 customer support and advance booking options" },
  { icon: CreditCard, text: "Competitive and transparent pricing" },
  { icon: ShieldCheck, text: "Focus on safety, comfort, and timely service" },
];

const OVERVIEW = [
  { label: "Company", value: "AST Solutions" },
  { label: "Founder", value: "Mr. Shrawan Kumar" },
  { label: "Location", value: "Vasant Kunj, New Delhi" },
  { label: "Fleet", value: "500+ Vehicles" },
  { label: "Services", value: "Local, Outstation, Airport, Corporate" },
  { label: "Coverage", value: "Delhi NCR & Pan India" },
];

export default function Footer() {
  const pathname = usePathname();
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
  const activeSocials = SITE_CONFIG.socials.filter((s) => Boolean(s.href));
  const primaryPhone = live?.primary_phone || SITE_CONFIG.primaryPhone;
  const secondaryPhone = live?.secondary_phone || SITE_CONFIG.secondaryPhone;
  const headEmail = live?.email || SITE_CONFIG.offices.head.email;
  const headAddress = live?.head_address || SITE_CONFIG.offices.head.address;
  const branchAddress = live?.branch_address || SITE_CONFIG.offices.branch.address;

  return (
    <footer className="relative bg-[var(--bg-alt)] text-[var(--ink)] border-t border-[var(--line)] pt-20 pb-24 lg:pb-12 overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-[var(--line)]">
          {/* Brand + Key Strengths */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/ast_logo.png"
                alt="AST Solutions"
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
              />
              <span className="font-bold text-lg tracking-tight">AST Solutions</span>
            </Link>

            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
              Our Key Strengths
            </h3>
            <ul className="space-y-3">
              {STRENGTHS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--ink-soft)]">
                    <Icon size={16} strokeWidth={1.5} className="text-[var(--accent-strong)] shrink-0 mt-0.5" />
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>

            {activeSocials.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {activeSocials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full border border-[var(--line)] text-xs font-medium hover:bg-[var(--ink)] hover:text-white transition-colors"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Company Overview */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
              Company Overview
            </h3>
            <ul className="space-y-2.5 text-sm">
              {OVERVIEW.map((item) => (
                <li key={item.label} className="text-[var(--ink-soft)]">
                  <span className="font-semibold text-[var(--ink)]">{item.label}:</span>{" "}
                  {item.value}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer Quick Links">
              {QUICK_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent-strong)] transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] pt-4">
              Services
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer Services">
              {SERVICE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[var(--ink-soft)] hover:text-[var(--accent-strong)] transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Offices */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                Branch Office
              </h3>
              <div className="space-y-1.5 text-sm text-[var(--ink-soft)]">
                <a href={`tel:${secondaryPhone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-[var(--ink)]">
                  <Phone size={14} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
                  <span>{secondaryPhone}</span>
                </a>
                {/* Rendered as plain text because "info.astcabdelhi.com" is malformed (no @) */}
                <div className="flex items-center gap-2">
                  <Mail size={14} strokeWidth={1.5} className="text-[var(--ink-soft)]" />
                  <span>{SITE_CONFIG.offices.branch.email}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={14} strokeWidth={1.5} className="text-[var(--accent-strong)] shrink-0 mt-1" />
                  <span>{branchAddress}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                Head Office
              </h3>
              <div className="space-y-1.5 text-sm text-[var(--ink-soft)]">
                <a href={`tel:${primaryPhone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-[var(--ink)]">
                  <Phone size={14} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
                  <span>{primaryPhone}</span>
                </a>
                <a
                  href={`mailto:${headEmail}`}
                  className="flex items-center gap-2 hover:text-[var(--ink)]"
                >
                  <Mail size={14} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
                  <span>{headEmail}</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin size={14} strokeWidth={1.5} className="text-[var(--accent-strong)] shrink-0 mt-1" />
                  <span>{headAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--ink-soft)]">
          <p>{SITE_CONFIG.copyright}</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[var(--ink)]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--ink)]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Large faint wordmark decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-bold text-[18vw] leading-none tracking-tighter text-[var(--ink)]/[0.03] -mb-10"
      >
        AST
      </div>
    </footer>
  );
}
