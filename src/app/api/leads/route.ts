import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isDatabaseConfigured, query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";
import { sendLeadEmails } from "@/lib/mailer";

const leadSchema = z.object({
  customer_name: z.string().min(2).max(120),
  customer_email: z.string().email().optional().or(z.literal("")),
  customer_phone: z.string().min(7).max(25),
  form_type: z.string().min(2).max(60),
  source_page: z.string().max(200).optional(),
  submitted_data: z.record(z.string(), z.unknown()).optional(),
});

const leadRateLimit = new Map<string, { count: number; resetAt: number }>();

function checkLeadRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = leadRateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    leadRateLimit.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 10) return false;
  entry.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    if (!checkLeadRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many inquiries. Please try again later or call us directly." },
        { status: 429 }
      );
    }
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid inquiry data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (!isDatabaseConfigured()) {
      return NextResponse.json({
        ok: true,
        persisted: false,
        message: "Inquiry received (database not configured; WhatsApp handoff active).",
      });
    }

    await ensureDatabaseSchema();

    const result = await query<{ id: number }>(
      `INSERT INTO leads (customer_name, customer_email, customer_phone, form_type, submitted_data, source_page)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [
        data.customer_name.trim(),
        (data.customer_email || "").trim(),
        data.customer_phone.trim(),
        data.form_type.trim(),
        JSON.stringify(data.submitted_data || {}),
        data.source_page || "/",
      ]
    );

    const leadId = result.rows[0].id;

    // Trigger SMTP emails without blocking response
    sendLeadEmails({
      id: leadId,
      customer_name: data.customer_name.trim(),
      customer_email: (data.customer_email || "").trim(),
      customer_phone: data.customer_phone.trim(),
      form_type: data.form_type.trim(),
      source_page: data.source_page || "/",
      submitted_data: data.submitted_data || {},
    }).catch(() => {});

    return NextResponse.json({ ok: true, persisted: true, leadId }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to process inquiry" }, { status: 500 });
  }
}
