/**
 * inquiry-maintenance — called every 5 minutes by pg_cron (see the migration) and
 * protected by a shared secret header rather than a user JWT.
 *
 * 1. Sends due emails from the outbox with retries and backoff.
 * 2. Finalizes inquiries whose upload session expired with files still pending.
 * 3. Purges stored files past the retention period (ATTACHMENT_RETENTION_DAYS, default 365,
 *    measured from closure) and for spam after 30 days.
 * 4. Clears old rate-limit counters.
 */
import { inquiryConfig } from "../_shared/server/env.ts";
import { json } from "../_shared/server/http.ts";
import { serviceClient } from "../_shared/server/services.ts";
import { cleanupRateLimits, processOutbox, purgeExpiredAttachments, sweepAbandoned } from "../_shared/server/inquiry.ts";

Deno.serve(async (req) => {
  if (req.method !== "POST") return json(405, { error: "Method not allowed." });
  const cfg = inquiryConfig();
  if (!cfg.maintenanceSecret) return json(503, { error: "MAINTENANCE_SECRET is not configured." });
  const provided = req.headers.get("x-maintenance-secret") ?? "";
  if (provided.length !== cfg.maintenanceSecret.length || provided !== cfg.maintenanceSecret) {
    return json(401, { error: "Unauthorized." });
  }

  const db = serviceClient(cfg);
  const report: Record<string, unknown> = { ranAt: new Date().toISOString(), deliveryEnabled: cfg.emailDeliveryEnabled };
  try {
    report.abandonedFinalized = await sweepAbandoned(db, cfg);
    report.outbox = await processOutbox(db, cfg, 25);
    report.purgedFiles = await purgeExpiredAttachments(db, cfg);
    await cleanupRateLimits(db);
    return json(200, report);
  } catch (e) {
    console.error("[inquiry-maintenance]", e);
    return json(500, { ...report, error: (e as Error).message });
  }
});
