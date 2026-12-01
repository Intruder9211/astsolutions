import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";
import { encryptSecret } from "@/lib/crypto";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await ensureDatabaseSchema();
  const [siteRes, emailRes] = await Promise.all([
    query("SELECT * FROM website_settings WHERE id = 1"),
    query(
      "SELECT id, smtp_host, smtp_port, smtp_secure, smtp_user, (smtp_pass <> '') AS has_smtp_pass, from_email, from_name, admin_notification_email, enable_admin_email, enable_customer_email, updated_at FROM email_settings WHERE id = 1"
    ),
  ]);

  return NextResponse.json({
    website: siteRes.rows[0] || null,
    email: emailRes.rows[0] || null,
  });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  await ensureDatabaseSchema();

  if (body.website) {
    const w = body.website;
    await query(
      `UPDATE website_settings SET company_name=$1, founder_name=$2, primary_phone=$3, secondary_phone=$4, whatsapp_number=$5, email=$6, branch_email=$7, head_address=$8, branch_address=$9, updated_at=NOW()
       WHERE id=1`,
      [
        w.company_name,
        w.founder_name,
        w.primary_phone,
        w.secondary_phone,
        w.whatsapp_number,
        w.email,
        w.branch_email || "",
        w.head_address,
        w.branch_address,
      ]
    );
  }

  if (body.email) {
    const e = body.email;
    if (e.smtp_pass && String(e.smtp_pass).trim() !== "") {
      await query(
        `UPDATE email_settings SET smtp_host=$1, smtp_port=$2, smtp_secure=$3, smtp_user=$4, smtp_pass=$5, from_email=$6, from_name=$7, admin_notification_email=$8, enable_admin_email=$9, enable_customer_email=$10, updated_at=NOW()
         WHERE id=1`,
        [
          e.smtp_host || "",
          Number(e.smtp_port) || 587,
          Boolean(e.smtp_secure),
          e.smtp_user || "",
          encryptSecret(String(e.smtp_pass)),
          e.from_email || "",
          e.from_name || "AST Solutions",
          e.admin_notification_email || "",
          Boolean(e.enable_admin_email),
          Boolean(e.enable_customer_email),
        ]
      );
    } else {
      await query(
        `UPDATE email_settings SET smtp_host=$1, smtp_port=$2, smtp_secure=$3, smtp_user=$4, from_email=$5, from_name=$6, admin_notification_email=$7, enable_admin_email=$8, enable_customer_email=$9, updated_at=NOW()
         WHERE id=1`,
        [
          e.smtp_host || "",
          Number(e.smtp_port) || 587,
          Boolean(e.smtp_secure),
          e.smtp_user || "",
          e.from_email || "",
          e.from_name || "AST Solutions",
          e.admin_notification_email || "",
          Boolean(e.enable_admin_email),
          Boolean(e.enable_customer_email),
        ]
      );
    }
  }

  return NextResponse.json({ ok: true });
}
