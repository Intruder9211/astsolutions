import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const type = req.nextUrl.searchParams.get("type");
  await ensureDatabaseSchema();
  const res = type
    ? await query("SELECT * FROM vehicles WHERE type = $1 ORDER BY display_order ASC, id ASC", [type])
    : await query("SELECT * FROM vehicles ORDER BY type ASC, display_order ASC, id ASC");
  return NextResponse.json({ vehicles: res.rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const v = await req.json();
  await ensureDatabaseSchema();
  const res = await query(
    `INSERT INTO vehicles (type, slug, name, category, short_description, seating_capacity, luggage_capacity, price_per_km, image_url, features, is_published)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
    [
      v.type,
      v.slug,
      v.name,
      v.category || "",
      v.short_description || "",
      v.seating_capacity || "",
      v.luggage_capacity || "",
      v.price_per_km || "",
      v.image_url || "/images/gallery/1.webp",
      Array.isArray(v.features) ? v.features : [],
      v.is_published ?? true,
    ]
  );
  return NextResponse.json({ vehicle: res.rows[0] }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const v = await req.json();
  if (!v.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  const res = await query(
    `UPDATE vehicles SET name=$1, slug=$2, category=$3, short_description=$4, seating_capacity=$5, luggage_capacity=$6, price_per_km=$7, image_url=$8, features=$9, is_published=$10, updated_at=NOW()
     WHERE id=$11 RETURNING *`,
    [
      v.name,
      v.slug,
      v.category || "",
      v.short_description || "",
      v.seating_capacity || "",
      v.luggage_capacity || "",
      v.price_per_km || "",
      v.image_url || "/images/gallery/1.webp",
      Array.isArray(v.features) ? v.features : [],
      v.is_published ?? true,
      v.id,
    ]
  );
  return NextResponse.json({ vehicle: res.rows[0] });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  await query("DELETE FROM vehicles WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
