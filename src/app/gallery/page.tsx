import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedGallery } from "@/lib/cms";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-dynamic";
import { Section } from "@/components/ui/Section";
import GalleryClient from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Fleet & Travel Gallery",
  description:
    "Browse real photos of AST Solutions' Tempo Travellers, Force Urbania, Innova Crysta, and luxury wedding & corporate fleet.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const images = await getPublishedGallery();

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-28">
      <Section className="!pt-8 !pb-10">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--ink-soft)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--accent-strong)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">Gallery</span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              Our Fleet in Action
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Immerse Yourself In{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Premium Travel
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-[var(--ink-soft)]">
              Explore all {images.length} photos of our well-maintained vehicles, interiors, and group travel coaches. Click any photo to open the full-screen viewer.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="default" className="!pt-4">
        <Container>
          <GalleryClient images={images} />
        </Container>
      </Section>
    </main>
  );
}
