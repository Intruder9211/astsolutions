"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Map, Users, Plane, Briefcase, Heart, CreditCard, Headphones, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { useInquiry } from "@/components/InquiryDrawer";

const BENTO_SERVICES = [
  {
    title: "Local & Outstation Cab Service",
    desc: "City rides, intercity trips and point-to-point transfers with verified drivers.",
    href: "/services/local-outstation-cab-service",
    image: "/images/city_transfer.jpg",
    icon: Map,
    span: "lg:col-span-6",
  },
  {
    title: "Tempo Traveller & Urbania",
    desc: "Comfortable vehicles for family tours, pilgrimages, corporate trips and group travel.",
    href: "/services/tempo-traveller-urbania",
    image: "/images/gallery/46.webp",
    icon: Users,
    span: "lg:col-span-6",
  },
  {
    title: "Airport & Railway Transfers",
    desc: "On-time airport and railway station pickup & drop services with professional drivers.",
    href: "/services/airport-railway-transfers",
    image: "/images/airport_concierge.jpg",
    icon: Plane,
    span: "lg:col-span-4",
  },
  {
    title: "Corporate Travel",
    desc: "Dedicated business travel solutions with monthly billing and customized plans.",
    href: "/services/corporate-travel",
    image: "/images/corporate_travel.jpg",
    icon: Briefcase,
    span: "lg:col-span-4",
  },
  {
    title: "Wedding & Event Cars",
    desc: "Premium luxury cars and fleets for weddings, receptions and special occasions.",
    href: "/services/wedding-event-cars",
    image: "/images/wedding_fleet.jpg",
    icon: Heart,
    span: "lg:col-span-4",
  },
];

const TRIP_TYPES = [
  { title: "Intercity", desc: "Smooth point-to-point rides between major Indian cities.", image: "/images/city_transfer.jpg" },
  { title: "Outstation", desc: "Multi-day hill station, pilgrimage, and weekend packages.", image: "/images/gallery/34.webp" },
  { title: "One way", desc: "Pay only for the distance you travel with zero return surcharge.", image: "/images/gallery/8.webp" },
  { title: "Cab On Hire For One Way", desc: "Flexible one-way drops across Delhi NCR, Agra, Jaipur & more.", image: "/images/gallery/9.webp" },
];

export default function ServicesBentoSection() {
  const { openInquiry } = useInquiry();

  return (
    <Section variant="alt">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--ink)]">
              Tailored Mobility{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                For Every Journey
              </span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent-strong)] transition-colors"
          >
            View All Services <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>

        {/* 12-Col Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {BENTO_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className={`group relative rounded-[14px] overflow-hidden bg-[var(--surface)] border border-[var(--line)] min-h-[260px] flex flex-col justify-end p-6 shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)] transition-transform duration-300 hover:-translate-y-1 ${item.span}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/90 via-[var(--navy)]/45 to-transparent" />
                <div className="relative z-10 text-white">
                  <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center mb-3">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-white/80 line-clamp-2">{item.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                    Explore <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}

          {/* Typographic Tile: Affordable Pricing */}
          <div className="lg:col-span-6 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)]">
            <div className="w-10 h-10 rounded-full bg-[var(--accent-tint)] text-[var(--accent-strong)] flex items-center justify-center">
              <CreditCard size={18} strokeWidth={1.5} />
            </div>
            <div className="mt-6">
              <h3 className="text-xl font-bold text-[var(--ink)]">Affordable Pricing</h3>
              <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
                Transparent pricing with no hidden charges and the best value for every ride.
              </p>
            </div>
          </div>

          {/* Typographic Tile: 24x7 Booking & Support */}
          <div className="lg:col-span-6 rounded-[14px] bg-[var(--navy)] text-white p-6 flex flex-col justify-between shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)]">
            <div className="w-10 h-10 rounded-full bg-white/10 text-[var(--accent)] flex items-center justify-center">
              <Headphones size={18} strokeWidth={1.5} />
            </div>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">24x7 Booking &amp; Support</h3>
                <p className="mt-1.5 text-sm text-white/80">
                  Call, WhatsApp or book online anytime with round-the-clock customer support.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openInquiry()}
                className="shrink-0 min-h-[44px] px-5 py-2.5 rounded-[12px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white text-xs font-semibold cursor-pointer"
              >
                Inquire Now
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Strip of 4 Trip Types */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRIP_TYPES.map((trip) => (
            <div
              key={trip.title}
              className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-4 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] rounded-[10px] overflow-hidden mb-3 bg-[var(--bg-alt)]">
                  <Image
                    src={trip.image}
                    alt={trip.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <h4 className="font-bold text-base text-[var(--ink)]">{trip.title}</h4>
                <p className="mt-1 text-xs text-[var(--ink-soft)]">{trip.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => openInquiry({ vehiclePreference: trip.title })}
                className="mt-4 w-full min-h-[40px] rounded-[10px] border border-[var(--line)] hover:bg-[var(--ink)] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
