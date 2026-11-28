"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { VEHICLES, VehicleCategory } from "@/lib/vehicles";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import VehicleCard from "@/components/VehicleCard";
import { Button } from "@/components/ui/Button";

type TabType = "all" | VehicleCategory;

const TABS: { label: string; value: TabType }[] = [
  { label: "All", value: "all" },
  { label: "Cars", value: "car" },
  { label: "Tempo Traveller", value: "tempo" },
  { label: "Urbania", value: "urbania" },
];

export default function FleetShowcaseSection() {
  const [activeTab, setActiveTab] = useState<TabType>("all");

  const filtered =
    activeTab === "all" ? VEHICLES : VEHICLES.filter((v) => v.type === activeTab);

  return (
    <Section variant="default">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)] block mb-3">
              Our Fleet
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--ink)]">
              Choose Your{" "}
              <span className="font-editorial-italic font-normal text-[var(--accent-strong)]">
                Perfect Ride
              </span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Fleet categories">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.value)}
                  className={`relative min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-[var(--ink)] hover:bg-[var(--bg-alt)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="fleet-tab-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[var(--ink)] -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Snap Carousel */}
        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 custom-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
          {filtered.map((vehicle) => (
            <div
              key={vehicle.id}
              className="snap-start shrink-0 w-[85vw] sm:w-[340px] md:w-[360px]"
            >
              <VehicleCard vehicle={vehicle} className="h-full" />
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Button href="/cars" variant="secondary" showArrow>
            View All Cars
          </Button>
          <Button href="/tempo" variant="secondary" showArrow>
            View Tempo Travellers
          </Button>
          <Button href="/urbania" variant="secondary" showArrow>
            View Force Urbania
          </Button>
        </div>
      </Container>
    </Section>
  );
}
