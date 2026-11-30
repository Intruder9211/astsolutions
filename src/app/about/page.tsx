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
  { title: "Sedan", desc: "Swift Dzire, Etios & comfortable city/outstation sedans.", image: "/images/Suzuki-Dezre.jpg", href: "/cars" },
  { title: "Premium Sedan", desc: "Ciaz & Verna for executive and business travel.", image: "/images/Suzuki-Ciaz.jpg", href: "/cars" },
  { title: "SUV", desc: "Ertiga & KIA Carens for comfortable family trips.", image: "/images/Suzuki-Ertiga.jpg", href: "/cars" },
  { title: "Premium SUV", desc: "Innova Crysta & Fortuner for luxury highway journeys.", image: "/images/Toyota-Innova.jpg", href: "/cars" },
  { title: "Urbania Maharaja 1x1", desc: "9 & 12 Seater ultra-luxury Force Urbania coaches.", image: "/images/1_1.png", href: "/urbania" },
  { title: "Urbania 16 Seater", desc: "Spacious 16 Seater Force Urbania for VIP group travel.", image: "/images/3_1.png", href: "/urbania" },
  { title: "Traveller Maharaja", desc: "9, 12, 15, 20 & 25 Seater Maharaja Tempo Travellers.", image: "/images/2.png", href: "/tempo" },
  { title: "Mini Bus", desc: "27, 29, 32 & 34 Seater AC Mini Buses for large groups.", image: "/images/4.png", href: "/tempo" },
  { title: "Bus", desc: "40, 50, 53 & 55 Seater Luxury Buses for events & tours.", image: "/images/gallery/32.webp", href: "/services" },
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
                Your Journey, Our Responsibility!
              </span>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                AST Solutions For{" "}
                <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                  Travel Pvt. Ltd.
                </span>
              </h1>
              <p className="text-base text-[var(--ink-soft)] leading-relaxed">
                AST Solutions For Travel Pvt. Ltd. (AST CAB Service) is a professional transportation and travel service company committed to providing safe, reliable, comfortable, and affordable travel solutions. We specialize in delivering premium transportation services for individuals, families, corporate clients, businesses, and organizations.
              </p>
              <p className="text-base text-[var(--ink-soft)] leading-relaxed">
                With a wide range of vehicles, including Luxury Tempo Travellers, Urbania, Mini Buses, Luxury Buses, Innova Crysta, Ertiga, Dzire, and other vehicles, we provide customized transportation solutions for every travel requirement.
              </p>
              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink)] mb-3">
                  Our Services Include:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[var(--ink-soft)]">
                  {[
                    "Corporate & Employee Transportation",
                    "Airport Pickup & Drop Services",
                    "Outstation & One-Way Trips",
                    "Wedding & Event Transportation",
                    "Family Tours & Group Travel",
                    "School & College Transportation",
                    "Business & Corporate Travel",
                    "Customized Travel Solutions",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="text-[var(--accent-strong)] font-bold">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-sm font-medium text-[var(--ink)] pt-1">
                At AST CAB Service, customer satisfaction, punctuality, vehicle quality, and passenger safety are our top priorities.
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
