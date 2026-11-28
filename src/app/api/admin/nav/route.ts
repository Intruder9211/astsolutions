import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await ensureDatabaseSchema();
  const res = await query("SELECT * FROM nav_items ORDER BY display_order ASC, id ASC");
  return NextResponse.json({ items: res.rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const n = await req.json();
  await ensureDatabaseSchema();
  const res = await query(
    `INSERT INTO nav_items (label, href, display_order, is_visible) VALUES ($1, $2, $3, $4) RETURNING *`,
    [n.label, n.href, Number(n.display_order) || 0, n.is_visible ?? true]
  );
  return NextResponse.json({ item: res.rows[0] }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const n = await req.json();
  if (!n.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  const res = await query(
    `UPDATE nav_items SET label=$1, href=$2, display_order=$3, is_visible=$4 WHERE id=$5 RETURNING *`,
    [n.label, n.href, Number(n.display_order) || 0, n.is_visible ?? true, n.id]
  );
  return NextResponse.json({ item: res.rows[0] });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  await query("DELETE FROM nav_items WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
