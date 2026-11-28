import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone, MessageCircle, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { ALL_SERVICES, getServiceBySlug, getRelatedServices } from "@/lib/services";
import { SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import ServiceCard from "@/components/ServiceCard";

export async function generateStaticParams() {
  return ALL_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.shortDesc,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | AST Solutions`,
      description: service.shortDesc,
      images: [{ url: service.heroImage }],
    },
  };
}

const BENEFITS = [
  "100% GPS-secured and commercially licensed vehicles",
  "Verified, uniformed chauffeurs with highway experience",
  "Transparent per-KM & package pricing with zero hidden fees",
  "24x7 dispatch & customer support across Pan-India",
  "Sanitized, air-conditioned cabins with ample luggage space",
  "Flexible pickup & drop across Delhi NCR and major cities",
];

const PRICING_FACTORS = [
  "Total distance (per-KM rate or fixed outstation package)",
  "Trip duration and driver allowance per day",
  "Toll taxes, state border permits, and parking charges (at actuals)",
];

const PERFECT_FOR = [
  "Family Vacations & Weekend Getaways",
  "Corporate Offsites & Executive Travel",
  "Wedding Guest Logistics & Events",
  "Char Dham & Pilgrimage Tours",
];

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service.slug, 3);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      {/* Hero */}
      <Section className="!pt-8 !pb-12">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[var(--accent-strong)]">Services</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block">
                {service.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                {service.title}
              </h1>
              <p className="text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
                {service.shortDesc}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={service.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[14px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle size={17} strokeWidth={1.5} />
                  Inquire on WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[14px] border border-[var(--ink)]/25 text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white text-sm font-semibold transition-colors"
                >
                  <Phone size={17} strokeWidth={1.5} />
                  Call {SITE_CONFIG.primaryPhone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[16/10] rounded-[14px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(23,33,43,.18)] bg-[var(--bg-alt)]">
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Benefits 2-col checklist */}
      <Section variant="alt" className="border-y border-[var(--line)]">
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENEFITS.map((b) => (
              <div
                key={b}
                className="flex items-start gap-3 p-4 rounded-[14px] bg-[var(--surface)] border border-[var(--line)]"
              >
                <CheckCircle2 size={18} strokeWidth={1.5} className="text-[var(--accent-strong)] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-[var(--ink)]">{b}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Pricing Factors, Locations, Perfect For */}
      <Section variant="default">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 space-y-4">
              <h3 className="text-lg font-bold">Pricing Factors</h3>
              <ul className="space-y-2.5 text-sm text-[var(--ink-soft)]">
                {PRICING_FACTORS.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="text-[var(--accent-strong)] font-bold">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <MapPin size={18} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
                Locations Served
              </h3>
              <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                Available across Delhi NCR (New Delhi, Ghaziabad, Noida, Gurgaon, Faridabad) and Pan-India outstation routes including Jaipur, Agra, Rishikesh, Haridwar, Shimla, Manali, and Chandigarh.
              </p>
            </div>

            <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <ShieldCheck size={18} strokeWidth={1.5} className="text-[var(--accent-strong)]" />
                Perfect For
              </h3>
              <ul className="space-y-2 text-sm text-[var(--ink-soft)]">
                {PERFECT_FOR.map((p) => (
                  <li key={p}>✓ {p}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-8 text-xs text-[var(--ink-soft)]">
            Note: We provide discreet, reliable, and punctual chauffeur-driven service for all inquiries. Final fare is confirmed transparently before dispatch.
          </p>
        </Container>
      </Section>

      {/* Related Services */}
      <Section variant="alt" className="border-t border-[var(--line)]">
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Related Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} />
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
