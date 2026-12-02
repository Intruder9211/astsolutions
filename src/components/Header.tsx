"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Menu, X, ChevronDown, Car, CarFront, Sparkles, Bus } from "lucide-react";
import { SITE_CONFIG, whatsappLink } from "@/lib/site-config";
import { useInquiry } from "@/components/InquiryDrawer";

const FLEET_DROPDOWN = [
  { label: "Cars", href: "/cars", icon: Car },
  { label: "Tempo", href: "/tempo", icon: CarFront },
  { label: "Urbania", href: "/urbania", icon: Sparkles },
  { label: "Buses", href: "/tempo", icon: Bus },
];

const DEFAULT_NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { openInquiry } = useInquiry();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fleetOpen, setFleetOpen] = useState(false);
  const [navItems, setNavItems] = useState(DEFAULT_NAV_ITEMS);

  useEffect(() => {
    const loadNav = () => {
      fetch("/api/nav")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.items?.length) {
            const filtered = d.items.filter(
              (i: { href: string }) => !["/cars", "/tempo", "/urbania"].includes(i.href)
            );
            setNavItems(filtered);
          }
        })
        .catch(() => {});
    };
    loadNav();
    window.addEventListener("ast-nav-updated", loadNav);
    return () => window.removeEventListener("ast-nav-updated", loadNav);
  }, [pathname]);

  const isHome = pathname === "/";
  if (pathname.startsWith("/admin")) return null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent text-white"
            : "bg-[var(--bg)]/95 backdrop-blur-md text-[var(--ink)] border-b border-[var(--line)] shadow-xs"
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="AST Solutions Home">
            <Image
              src="/images/ast_logo.png"
              alt="AST Solutions"
              width={40}
              height={40}
              className="w-9 h-9 object-contain"
              priority
            />
            <span className="font-bold text-lg tracking-tight">AST Solutions</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.slice(0, 2).map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? isTransparent
                        ? "text-white font-semibold"
                        : "text-[var(--accent-strong)] font-semibold"
                      : isTransparent
                      ? "text-white/85 hover:text-white"
                      : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className={`absolute left-3 right-3 bottom-0.5 h-0.5 rounded-full ${
                        isTransparent ? "bg-white" : "bg-[var(--accent-strong)]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}

            {/* Fleet Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setFleetOpen(true)}
              onMouseLeave={() => setFleetOpen(false)}
            >
              <button
                type="button"
                onClick={() => setFleetOpen((p) => !p)}
                aria-expanded={fleetOpen}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  ["/cars", "/tempo", "/urbania"].some((p) => pathname.startsWith(p))
                    ? isTransparent
                      ? "text-white font-semibold"
                      : "text-[var(--accent-strong)] font-semibold"
                    : isTransparent
                    ? "text-white/85 hover:text-white"
                    : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                <span>Fleet</span>
                <ChevronDown size={14} className={`transition-transform ${fleetOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {fleetOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-1.5 w-48 z-50"
                  >
                    <div className="rounded-[12px] bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] shadow-xl py-1.5">
                      {FLEET_DROPDOWN.map((sub) => {
                        const Icon = sub.icon;
                        return (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setFleetOpen(false)}
                            className="group flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--accent-tint)]/50 hover:text-[var(--accent-strong)] transition-all duration-200"
                          >
                            <Icon size={16} strokeWidth={1.5} className="text-[var(--accent-strong)] transition-transform duration-200 group-hover:scale-110" />
                            <span className="transition-transform duration-200 group-hover:translate-x-1">{sub.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navItems.slice(2).map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? isTransparent
                        ? "text-white font-semibold"
                        : "text-[var(--accent-strong)] font-semibold"
                      : isTransparent
                      ? "text-white/85 hover:text-white"
                      : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className={`absolute left-3 right-3 bottom-0.5 h-0.5 rounded-full ${
                        isTransparent ? "bg-white" : "bg-[var(--accent-strong)]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.primaryPhoneHref}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold min-h-[44px] px-2 transition-colors ${
                isTransparent ? "text-white hover:text-white/80" : "text-[var(--ink)] hover:text-[var(--accent-strong)]"
              }`}
            >
              <Phone size={15} strokeWidth={1.5} />
              <span>{SITE_CONFIG.primaryPhone}</span>
            </a>

            <a
              href={whatsappLink("Hello AST Solutions, I would like to inquire about a ride.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors ${
                isTransparent
                  ? "border-white/30 text-white hover:bg-white/10"
                  : "border-[var(--line)] text-[var(--ink)] hover:bg-[var(--bg-alt)]"
              }`}
            >
              <MessageCircle size={18} strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={() => openInquiry()}
              className="min-h-[44px] px-5 py-2.5 rounded-[14px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`lg:hidden w-11 h-11 rounded-full flex items-center justify-center border ${
              isTransparent
                ? "border-white/30 text-white"
                : "border-[var(--line)] text-[var(--ink)]"
            }`}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Ivory Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 bg-[var(--bg)] text-[var(--ink)] pt-24 pb-28 px-6 overflow-y-auto lg:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
              {navItems.map((item, idx) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3 text-2xl font-bold tracking-tight border-b border-[var(--line)] ${
                        active ? "text-[var(--accent-strong)]" : "text-[var(--ink)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Mobile Fleet Group */}
              <div className="py-3 border-b border-[var(--line)]">
                <span className="block text-2xl font-bold tracking-tight text-[var(--ink)] mb-2">
                  Fleet
                </span>
                <div className="pl-4 flex flex-col gap-2">
                  {FLEET_DROPDOWN.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-base font-semibold text-[var(--ink-soft)] hover:text-[var(--accent-strong)]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            <div className="mt-8 space-y-2 text-sm text-[var(--ink-soft)]">
              <p className="font-semibold text-[var(--ink)]">24x7 Dispatch</p>
              <p>{SITE_CONFIG.primaryPhone}</p>
              <p>{SITE_CONFIG.secondaryPhone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Bar on Mobile Only */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[var(--bg)]/95 backdrop-blur-md border-t border-[var(--line)] px-4 py-2.5 flex items-center gap-2">
        <a
          href={SITE_CONFIG.primaryPhoneHref}
          className="flex-1 min-h-[44px] rounded-[12px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <Phone size={15} strokeWidth={1.5} />
          Call
        </a>
        <a
          href={whatsappLink("Hello AST Solutions, I would like to inquire about a ride.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[44px] rounded-[12px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <MessageCircle size={15} strokeWidth={1.5} />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openInquiry()}
          className="flex-1 min-h-[44px] rounded-[12px] bg-[var(--accent-strong)] text-white text-xs font-semibold flex items-center justify-center"
        >
          Book Now
        </button>
      </div>
    </>
  );
}
