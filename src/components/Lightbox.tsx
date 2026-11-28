"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryImage } from "@/lib/gallery";

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const current = isOpen ? images[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((currentIndex! + 1) % images.length);
      if (e.key === "ArrowLeft") onNavigate((currentIndex! - 1 + images.length) % images.length);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  // Preload neighbor images
  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const nextIdx = (currentIndex + 1) % images.length;
    const prevIdx = (currentIndex - 1 + images.length) % images.length;
    [images[nextIdx]?.src, images[prevIdx]?.src].forEach((src) => {
      if (src) {
        const img = new window.Image();
        img.src = src;
      }
    });
  }, [isOpen, currentIndex, images]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox"
          className="fixed inset-0 z-50 bg-[var(--navy)]/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX.current;
            if (diff > 50) onNavigate((currentIndex! - 1 + images.length) % images.length);
            if (diff < -50) onNavigate((currentIndex! + 1) % images.length);
            touchStartX.current = null;
          }}
        >
          {/* Top Bar */}
          <div className="w-full max-w-6xl flex items-center justify-between text-white pb-4">
            <span className="text-sm font-medium text-white/80 tabular-nums">
              {currentIndex! + 1} / {images.length}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Image Container */}
          <div className="relative w-full max-w-5xl h-[70vh] flex items-center justify-center">
            <button
              type="button"
              onClick={() => onNavigate((currentIndex! - 1 + images.length) % images.length)}
              aria-label="Previous image"
              className="absolute left-2 md:left-4 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} strokeWidth={1.5} />
            </button>

            <div className="relative w-full h-full">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={() => onNavigate((currentIndex! + 1) % images.length)}
              aria-label="Next image"
              className="absolute right-2 md:right-4 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={22} strokeWidth={1.5} />
            </button>
          </div>

          {/* Caption */}
          <p className="mt-4 text-sm text-white/80 text-center">{current.alt}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
