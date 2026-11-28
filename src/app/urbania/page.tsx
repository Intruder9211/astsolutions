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
  title: "Next-Gen Force Urbania Luxury Vans",
  description:
    "Travel in jet-class luxury with 10, 13 & 17 Seater Force Urbania vans from AST Solutions. Individual AC controls, panoramic glass, and VIP comfort.",
  alternates: { canonical: "/urbania" },
};

const AMENITIES = [
  "Flight-Class Cabin",
  "Silent & Smooth Ride",
  "Individual AC Controls",
  "Super Luggage Capacity",
];

export default async function UrbaniaPage() {
  const urbanias = await getPublishedVehicles("urbania");
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-12">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Urbania</span>
          </nav>

          <div className="max-w-4xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              The Pinnacle of Group Travel
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Next-Gen{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Force Urbania
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
              Travel in Jet-Class Luxury Across India. Experience unrivaled sophistication with Force Urbania Luxury Vans from AST Cab Service. Designed with European styling and a Mercedes-derived powertrain, Urbania offers private aircraft-like cabin comfort, whisper-quiet NVH levels, and plush ergonomic bucket seats.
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
            {urbanias.map((urbania) => (
              <VehicleCard key={urbania.id} vehicle={urbania} />
            ))}
          </div>
        </Container>
      </Section>

      <RoutesNetwork />
    </main>
  );
}
