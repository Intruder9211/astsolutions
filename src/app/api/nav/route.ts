import { NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ items: [] });
  }
  try {
    await ensureDatabaseSchema();
    const res = await query(
      "SELECT label, href FROM nav_items WHERE is_visible = TRUE ORDER BY display_order ASC, id ASC"
    );
    return NextResponse.json({ items: res.rows });
  } catch {
    return NextResponse.json({ items: [] });
  }
}
