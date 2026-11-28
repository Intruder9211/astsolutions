"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageSquareQuote, CarFront, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STEPS = [
  {
    num: "01",
    title: "Request a Quote",
    desc: "Share your pickup, destination, travel dates, and group size via our inquiry drawer, WhatsApp, or phone.",
    icon: MessageSquareQuote,
  },
  {
    num: "02",
    title: "Select Your Ride",
    desc: "Choose from verified sedans, Innova Crysta, 9–26 seater Tempo Travellers, or Force Urbania coaches.",
    icon: CarFront,
  },
  {
    num: "03",
    title: "Confirm & Travel",
    desc: "Our 24x7 dispatch confirms availability and fare transparently, then your chauffeur arrives on time.",
    icon: CheckCircle2,
  },
];

export default function BookingTimelineSection() {
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const container = containerRef.current;
    if (!path || !container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          end: "bottom 60%",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section variant="default">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
            Simple Process
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[var(--ink)]">
            How It{" "}
            <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
              Works
            </span>
          </h2>
        </div>

        <div ref={containerRef} className="relative">
          {/* Desktop SVG Route Line */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 60"
            className="hidden lg:block w-full h-12 mb-4 overflow-visible"
            preserveAspectRatio="none"
          >
            <path
              d="M 120 30 Q 320 5, 500 30 T 880 30"
              fill="none"
              stroke="rgba(23,33,43,0.12)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              ref={pathRef}
              d="M 120 30 Q 320 5, 500 30 T 880 30"
              fill="none"
              stroke="#C94A1B"
              strokeWidth="2.5"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-[var(--accent-strong)]/30">
                      {step.num}
                    </span>
                    <div className="w-11 h-11 rounded-full bg-[var(--accent-tint)] text-[var(--accent-strong)] flex items-center justify-center">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--ink)]">{step.title}</h3>
                  <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
