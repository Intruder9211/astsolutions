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
              Complete Transportation &amp;{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Mobility Solutions
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-[var(--ink-soft)]">
              At AST Solutions For Travel Pvt. Ltd. (AST CAB Service), we provide comprehensive, reliable, and comfortable transportation solutions tailored to meet the diverse needs of corporate organizations, businesses, families, tourists, and individuals.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="default" className="!pt-4">
        <Container>
          <ServicesGridClient />
        </Container>
      </Section>

      {/* 14 Core Mobility Solutions */}
      <Section variant="alt" className="border-t border-[var(--line)]">
        <Container>
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-2">
              01 – 14 Service Categories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              What We Deliver Across India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { num: "01", title: "Corporate Employee Transportation", items: ["Employee Pick-up & Drop Services", "Corporate Staff Transportation", "Office Commuting Solutions", "Monthly & Annual Transport Contracts", "Shift-Based Employee Transportation", "Dedicated Corporate Fleet Solutions"] },
              { num: "02", title: "Luxury Car Rental Services", items: ["Sedan & Premium Sedan Rental", "SUV & Luxury SUV Rental", "Maruti Dzire & Ertiga", "Toyota Innova & Innova Crysta", "Chauffeur-Driven Car Rental", "Local, Airport & Outstation Travel"] },
              { num: "03", title: "Tempo Traveller Rental", items: ["9, 12, 16, 17, 20 & 25 Seater Tempo Travellers", "AC & Luxury Tempo Travellers", "Family & Group Transportation", "Corporate Group Travel", "Outstation & Multi-Day Trips"] },
              { num: "04", title: "Force Urbania Luxury Rental", items: ["10, 13, 16 & 17 Seater Urbania", "Premium Luxury Interior", "Executive & VIP Transportation", "Family & Group Tours", "Corporate & Wedding Travel"] },
              { num: "05", title: "Bus & Coach Rental Services", items: ["Luxury Volvo Bus Rental", "AC & Non-AC Bus Rental", "Mini Bus & Large Coach Rental", "2×2 & 2×3 Seating Buses", "Corporate & Industrial Transportation", "Wedding, Event & Group Bus Rental"] },
              { num: "06", title: "Airport Transportation", items: ["Airport Pickup & Drop", "Corporate Airport Transfers", "Domestic & International Guest Transfers", "Group Airport Transportation", "Luxury Airport Transfers", "Pre-Booked Airport Cab Services"] },
              { num: "07", title: "Wedding & Event Transportation", items: ["Wedding Guest Transportation", "Marriage & Reception Bus Rental", "Luxury Wedding Car Rental", "VIP Guest Transfers", "Corporate Events & Conferences", "Exhibition & Special Event Transportation"] },
              { num: "08", title: "Domestic Tour & Travel Services", items: ["Family Holiday Transportation", "Rajasthan Tour Services", "Himachal Pradesh Tour Services", "Uttarakhand Tour Services", "Goa & Other Destination Travel", "Religious & Pilgrimage Tours", "Customized Outstation Trips"] },
              { num: "09", title: "School & College Transportation", items: ["Educational Tour Transportation", "School Picnic & Excursion Trips", "College & University Tours", "Industrial Visits", "Student Group Transportation"] },
              { num: "10", title: "Industrial & Staff Transportation", items: ["Factory Employee Transportation", "Industrial Staff Pick-up & Drop", "Daily & Shift-Based Transport", "Contractual Vehicle Services", "Dedicated Staff Transport Fleet"] },
              { num: "11", title: "Railway Station Transfers", items: ["Railway Station Pickup & Drop", "Group Railway Transfers", "Corporate Guest Transfers", "Outstation Railway Connectivity"] },
              { num: "12", title: "Fleet Management & Vehicle Leasing", items: ["Corporate Vehicle Leasing", "Long-Term Vehicle Contracts", "Monthly & Annual Rental Plans", "Dedicated Vehicle Deployment", "Fleet Management Solutions", "Customized Business Transportation"] },
              { num: "13", title: "VIP & Executive Transportation", items: ["Executive Car Rental", "Director & Senior Management Travel", "Business Delegation Transfers", "Premium Chauffeur-Driven Services", "Special Guest Transportation"] },
              { num: "14", title: "All India Transportation Services", items: ["Pan-India Tourist Vehicle Services", "Intercity & Interstate Travel", "One-Way & Round-Trip Bookings", "Multi-City Travel Solutions", "Customized Group Transportation"] },
            ].map((cat) => (
              <div key={cat.num} className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 space-y-3">
                <span className="text-xs font-bold text-[var(--accent-strong)]">{cat.num}</span>
                <h3 className="text-lg font-bold text-[var(--ink)]">{cat.title}</h3>
                <ul className="space-y-1.5 text-xs text-[var(--ink-soft)]">
                  {cat.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Why Choose & Commitment */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 space-y-3">
              <h3 className="text-xl font-bold">Why Choose AST CAB Service?</h3>
              <ul className="space-y-2 text-sm text-[var(--ink-soft)]">
                {[
                  "Wide Range of Cars, Tempo Travellers, Urbania & Buses",
                  "Professional & Experienced Drivers",
                  "Comfortable and Well-Maintained Vehicles",
                  "Flexible Rental & Contract Options",
                  "Corporate and Bulk Booking Solutions",
                  "Customer-Focused Transportation Services",
                  "Reliable Travel Support",
                ].map((w) => (
                  <li key={w}>✓ {w}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[14px] bg-[var(--navy)] text-white p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xl font-bold">Our Commitment</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  At AST CAB Service, we believe that transportation is more than just moving people from one destination to another. It is about delivering comfort, convenience, reliability, and a professional travel experience.
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  Whether you require a single premium car, a luxury Tempo Traveller, a Force Urbania, or an entire fleet for corporate transportation, we are ready to provide a solution that meets your requirements.
                </p>
              </div>
              <p className="text-sm font-bold text-[var(--accent)]">
                AST CAB – Your Journey, Our Commitment.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <RoutesNetwork />
    </main>
  );
}
