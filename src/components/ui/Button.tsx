import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  external?: boolean;
  showArrow?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  href,
  external,
  showArrow = false,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[14px] text-sm font-semibold transition-all duration-200 cursor-pointer select-none";

  const variants = {
    primary:
      "bg-[var(--accent-strong)] text-white hover:bg-[#b23f15] shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(201,74,27,.45)]",
    secondary:
      "border border-[var(--ink)]/25 text-[var(--ink)] bg-transparent hover:bg-[var(--ink)] hover:text-white hover:border-[var(--ink)]",
    ghost:
      "px-2 py-1 min-h-[44px] text-[var(--ink)] hover:text-[var(--accent-strong)] underline-offset-4 hover:underline",
  };

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          size={16}
          strokeWidth={1.5}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} ${variants[variant]} ${className}`}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {content}
    </button>
  );
}
