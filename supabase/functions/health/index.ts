/**
 * health — a read-only check that the database is reachable, for uptime monitoring.
 * Deliberately NOT scheduled from anywhere in this repository: a keepalive ping is not a
 * substitute for a database plan that does not pause (see docs/DEPLOYMENT.md).
 */
import { inquiryConfig } from "../_shared/server/env.ts";
import { json } from "../_shared/server/http.ts";
import { serviceClient } from "../_shared/server/services.ts";

Deno.serve(async (req) => {
  if (req.method !== "GET") return json(405, { error: "Method not allowed." });
  try {
    const cfg = inquiryConfig();
    const db = serviceClient(cfg);
    const { error } = await db.from("inquiries").select("id", { count: "exact", head: true });
    if (error) return json(503, { ok: false, db: false, error: error.message });
    return json(200, { ok: true, db: true, deliveryEnabled: cfg.emailDeliveryEnabled, at: new Date().toISOString() });
  } catch (e) {
    return json(503, { ok: false, error: (e as Error).message });
  }
});
