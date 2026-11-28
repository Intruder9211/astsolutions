import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions for AST Solutions ground transportation inquiries and services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-20">
        <Container className="max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Terms of Service</span>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">Terms of Service</h1>

          <div className="space-y-8 text-[var(--ink-soft)] leading-relaxed bg-[var(--surface)] border border-[var(--line)] rounded-[14px] p-8 md:p-12 shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)]">
            <p>
              Welcome to AST Solutions. By accessing our website or utilizing our transport services, you agree to comply with and be bound by the following terms and conditions of use.
            </p>

            <div>
              <h2 className="text-2xl font-bold text-[var(--ink)] mb-3">Service Agreement</h2>
              <p>
                AST Solutions provides premium ground transportation services. All inquiries are subject to vehicle availability and driver scheduling, confirmed directly by our dispatch team. We reserve the right to upgrade your assigned vehicle to a higher category at no additional cost.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[var(--ink)] mb-3">Cancellations &amp; Changes</h2>
              <p>
                Please notify our 24x7 dispatch team at least 24 hours prior to your scheduled pickup time for any itinerary changes or cancellations.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[var(--ink)] mb-3">Passenger Conduct</h2>
              <p>
                For the safety and comfort of all, smoking and the consumption of alcohol are strictly prohibited in all our vehicles. Passengers are responsible for any damages caused to the vehicle interior during the journey.
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
