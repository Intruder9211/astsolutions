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
      className={`py-12 md:py-16 ${bgMap[variant]} ${className}`}
    >
      {children}
    </section>
  );
}
