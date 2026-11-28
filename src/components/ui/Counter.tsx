"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export function Counter({ value, suffix = "", label }: CounterProps) {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => setDisplay(Math.round(obj.val)),
      });
    }, ref);

    return () => ctx.revert();
  }, [value]);

  return (
    <div ref={ref} className="flex flex-col items-start md:items-center text-left md:text-center px-4 py-2">
      <div className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--ink)] tabular-nums">
        {display}
        <span className="text-[var(--accent-strong)]">{suffix}</span>
      </div>
      <div className="mt-1.5 text-sm font-medium text-[var(--ink-soft)]">{label}</div>
    </div>
  );
}
