import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Clock, UserCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import { Counter } from "@/components/ui/Counter";
import { SITE_CONFIG } from "@/lib/site-config";
import FinalCtaSection from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded by Mr. Shrawan Kumar, AST Solutions brings 26+ years of excellence in tempo traveller, Force Urbania, and cab services across Delhi NCR & Pan-India.",
  alternates: { canonical: "/about" },
};

const FLEET_TILES = [
  { title: "Premium Cars", desc: "Swift Dzire, Etios & comfortable sedans for city and outstation rides.", image: "/images/gallery/1.webp", href: "/cars" },
  { title: "Innova Series", desc: "Innova Crysta & Classic MUVs for executive and family travel.", image: "/images/gallery/9.webp", href: "/cars" },
  { title: "Tempo Travellers", desc: "9 to 26 seater Maharaja & AC Tempo Travellers for group tours.", image: "/images/2.png", href: "/tempo" },
  { title: "Urbania & Coaches", desc: "Next-gen Force Urbania luxury vans for VIP & corporate groups.", image: "/images/1_1.png", href: "/urbania" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      {/* Editorial Hero */}
      <Section className="!pt-8 !pb-16">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block">
                Our Story
              </span>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                A Legacy of{" "}
                <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                  Safety &amp; Trust.
                </span>
              </h1>
              <p className="text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
                Founded by {SITE_CONFIG.founder}, AST Solutions has grown into a trusted travel partner across Delhi NCR and Pan-India—offering clean, GPS-secured vehicles and verified chauffeurs for every occasion.
              </p>
            </div>
            <div className="lg:col-span-6 relative aspect-[16/10] rounded-[14px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(23,33,43,.18)]">
              <Image
                src="/images/gallery/33.webp"
                alt="AST Solutions fleet"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <section className="bg-[var(--bg-alt)] border-y border-[var(--line)] py-12">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
            {SITE_CONFIG.stats.map((s) => (
              <Counter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </Container>
      </section>

      {/* Our Diverse Fleet */}
      <Section variant="default">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              Our Diverse Fleet
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              Vehicles for Every Group Size
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FLEET_TILES.map((tile) => (
              <Link
                key={tile.title}
                href={tile.href}
                className="group rounded-[14px] bg-[var(--surface)] border border-[var(--line)] overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)] hover:-translate-y-1 transition-transform"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-alt)]">
                  <Image
                    src={tile.image}
                    alt={tile.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-[var(--ink)]">{tile.title}</h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-soft)]">{tile.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Commitment */}
      <Section variant="alt" className="border-t border-[var(--line)]">
        <Container className="text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Commitment</h2>
          <p className="text-base text-[var(--ink-soft)] mb-8">
            Every journey with AST Solutions is backed by commercial licensing, regular sanitization, and 24x7 dispatch support.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Chip><ShieldCheck size={14} strokeWidth={1.5} className="text-[var(--accent-strong)]" /> 100% GPS-Secured</Chip>
            <Chip><Clock size={14} strokeWidth={1.5} className="text-[var(--accent-strong)]" /> 24x7 Support</Chip>
            <Chip><UserCheck size={14} strokeWidth={1.5} className="text-[var(--accent-strong)]" /> Verified Drivers</Chip>
          </div>
        </Container>
      </Section>

      <FinalCtaSection />
    </main>
  );
}
