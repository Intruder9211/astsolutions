import nodemailer from "nodemailer";
import { query } from "./db";
import { decryptSecret } from "./crypto";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromEmail: string;
  fromName: string;
  adminEmail: string;
  enableAdmin: boolean;
  enableCustomer: boolean;
}

async function getSmtpConfig(): Promise<SmtpConfig | null> {
  try {
    const res = await query<{
      smtp_host: string;
      smtp_port: number;
      smtp_secure: boolean;
      smtp_user: string;
      smtp_pass: string;
      from_email: string;
      from_name: string;
      admin_notification_email: string;
      enable_admin_email: boolean;
      enable_customer_email: boolean;
    }>("SELECT * FROM email_settings WHERE id = 1");

    const row = res.rows[0];
    const host = row?.smtp_host || process.env.SMTP_HOST || "";
    const user = row?.smtp_user || process.env.SMTP_USER || "";
    const pass = (row?.smtp_pass ? decryptSecret(row.smtp_pass) : "") || process.env.SMTP_PASS || "";

    if (!host || !user || !pass) return null;

    return {
      host,
      port: row?.smtp_port || parseInt(process.env.SMTP_PORT || "587", 10),
      secure: row?.smtp_secure ?? process.env.SMTP_SECURE === "true",
      user,
      pass,
      fromEmail: row?.from_email || process.env.SMTP_FROM_EMAIL || user,
      fromName: row?.from_name || process.env.SMTP_FROM_NAME || "AST Solutions",
      adminEmail: row?.admin_notification_email || process.env.ADMIN_NOTIFICATION_EMAIL || "",
      enableAdmin: row?.enable_admin_email ?? true,
      enableCustomer: row?.enable_customer_email ?? true,
    };
  } catch {
    return null;
  }
}

export async function sendLeadEmails(lead: {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  form_type: string;
  source_page: string;
  submitted_data: Record<string, unknown>;
}) {
  const cfg = await getSmtpConfig();
  if (!cfg) {
    await query(
      `INSERT INTO email_logs (lead_id, recipient_email, email_type, subject, delivery_status, error_message)
       VALUES ($1, $2, 'admin_notification', $3, 'skipped', 'SMTP not configured')`,
      [lead.id, "unconfigured", `New Customer Enquiry Received – AST Solutions – ${lead.customer_name}`]
    );
    return;
  }

  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
  });

  const entriesHtml = Object.entries(lead.submitted_data)
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 10px;border-bottom:1px solid #eee;font-weight:600;">${escapeHtml(
          k
        )}</td><td style="padding:6px 10px;border-bottom:1px solid #eee;">${escapeHtml(
          String(v)
        )}</td></tr>`
    )
    .join("");

  // 1. Admin Notification Email
  if (cfg.enableAdmin && cfg.adminEmail) {
    const subject = `New Customer Enquiry Received – AST Solutions – ${lead.customer_name}`;
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#17212B;">
        <h2 style="color:#C94A1B;">New Customer Enquiry Received</h2>
        <p>Dear AST Solutions Team, you have received a new enquiry (Lead #${lead.id}).</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;">
          <tr><td style="padding:6px 10px;border-bottom:1px solid #eee;font-weight:600;">Name</td><td style="padding:6px 10px;border-bottom:1px solid #eee;">${escapeHtml(lead.customer_name)}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #eee;font-weight:600;">Phone</td><td style="padding:6px 10px;border-bottom:1px solid #eee;">${escapeHtml(lead.customer_phone)}</td></tr>
          ${lead.customer_email ? `<tr><td style="padding:6px 10px;border-bottom:1px solid #eee;font-weight:600;">Email</td><td style="padding:6px 10px;border-bottom:1px solid #eee;">${escapeHtml(lead.customer_email)}</td></tr>` : ""}
          <tr><td style="padding:6px 10px;border-bottom:1px solid #eee;font-weight:600;">Form Type</td><td style="padding:6px 10px;border-bottom:1px solid #eee;">${escapeHtml(lead.form_type)}</td></tr>
          <tr><td style="padding:6px 10px;border-bottom:1px solid #eee;font-weight:600;">Source Page</td><td style="padding:6px 10px;border-bottom:1px solid #eee;">${escapeHtml(lead.source_page)}</td></tr>
          ${entriesHtml}
        </table>
      </div>
    `;
    try {
      await transporter.sendMail({
        from: `"${cfg.fromName}" <${cfg.fromEmail}>`,
        to: cfg.adminEmail,
        subject,
        html,
        text: `New Enquiry #${lead.id} from ${lead.customer_name} (${lead.customer_phone})`,
      });
      await query(
        `INSERT INTO email_logs (lead_id, recipient_email, email_type, subject, delivery_status, sent_at)
         VALUES ($1, $2, 'admin_notification', $3, 'sent', NOW())`,
        [lead.id, cfg.adminEmail, subject]
      );
    } catch (err) {
      await query(
        `INSERT INTO email_logs (lead_id, recipient_email, email_type, subject, delivery_status, error_message)
         VALUES ($1, $2, 'admin_notification', $3, 'failed', $4)`,
        [lead.id, cfg.adminEmail, subject, err instanceof Error ? err.message : "SMTP error"]
      );
    }
  }

  // 2. Customer Confirmation Email
  if (cfg.enableCustomer && lead.customer_email) {
    const subject = "Your Enquiry Has Been Successfully Received – AST Solutions";
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#17212B;">
        <h2 style="color:#C94A1B;">Thank You for Contacting AST Solutions</h2>
        <p>Dear ${escapeHtml(lead.customer_name)},</p>
        <p>We have successfully received your enquiry. Our dispatch team will review your requirements and get in touch with you shortly.</p>
        <p><strong>Reference ID:</strong> #${lead.id}</p>
        <p>Best Regards,<br/>AST Solutions Team</p>
      </div>
    `;
    try {
      await transporter.sendMail({
        from: `"${cfg.fromName}" <${cfg.fromEmail}>`,
        to: lead.customer_email,
        subject,
        html,
        text: `Dear ${lead.customer_name}, we have received your enquiry (#${lead.id}). Our team will contact you shortly.`,
      });
      await query(
        `INSERT INTO email_logs (lead_id, recipient_email, email_type, subject, delivery_status, sent_at)
         VALUES ($1, $2, 'customer_confirmation', $3, 'sent', NOW())`,
        [lead.id, lead.customer_email, subject]
      );
    } catch (err) {
      await query(
        `INSERT INTO email_logs (lead_id, recipient_email, email_type, subject, delivery_status, error_message)
         VALUES ($1, $2, 'customer_confirmation', $3, 'failed', $4)`,
        [lead.id, lead.customer_email, subject, err instanceof Error ? err.message : "SMTP error"]
      );
    }
  }
}
