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
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group w-full rounded-[14px] overflow-hidden bg-[var(--surface)] border border-[var(--line)] block break-inside-avoid cursor-pointer text-left shadow-xs hover:shadow-md transition-shadow"
              aria-label={`Open ${img.alt}`}
            >
              <div className={`relative w-full ${aspectClass} overflow-hidden bg-[var(--bg-alt)]`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-3 py-2.5 border-t border-[var(--line)]">
                <p className="text-xs font-semibold text-[var(--ink)] truncate">{img.alt}</p>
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
