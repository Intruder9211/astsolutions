import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/db";
import { ensureDatabaseSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (
    process.env.CRON_SECRET &&
    authHeader !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, processed: 0 });
  }

  await ensureDatabaseSchema();
  const failed = await query<{ id: number; retry_count: number }>(
    "SELECT id, retry_count FROM email_logs WHERE delivery_status = 'failed' AND retry_count < 3 ORDER BY created_at ASC LIMIT 20"
  );

  for (const row of failed.rows) {
    await query(
      "UPDATE email_logs SET retry_count = retry_count + 1 WHERE id = $1",
      [row.id]
    );
  }

  return NextResponse.json({ ok: true, queuedForRetry: failed.rows.length });
}
