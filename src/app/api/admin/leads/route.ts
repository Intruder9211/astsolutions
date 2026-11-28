import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await ensureDatabaseSchema();
  const res = await query("SELECT * FROM leads ORDER BY created_at DESC LIMIT 500");
  return NextResponse.json({ leads: res.rows });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, status, admin_notes } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing lead id" }, { status: 400 });

  await ensureDatabaseSchema();
  const res = await query(
    `UPDATE leads SET status = COALESCE($1, status), admin_notes = COALESCE($2, admin_notes), updated_at = NOW()
     WHERE id = $3 RETURNING *`,
    [status ?? null, admin_notes ?? null, id]
  );
  return NextResponse.json({ lead: res.rows[0] });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing lead id" }, { status: 400 });

  await ensureDatabaseSchema();
  await query("DELETE FROM leads WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
