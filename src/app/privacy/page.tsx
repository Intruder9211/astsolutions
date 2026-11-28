import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AST Solutions collects, uses, and safeguards your travel inquiry information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-20">
        <Container className="max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Privacy Policy</span>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">Privacy Policy</h1>

          <div className="space-y-8 text-[var(--ink-soft)] leading-relaxed bg-[var(--surface)] border border-[var(--line)] rounded-[14px] p-8 md:p-12 shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)]">
            <p>
              At AST Solutions, we are committed to protecting the privacy and security of our clients. This Privacy Policy outlines how we collect, use, and safeguard your personal information when you submit a travel inquiry or use our transport services.
            </p>

            <div>
              <h2 className="text-2xl font-bold text-[var(--ink)] mb-3">Information We Collect</h2>
              <p>
                We may collect personal information such as your name, contact details, and travel itineraries when you submit an inquiry or communicate with our support team.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[var(--ink)] mb-3">How We Use Your Information</h2>
              <p>
                The information we collect is strictly used to respond to your travel inquiries, share fare quotes, coordinate vehicle dispatch, and provide customer support. We do not sell your personal data to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[var(--ink)] mb-3">Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your data against unauthorized access, alteration, or disclosure. Your trust is our highest priority.
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
