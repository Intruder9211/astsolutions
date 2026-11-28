import React from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";

export default function StatsSection() {
  return (
    <section className="bg-[var(--bg)] border-b border-[var(--line)] py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          {SITE_CONFIG.stats.map((stat) => (
            <Counter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
