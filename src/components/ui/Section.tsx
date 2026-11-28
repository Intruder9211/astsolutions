import React from "react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "alt" | "surface";
}

export function Section({
  children,
  className = "",
  id,
  variant = "default",
}: SectionProps) {
  const bgMap = {
    default: "bg-[var(--bg)]",
    alt: "bg-[var(--bg-alt)]",
    surface: "bg-[var(--surface)]",
  };

  return (
    <section
      id={id}
      className={`py-[clamp(72px,10vw,140px)] ${bgMap[variant]} ${className}`}
    >
      {children}
    </section>
  );
}
