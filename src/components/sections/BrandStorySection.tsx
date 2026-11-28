import React from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export default function BrandStorySection() {
  return (
    <Section variant="default">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Image Column */}
          <Reveal className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] w-full rounded-[14px] overflow-hidden shadow-[0_12px_32px_-12px_rgba(23,33,43,.18)]">
              <Image
                src="/images/gallery/34.webp"
                alt="AST Solutions well-maintained fleet"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block relative w-48 aspect-[4/3] rounded-[14px] overflow-hidden border-4 border-[var(--bg)] shadow-xl -mt-20 ml-auto mr-6">
              <Image
                src="/images/gallery/46.webp"
                alt="AST Solutions group travel coach"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:top-5 sm:left-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)]/95 backdrop-blur-sm border border-[var(--line)] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-strong)]" />
              <span className="text-xs font-bold text-[var(--ink)]">26+ Years of Trust</span>
            </div>
          </Reveal>

          {/* Editorial Copy Column */}
          <Reveal className="lg:col-span-6 space-y-6" delay={0.1}>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block">
              About AST Solutions
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--ink)] leading-tight">
              A Legacy of{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Safety &amp; Trust.
              </span>
            </h2>
            <p className="text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
              Founded by Mr. Shrawan Kumar, AST Solutions has been a trusted name in passenger transport across Delhi NCR and Pan-India. From daily corporate commutes and airport transfers to family pilgrimages and destination weddings, our GPS-secured fleet and verified chauffeurs deliver punctual, comfortable journeys every time.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {SITE_CONFIG.serviceAreas.map((area) => (
                <Chip key={area}>{area}</Chip>
              ))}
            </div>

            <div className="pt-2">
              <Button href="/about" variant="secondary" showArrow>
                Our Story
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
