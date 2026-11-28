import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await ensureDatabaseSchema();
  const res = await query("SELECT * FROM pages ORDER BY display_order ASC, id ASC");
  return NextResponse.json({ pages: res.rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const p = await req.json();
  await ensureDatabaseSchema();
  const res = await query(
    `INSERT INTO pages (slug, title, category, short_description, main_heading, subtitle, content, featured_image, seo_title, seo_description, is_published)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
    [
      p.slug,
      p.title,
      p.category || "Route",
      p.short_description || "",
      p.main_heading || p.title,
      p.subtitle || "",
      p.content || "",
      p.featured_image || "/images/city_transfer.jpg",
      p.seo_title || p.title,
      p.seo_description || p.short_description || "",
      p.is_published ?? true,
    ]
  );
  return NextResponse.json({ page: res.rows[0] }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const p = await req.json();
  if (!p.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  const res = await query(
    `UPDATE pages SET slug=$1, title=$2, category=$3, short_description=$4, main_heading=$5, subtitle=$6, content=$7, featured_image=$8, seo_title=$9, seo_description=$10, is_published=$11, updated_at=NOW()
     WHERE id=$12 RETURNING *`,
    [
      p.slug,
      p.title,
      p.category || "Route",
      p.short_description || "",
      p.main_heading || p.title,
      p.subtitle || "",
      p.content || "",
      p.featured_image || "/images/city_transfer.jpg",
      p.seo_title || "",
      p.seo_description || "",
      p.is_published ?? true,
      p.id,
    ]
  );
  return NextResponse.json({ page: res.rows[0] });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  await query("DELETE FROM pages WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
