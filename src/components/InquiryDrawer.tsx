"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SITE_CONFIG, whatsappLink } from "@/lib/site-config";

const inquirySchema = z.object({
  pickup: z.string().min(2, "Enter pickup city or address"),
  destination: z.string().min(2, "Enter destination"),
  travelDate: z.string().min(1, "Select travel date"),
  hasReturn: z.boolean().optional(),
  returnDate: z.string().optional(),
  passengers: z.string().min(1, "Enter passenger count"),
  vehiclePreference: z.string().min(1, "Select vehicle preference"),
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .regex(/^(\+91[\-\s]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

interface InquiryPrefill {
  pickup?: string;
  destination?: string;
  travelDate?: string;
  passengers?: string;
  vehiclePreference?: string;
}

interface InquiryContextType {
  openInquiry: (prefill?: InquiryPrefill) => void;
  closeInquiry: () => void;
}

const InquiryContext = createContext<InquiryContextType>({
  openInquiry: () => {},
  closeInquiry: () => {},
});

export function useInquiry() {
  return useContext(InquiryContext);
}

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      pickup: "",
      destination: "",
      travelDate: "",
      hasReturn: false,
      returnDate: "",
      passengers: "4",
      vehiclePreference: "Swift Dzire / Sedan",
      name: "",
      email: "",
      phone: "",
    },
  });

  const hasReturn = watch("hasReturn");

  const openInquiry = (prefill?: InquiryPrefill) => {
    setSubmitted(false);
    if (prefill) {
      reset({
        pickup: prefill.pickup || "",
        destination: prefill.destination || "",
        travelDate: prefill.travelDate || "",
        hasReturn: false,
        returnDate: "",
        passengers: prefill.passengers || "4",
        vehiclePreference: prefill.vehiclePreference || "Swift Dzire / Sedan",
        name: "",
        email: "",
        phone: "",
      });
    }
    setIsOpen(true);
  };

  const closeInquiry = () => setIsOpen(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  const onSubmit = async (data: InquiryFormData) => {
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: data.name,
          customer_email: data.email,
          customer_phone: data.phone,
          form_type: "Inquiry Drawer",
          source_page: typeof window !== "undefined" ? window.location.pathname : "/",
          submitted_data: {
            pickup: data.pickup,
            destination: data.destination,
            travelDate: data.travelDate,
            returnDate: data.hasReturn ? data.returnDate : undefined,
            passengers: data.passengers,
            vehiclePreference: data.vehiclePreference,
          },
        }),
      });
    } catch {
      // Non-blocking: still proceed to WhatsApp handoff
    }

    const lines = [
      `Hello AST Solutions, I would like to request a quote (Inquiry):`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Pickup: ${data.pickup}`,
      `Destination: ${data.destination}`,
      `Travel Date: ${data.travelDate}`,
      data.hasReturn && data.returnDate ? `Return Date: ${data.returnDate}` : null,
      `Passengers: ${data.passengers}`,
      `Vehicle: ${data.vehiclePreference}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappLink(lines);
    setLastWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <InquiryContext.Provider value={{ openInquiry, closeInquiry }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-end" role="dialog" aria-modal="true" aria-label="Travel Inquiry">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeInquiry}
              className="fixed inset-0 bg-[var(--navy)]/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: "100%", opacity: 0.5 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.5 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-lg h-full bg-[var(--bg)] text-[var(--ink)] shadow-2xl border-l border-[var(--line)] flex flex-col overflow-y-auto"
            >
              <div className="sticky top-0 z-10 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--line)] px-6 py-5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                    24x7 Inquiry Desk
                  </span>
                  <h2 className="text-xl font-bold text-[var(--ink)]">Request a Travel Quote</h2>
                </div>
                <button
                  type="button"
                  onClick={closeInquiry}
                  aria-label="Close inquiry drawer"
                  className="w-11 h-11 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--bg-alt)] transition-colors"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-6 flex-1">
                {submitted ? (
                  <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[var(--accent-tint)] text-[var(--accent-strong)] flex items-center justify-center mx-auto">
                      <CheckCircle2 size={24} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-bold">Opening WhatsApp</h3>
                    <p className="text-sm text-[var(--ink-soft)]">
                      Opening WhatsApp, we will confirm availability and fare with you. This is an inquiry only.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                      {lastWhatsappUrl && (
                        <a
                          href={lastWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] bg-[var(--accent-strong)] text-white text-sm font-semibold"
                        >
                          <MessageCircle size={16} strokeWidth={1.5} />
                          Open WhatsApp
                        </a>
                      )}
                      <a
                        href={SITE_CONFIG.primaryPhoneHref}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border border-[var(--ink)]/20 text-sm font-semibold hover:bg-[var(--ink)] hover:text-white transition-colors"
                      >
                        <Phone size={16} strokeWidth={1.5} />
                        Call {SITE_CONFIG.primaryPhone}
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <p className="text-xs text-[var(--ink-soft)] bg-[var(--bg-alt)] px-3.5 py-2.5 rounded-[8px]">
                      Submit your trip details to receive a custom fare quote. Inquiries only — no instant payment required.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">Pickup Location *</label>
                        <input
                          {...register("pickup")}
                          placeholder="e.g. Delhi Airport / Noida"
                          className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                        />
                        {errors.pickup && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.pickup.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">Destination *</label>
                        <input
                          {...register("destination")}
                          placeholder="e.g. Jaipur / Manali"
                          className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                        />
                        {errors.destination && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.destination.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">Travel Date *</label>
                        <input
                          type="date"
                          {...register("travelDate")}
                          className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                        />
                        {errors.travelDate && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.travelDate.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">Passengers *</label>
                        <input
                          type="number"
                          min={1}
                          max={50}
                          {...register("passengers")}
                          className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                        />
                        {errors.passengers && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.passengers.message}</p>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        id="hasReturn"
                        type="checkbox"
                        {...register("hasReturn")}
                        className="w-4 h-4 accent-[var(--accent-strong)]"
                      />
                      <label htmlFor="hasReturn" className="text-xs font-medium text-[var(--ink-soft)]">
                        Add return date (round trip)
                      </label>
                    </div>

                    {hasReturn && (
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">Return Date</label>
                        <input
                          type="date"
                          {...register("returnDate")}
                          className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Vehicle Preference *</label>
                      <select
                        {...register("vehiclePreference")}
                        className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                      >
                        <option value="Swift Dzire / Sedan">Swift Dzire / Etios (4 Pax)</option>
                        <option value="Ertiga (6 Pax)">Ertiga (6 Pax)</option>
                        <option value="Innova Crysta (7 Pax)">Innova Crysta / Classic (7 Pax)</option>
                        <option value="9 Seater Maharaja Tempo Traveller">9 Seater Maharaja Tempo Traveller</option>
                        <option value="12 Seater Tempo Traveller">12 Seater Tempo Traveller</option>
                        <option value="16 Seater AC Tempo Traveller">16 Seater AC Tempo Traveller</option>
                        <option value="20-26 Seater Tempo Traveller">20-26 Seater Tempo Traveller</option>
                        <option value="Force Urbania (10-17 Seater)">Force Urbania (10-17 Seater)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">Your Name *</label>
                        <input
                          {...register("name")}
                          placeholder="Full name"
                          className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                        />
                        {errors.name && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">Mobile Number *</label>
                        <input
                          type="tel"
                          {...register("phone")}
                          placeholder="10-digit mobile"
                          className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                        />
                        {errors.phone && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        {...register("email")}
                        placeholder="you@example.com"
                        className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-sm"
                      />
                      {errors.email && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.email.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full min-h-[48px] rounded-[14px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageCircle size={18} strokeWidth={1.5} />
                      Send Inquiry on WhatsApp
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </InquiryContext.Provider>
  );
}
