import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await ensureDatabaseSchema();
  const res = await query("SELECT * FROM blogs ORDER BY created_at DESC");
  return NextResponse.json({ blogs: res.rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const b = await req.json();
  await ensureDatabaseSchema();
  const res = await query(
    `INSERT INTO blogs (slug, title, short_description, content, featured_image, author, category, seo_title, seo_description, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
    [
      b.slug,
      b.title,
      b.short_description || "",
      b.content || "",
      b.featured_image || "/images/gallery/46.webp",
      b.author || "AST Solutions",
      b.category || "Group Travel",
      b.seo_title || b.title,
      b.seo_description || b.short_description || "",
      b.status || "published",
    ]
  );
  return NextResponse.json({ blog: res.rows[0] }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const b = await req.json();
  if (!b.id) return NextResponse.json({ error: "Missing blog id" }, { status: 400 });

  await ensureDatabaseSchema();
  const res = await query(
    `UPDATE blogs SET slug=$1, title=$2, short_description=$3, content=$4, featured_image=$5, author=$6, category=$7, seo_title=$8, seo_description=$9, status=$10, updated_at=NOW()
     WHERE id=$11 RETURNING *`,
    [
      b.slug,
      b.title,
      b.short_description || "",
      b.content || "",
      b.featured_image || "/images/gallery/46.webp",
      b.author || "AST Solutions",
      b.category || "Group Travel",
      b.seo_title || "",
      b.seo_description || "",
      b.status || "published",
      b.id,
    ]
  );
  return NextResponse.json({ blog: res.rows[0] });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  await query("DELETE FROM blogs WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
