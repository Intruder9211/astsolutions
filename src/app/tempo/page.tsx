import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedVehicles } from "@/lib/cms";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-dynamic";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import VehicleCard from "@/components/VehicleCard";
import RoutesNetwork from "@/components/RoutesNetwork";

export const metadata: Metadata = {
  title: "Luxury Maharaja & Standard Tempo Travellers",
  description:
    "Book 9, 12, 16, 20 & 26 Seater Tempo Travellers with pushback Maharaja recliners, dual AC, and verified chauffeurs across North India.",
  alternates: { canonical: "/tempo" },
};

const AMENITIES = [
  "Pushback Recliners",
  "Dual High-Cool AC",
  "LED TV & Sound",
  "USB Mobile Ports",
  "Roof Carrier Space",
  "First Aid & Ice Box",
];

export default async function TempoPage() {
  const tempos = await getPublishedVehicles("tempo");
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-12">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Tempo</span>
          </nav>

          <div className="max-w-4xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              North India&apos;s Leading Fleet
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Luxury Maharaja &amp;{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Standard Tempo Travellers
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
              Planning a weekend trip to Manali, Shimla, Jaipur, Agra, or Char Dham Yatra with family or friends? AST Cab Service provides the cleanest, most comfortable, and reliable 9 to 26 Seater Tempo Travellers with plush 1x1 or 2x1 pushback Maharaja recliners.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {AMENITIES.map((a) => (
                <Chip key={a}>✓ {a}</Chip>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="default" className="!pt-4">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tempos.map((tempo) => (
              <VehicleCard key={tempo.id} vehicle={tempo} />
            ))}
          </div>
        </Container>
      </Section>

      <RoutesNetwork />
    </main>
  );
}
