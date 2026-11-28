import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] bg-[var(--bg)] text-[var(--ink)] flex items-center justify-center pt-28 pb-20">
      <Container className="text-center max-w-lg space-y-5">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
          404 — Page Not Found
        </span>
        <h1 className="text-4xl md:text-5xl font-bold">Lost on the Route?</h1>
        <p className="text-sm md:text-base text-[var(--ink-soft)]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary" showArrow>
            Back to Home
          </Button>
          <Link
            href="/services"
            className="min-h-[44px] px-6 py-3 rounded-[14px] border border-[var(--ink)]/20 text-sm font-semibold hover:bg-[var(--ink)] hover:text-white transition-colors"
          >
            Explore Services
          </Link>
        </div>
      </Container>
    </main>
  );
}
