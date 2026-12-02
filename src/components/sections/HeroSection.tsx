"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, MessageCircle, ShieldCheck, Clock, UserCheck, ArrowRight, ArrowLeftRight } from "lucide-react";
import { SITE_CONFIG, whatsappLink } from "@/lib/site-config";
import { useInquiry } from "@/components/InquiryDrawer";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LocationInput } from "@/components/ui/LocationInput";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection() {
  const { openInquiry } = useInquiry();
  const bgRef = useRef<HTMLDivElement>(null);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [passengers, setPassengers] = useState("4");

  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, bgRef);

    return () => ctx.revert();
  }, []);

  const handleQuickQuote = (e: React.FormEvent) => {
    e.preventDefault();
    openInquiry({ pickup, destination, travelDate, passengers });
  };

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-8 md:pb-12 overflow-hidden bg-[var(--navy)] text-white">
      {/* Parallax Background */}
      <div ref={bgRef} className="absolute inset-0 z-0 will-change-transform">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/14726179_2160_3840_30fps.mp4" type="video/mp4" />
        </video>
        {/* Navy-to-transparent left scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)]/90 via-[var(--navy)]/65 to-[var(--navy)]/25" />
      </div>

      {/* Main Hero Content */}
      <Container className="relative z-10 my-auto py-8">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)] mb-4">
            Redefining Travel Across Pan-India
          </span>

          <h1 className="text-[clamp(2.75rem,7vw,6.25rem)] font-bold leading-[0.98] tracking-[-0.02em] text-white">
            Explore More.{" "}
            <span className="font-editorial-italic font-normal text-[var(--accent)] block sm:inline">
              Live More.
            </span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            Experience the best and fastest tempo traveller, Force Urbania, and luxury cab services across Delhi NCR &amp; Pan-India with verified chauffeurs and transparent pricing.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/cars" variant="primary" showArrow>
              Explore Fleet
            </Button>
            <button
              type="button"
              onClick={() => openInquiry()}
              className="min-h-[44px] px-6 py-3 rounded-[14px] border border-white/35 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[var(--navy)] text-sm font-semibold transition-colors cursor-pointer"
            >
              Book Your Journey
            </button>
            <a
              href={SITE_CONFIG.primaryPhoneHref}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white/90 hover:text-white transition-colors"
            >
              <Phone size={16} strokeWidth={1.5} />
              {SITE_CONFIG.primaryPhone}
            </a>
            <a
              href={whatsappLink("Hello AST Solutions, I would like to inquire about a ride.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white/90 hover:text-white transition-colors"
            >
              <MessageCircle size={16} strokeWidth={1.5} />
              WhatsApp
            </a>
          </div>

          {/* Trust Chips */}
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-medium text-white/85">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
              <ShieldCheck size={14} strokeWidth={1.5} className="text-[var(--accent)]" />
              100% GPS-Secured
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
              <Clock size={14} strokeWidth={1.5} className="text-[var(--accent)]" />
              24x7 Support
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
              <UserCheck size={14} strokeWidth={1.5} className="text-[var(--accent)]" />
              Verified Drivers
            </span>
          </div>
        </div>
      </Container>

      {/* Floating Inquiry Bar (Desktop) / Single Button (Mobile) */}
      <Container className="relative z-10 mt-6">
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => openInquiry()}
            className="w-full min-h-[48px] rounded-[14px] bg-[var(--surface)] text-[var(--ink)] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Get Instant Quote</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </div>

        <form
          onSubmit={handleQuickQuote}
          className="hidden md:flex items-center gap-2 p-3 rounded-[14px] bg-[var(--surface)]/95 backdrop-blur-md text-[var(--ink)] shadow-[0_12px_32px_-12px_rgba(15,27,45,.45)] border border-white/20"
        >
          <div className="flex-1">
            <LocationInput
              value={pickup}
              onChange={setPickup}
              placeholder="Pickup (e.g. Delhi)"
              ariaLabel="Pickup location"
              className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setPickup(destination);
              setDestination(pickup);
            }}
            aria-label="Swap pickup and destination"
            title="Swap locations"
            className="shrink-0 w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--accent-tint)] hover:text-[var(--accent-strong)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeftRight size={15} strokeWidth={1.5} />
          </button>
          <div className="flex-1">
            <LocationInput
              value={destination}
              onChange={setDestination}
              placeholder="Destination (e.g. Jaipur)"
              ariaLabel="Destination"
              className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
            />
          </div>
          <input
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            aria-label="Travel date"
            className="w-40 min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
          <input
            type="number"
            min={1}
            max={50}
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            placeholder="Passengers"
            aria-label="Number of passengers"
            className="w-24 min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
          <button
            type="submit"
            className="shrink-0 min-h-[44px] px-6 rounded-[10px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Get Quote</span>
            <ArrowRight size={15} strokeWidth={1.5} />
          </button>
        </form>
      </Container>
    </section>
  );
}
