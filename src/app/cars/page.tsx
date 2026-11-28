import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedVehicles } from "@/lib/cms";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-dynamic";
import { Section } from "@/components/ui/Section";
import VehicleCard from "@/components/VehicleCard";
import RoutesNetwork from "@/components/RoutesNetwork";

export const metadata: Metadata = {
  title: "Our Premium Car Fleet",
  description:
    "Explore Swift Dzire, Ertiga, Innova Crysta, Innova Classic, Etios, and Tavera on rent with verified chauffeurs and transparent per-KM pricing.",
  alternates: { canonical: "/cars" },
};

export default async function CarsPage() {
  const cars = await getPublishedVehicles("car");
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-12">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Cars</span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              Sedans, MUVs &amp; SUVs
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Our Premium{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Car Fleet
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-[var(--ink-soft)]">
              All vehicles are commercially licensed, GPS tracked, fully air-conditioned, and maintained to the highest hygiene standards.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="default" className="!pt-4">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <VehicleCard key={car.id} vehicle={car} />
            ))}
          </div>
        </Container>
      </Section>

      <RoutesNetwork />
    </main>
  );
}
