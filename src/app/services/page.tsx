import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import ServicesGridClient from "@/components/ServicesGridClient";
import RoutesNetwork from "@/components/RoutesNetwork";

export const metadata: Metadata = {
  title: "Our Travel & Fleet Services",
  description:
    "Explore local & outstation cabs, Tempo Travellers, Force Urbania, airport transfers, corporate travel, and wedding fleets across Pan-India.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-12">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Services</span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              Pan-India Mobility
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Our Travel{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Services
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-[var(--ink-soft)]">
              From daily city commutes and airport pickups to multi-day outstation tours and corporate fleets, explore all services offered by AST Solutions.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="default" className="!pt-4">
        <Container>
          <ServicesGridClient />
        </Container>
      </Section>

      <RoutesNetwork />
    </main>
  );
}
