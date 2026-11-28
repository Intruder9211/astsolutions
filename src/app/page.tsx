import React from "react";
import type { Metadata } from "next";
import { getGalleryManifest } from "@/lib/gallery";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import BrandStorySection from "@/components/sections/BrandStorySection";
import ServicesBentoSection from "@/components/sections/ServicesBentoSection";
import FleetShowcaseSection from "@/components/sections/FleetShowcaseSection";
import GalleryPreviewSection from "@/components/sections/GalleryPreviewSection";
import BookingTimelineSection from "@/components/sections/BookingTimelineSection";
import TravelInsightsSection from "@/components/sections/TravelInsightsSection";
import RoutesNetwork from "@/components/RoutesNetwork";
import FinalCtaSection from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "AST Solutions | India's Premium Tempo Traveller & Cab Service",
  description:
    "Explore More. Live More. 500+ GPS-secured vehicles, 26+ years of excellence, 24x7 support across Delhi NCR & Pan-India.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const galleryImages = getGalleryManifest();

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <HeroSection />
      <StatsSection />
      <BrandStorySection />
      <ServicesBentoSection />
      <FleetShowcaseSection />
      <GalleryPreviewSection images={galleryImages} />
      <BookingTimelineSection />
      <TravelInsightsSection />
      <RoutesNetwork />
      <FinalCtaSection />
    </main>
  );
}
