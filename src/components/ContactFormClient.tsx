"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";

const contactSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .regex(/^(\+91[\-\s]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  vehicleType: z.string().min(1, "Select a vehicle type"),
  pickup: z.string().optional(),
  destination: z.string().optional(),
  travelDate: z.string().optional(),
  passengers: z.string().optional(),
  message: z.string().min(5, "Please enter a brief message"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactFormClient() {
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      vehicleType: "Tempo Traveller (9-26 Seater)",
      pickup: "",
      destination: "",
      travelDate: "",
      passengers: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: `${data.firstName} ${data.lastName}`.trim(),
          customer_email: data.email,
          customer_phone: data.phone,
          form_type: "Contact Form",
          source_page: "/contact",
          submitted_data: {
            vehicleType: data.vehicleType,
            pickup: data.pickup,
            destination: data.destination,
            travelDate: data.travelDate,
            passengers: data.passengers,
            message: data.message,
          },
        }),
      });
    } catch {
      // Non-blocking: still proceed to WhatsApp handoff
    }

    const text = [
      `Hello AST Solutions, new Contact Inquiry:`,
      `Name: ${data.firstName} ${data.lastName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Vehicle: ${data.vehicleType}`,
      data.pickup ? `Pickup: ${data.pickup}` : null,
      data.destination ? `Destination: ${data.destination}` : null,
      data.travelDate ? `Date: ${data.travelDate}` : null,
      data.passengers ? `Passengers: ${data.passengers}` : null,
      `Message: ${data.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappLink(text);
    setLastWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[var(--accent-tint)] text-[var(--accent-strong)] flex items-center justify-center mx-auto">
          <CheckCircle2 size={24} strokeWidth={1.5} />
        </div>
        <h3 className="text-xl font-bold">Opening WhatsApp</h3>
        <p className="text-sm text-[var(--ink-soft)]">
          Opening WhatsApp, we will confirm availability and fare with you. This is an inquiry only.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {lastWhatsappUrl && (
            <a
              href={lastWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[12px] bg-[var(--accent-strong)] text-white text-sm font-semibold"
            >
              <MessageCircle size={16} strokeWidth={1.5} />
              Open WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              reset();
            }}
            className="min-h-[44px] px-6 py-2.5 rounded-[12px] border border-[var(--line)] text-sm font-semibold cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 md:p-8 shadow-[0_1px_2px_rgba(23,33,43,.06),0_12px_32px_-12px_rgba(23,33,43,.18)] space-y-4"
    >
      <h2 className="text-2xl font-bold">Send an Inquiry</h2>
      <p className="text-xs text-[var(--ink-soft)]">
        24/7 support available. We typically respond within 24 hours (or immediately on WhatsApp).
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1.5">First Name *</label>
          <input
            {...register("firstName")}
            className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
          {errors.firstName && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.firstName.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Last Name *</label>
          <input
            {...register("lastName")}
            className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
          {errors.lastName && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.lastName.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1.5">Email *</label>
          <input
            type="email"
            {...register("email")}
            className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
          {errors.email && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Phone *</label>
          <input
            type="tel"
            {...register("phone")}
            placeholder="10-digit mobile"
            className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
          {errors.phone && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1.5">Vehicle Type *</label>
        <select
          {...register("vehicleType")}
          className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
        >
          <option value="Sedan (Swift Dzire / Etios)">Sedan (Swift Dzire / Etios)</option>
          <option value="MUV / SUV (Ertiga / Innova Crysta)">MUV / SUV (Ertiga / Innova Crysta)</option>
          <option value="Tempo Traveller (9-26 Seater)">Tempo Traveller (9-26 Seater)</option>
          <option value="Force Urbania (10-17 Seater)">Force Urbania (10-17 Seater)</option>
          <option value="Corporate / Wedding Fleet">Corporate / Wedding Fleet</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1.5">Pickup (Optional)</label>
          <input
            {...register("pickup")}
            placeholder="City or airport"
            className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Destination (Optional)</label>
          <input
            {...register("destination")}
            placeholder="City or route"
            className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1.5">Travel Date (Optional)</label>
          <input
            type="date"
            {...register("travelDate")}
            className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Passengers (Optional)</label>
          <input
            type="number"
            min={1}
            {...register("passengers")}
            className="w-full min-h-[44px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1.5">Message *</label>
        <textarea
          rows={4}
          {...register("message")}
          placeholder="Tell us about your trip requirements…"
          className="w-full p-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
        />
        {errors.message && <p className="text-xs text-[var(--accent-strong)] mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[48px] rounded-[14px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <MessageCircle size={18} strokeWidth={1.5} />
        Send Inquiry via WhatsApp
      </button>
    </form>
  );
}
