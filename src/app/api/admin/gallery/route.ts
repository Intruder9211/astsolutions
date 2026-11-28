import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await ensureDatabaseSchema();
  const res = await query("SELECT * FROM gallery_images ORDER BY display_order ASC, id DESC");
  return NextResponse.json({ images: res.rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const g = await req.json();
  if (!g.image_url) return NextResponse.json({ error: "Image URL is required" }, { status: 400 });

  await ensureDatabaseSchema();
  const res = await query(
    `INSERT INTO gallery_images (title, description, category, image_url, display_order, is_published)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [
      g.title || "AST Fleet Photo",
      g.description || "",
      g.category || "Fleet",
      g.image_url,
      Number(g.display_order) || 0,
      g.is_published ?? true,
    ]
  );
  return NextResponse.json({ image: res.rows[0] }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const g = await req.json();
  if (!g.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  const res = await query(
    `UPDATE gallery_images SET title=$1, description=$2, category=$3, image_url=$4, display_order=$5, is_published=$6
     WHERE id=$7 RETURNING *`,
    [
      g.title || "AST Fleet Photo",
      g.description || "",
      g.category || "Fleet",
      g.image_url,
      Number(g.display_order) || 0,
      g.is_published ?? true,
      g.id,
    ]
  );
  return NextResponse.json({ image: res.rows[0] });
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureDatabaseSchema();
  await query("DELETE FROM gallery_images WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
