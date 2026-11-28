"use client";

import React from "react";
import { Container } from "@/components/ui/Container";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[80vh] bg-[var(--bg)] text-[var(--ink)] flex items-center justify-center pt-28 pb-20">
      <Container className="text-center max-w-lg space-y-5">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
          Something Went Wrong
        </span>
        <h1 className="text-3xl md:text-4xl font-bold">Unexpected Error</h1>
        <p className="text-sm text-[var(--ink-soft)]">
          We encountered an unexpected issue loading this page. Please try again.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="min-h-[44px] px-6 py-3 rounded-[14px] bg-[var(--accent-strong)] text-white text-sm font-semibold cursor-pointer"
        >
          Try Again
        </button>
      </Container>
    </main>
  );
}
