import React from "react";

interface ChipProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ children, active = false, onClick, className = "" }: ChipProps) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors min-h-[36px]";
  const styles = active
    ? "bg-[var(--ink)] text-white"
    : "bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] hover:border-[var(--ink)]/30";

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} ${styles} ${className}`}>
        {children}
      </button>
    );
  }

  return <span className={`${base} ${styles} ${className}`}>{children}</span>;
}
