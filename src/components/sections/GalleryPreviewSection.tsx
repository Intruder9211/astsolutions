"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GalleryImage } from "@/lib/gallery";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Lightbox from "@/components/Lightbox";

interface GalleryPreviewSectionProps {
  images: GalleryImage[];
}

export default function GalleryPreviewSection({ images }: GalleryPreviewSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const previewImages = images.slice(0, 12);

  return (
    <Section variant="alt">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              Fleet Gallery
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--ink)]">
              Immerse Yourself In{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Premium Travel
              </span>
            </h2>
          </div>
          <Button href="/gallery" variant="secondary" showArrow>
            Explore Now
          </Button>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {previewImages.map((img, idx) => {
            const aspectClass =
              img.aspect === "portrait"
                ? "aspect-[4/5]"
                : img.aspect === "square"
                ? "aspect-square"
                : "aspect-[4/3]";

            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative w-full ${aspectClass} rounded-[14px] overflow-hidden bg-[var(--surface)] border border-[var(--line)] block break-inside-avoid cursor-pointer`}
                aria-label={`Open ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[var(--navy)]/0 group-hover:bg-[var(--navy)]/35 transition-colors flex items-end p-3">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-white">
                    {img.alt}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </Container>

      <Lightbox
        images={previewImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </Section>
  );
}
