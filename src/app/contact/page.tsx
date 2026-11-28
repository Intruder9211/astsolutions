import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import ContactFormClient from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach AST Solutions 24x7 for Tempo Traveller, Force Urbania, and cab inquiries in Delhi NCR & Pan-India.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-12">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Contact</span>
          </nav>

          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              24x7 Dispatch &amp; Support
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Get in{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Touch
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-[var(--ink-soft)]">
              Call us directly, message us on WhatsApp, or submit an inquiry below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Offices */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 space-y-3">
                <h2 className="text-lg font-bold">{SITE_CONFIG.offices.head.title}</h2>
                <div className="space-y-2 text-sm text-[var(--ink-soft)]">
                  {SITE_CONFIG.offices.head.phones.map((p) => (
                    <a key={p.href} href={p.href} className="flex items-center gap-2 hover:text-[var(--ink)]">
                      <Phone size={15} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
                      {p.label}
                    </a>
                  ))}
                  <a
                    href={`mailto:${SITE_CONFIG.offices.head.email}`}
                    className="flex items-center gap-2 hover:text-[var(--ink)]"
                  >
                    <Mail size={15} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
                    {SITE_CONFIG.offices.head.email}
                  </a>
                  <p className="flex items-start gap-2">
                    <MapPin size={15} strokeWidth={1.5} className="text-[var(--accent-strong)] shrink-0 mt-1" />
                    <span>{SITE_CONFIG.offices.head.address}</span>
                  </p>
                  <a
                    href={SITE_CONFIG.offices.head.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strong)] hover:underline pt-1"
                  >
                    Open in Google Maps <ExternalLink size={13} strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 space-y-3">
                <h2 className="text-lg font-bold">{SITE_CONFIG.offices.branch.title}</h2>
                <div className="space-y-2 text-sm text-[var(--ink-soft)]">
                  {SITE_CONFIG.offices.branch.phones.map((p) => (
                    <a key={p.href} href={p.href} className="flex items-center gap-2 hover:text-[var(--ink)]">
                      <Phone size={15} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
                      {p.label}
                    </a>
                  ))}
                  <p className="flex items-center gap-2">
                    <Mail size={15} strokeWidth={1.5} className="text-[var(--ink-soft)]" />
                    <span>{SITE_CONFIG.offices.branch.email}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin size={15} strokeWidth={1.5} className="text-[var(--accent-strong)] shrink-0 mt-1" />
                    <span>{SITE_CONFIG.offices.branch.address}</span>
                  </p>
                  <a
                    href={SITE_CONFIG.offices.branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strong)] hover:underline pt-1"
                  >
                    Open in Google Maps <ExternalLink size={13} strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
