import { NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ settings: null });
  }
  try {
    await ensureDatabaseSchema();
    const res = await query(
      "SELECT company_name, founder_name, primary_phone, secondary_phone, whatsapp_number, email, head_address, branch_address FROM website_settings WHERE id = 1"
    );
    return NextResponse.json({ settings: res.rows[0] || null });
  } catch {
    return NextResponse.json({ settings: null });
  }
}
