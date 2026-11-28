"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GalleryImage } from "@/lib/gallery";
import Lightbox from "@/components/Lightbox";

export default function GalleryClient({ images }: { images: GalleryImage[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {images.map((img, idx) => {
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

      <Lightbox
        images={images}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
