/**
 * inquiry-create — step 1 of the quote workflow.
 *
 * Verifies Turnstile, honeypot and timing, applies rate limits, validates the payload
 * against the shared schema, stores the contact and inquiry, and returns signed upload
 * URLs for the declared files plus a finalize token. Idempotent on `idempotencyKey`.
 */
import { inquirySchema, fieldErrors } from "../_shared/schemas.ts";
import { checkManifest, UPLOAD_LIMITS } from "../_shared/files.ts";
import { emailKey, ipKey, signFinalizeToken } from "../_shared/crypto.ts";
import { inquiryConfig } from "../_shared/server/env.ts";
import { clientIp, corsHeaders, HttpError, json, originAllowed, readJson } from "../_shared/server/http.ts";
import { serviceClient, verifyTurnstile } from "../_shared/server/services.ts";
import {
  enqueueEmails,
  findByIdempotencyKey,
  insertAttachments,
  insertInquiry,
  issueUploadGrants,
  loadAttachments,
  loadContact,
  processOutbox,
  upsertContact,
} from "../_shared/server/inquiry.ts";

const MIN_FILL_MS = 4000;
const LIMITS = { ipPerHour: 5, ipPerDay: 20, emailPerDay: 3 };

Deno.serve(async (req) => {
  const cfg = inquiryConfig();
  const origin = req.headers.get("origin");
  const cors = corsHeaders(origin, cfg.allowedOrigins);

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json(405, { error: "Method not allowed." }, cors);
  if (!originAllowed(origin, cfg.allowedOrigins)) return json(403, { error: "Origin not allowed." }, cors);

  try {
    const body = await readJson(req);
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return json(400, { error: "Some fields need attention.", fieldErrors: fieldErrors(parsed.error) }, cors);
    }
    const data = parsed.data;
    const ip = clientIp(req);

    // Bots: answer as if accepted, record nothing.
    if (data.website !== "" || Date.now() - data.startedAt < MIN_FILL_MS) {
      return json(200, { status: "received", reference: "WW-ACCEPTED", inquiryId: null, uploads: [] }, cors);
    }

    const verification = await verifyTurnstile(cfg.turnstileSecret, data.turnstileToken, ip);
    if (!verification.ok) {
      const status = verification.reason === "verification-not-configured" ? 503 : 400;
      return json(status, { error: status === 503 ? "Verification is not configured on this environment." : "Verification failed. Please try again.", fieldErrors: { turnstileToken: "Please complete the verification again." } }, cors);
    }

    const db = serviceClient(cfg);

    // Idempotent replay: same key returns the same inquiry with fresh upload grants.
    const existing = await findByIdempotencyKey(db, data.idempotencyKey);
    if (existing) {
      const attachments = await loadAttachments(db, existing.id);
      const uploads = existing.status === "pending_files" ? await issueUploadGrants(db, cfg, attachments) : [];
      const finalizeToken = await signFinalizeToken(cfg.tokenSecret, existing.id, Date.now() + UPLOAD_LIMITS.uploadUrlTtlSeconds * 1000);
      return json(200, { status: existing.status, reference: existing.reference, inquiryId: existing.id, finalizeToken, uploads }, cors);
    }

    // Rate limits (fixed windows, atomic in Postgres).
    const ipHash = await ipKey(ip, cfg.ipHashSalt);
    const checks = await Promise.all([
      db.rpc("consume_rate_limit", { p_key: ipHash, p_limit: LIMITS.ipPerHour, p_window_seconds: 3600 }),
      db.rpc("consume_rate_limit", { p_key: `${ipHash}:d`, p_limit: LIMITS.ipPerDay, p_window_seconds: 86400 }),
      db.rpc("consume_rate_limit", { p_key: await emailKey(data.email, cfg.ipHashSalt), p_limit: LIMITS.emailPerDay, p_window_seconds: 86400 }),
    ]);
    for (const c of checks) {
      if (c.error) throw new HttpError(500, `rate limit check failed: ${c.error.message}`);
      if (c.data === false) return json(429, { error: "Too many submissions for now. Please try again later or email us directly." }, cors);
    }

    const manifest = checkManifest(data.files);
    if (!manifest.ok) return json(400, { error: manifest.message, fieldErrors: { files: manifest.message } }, cors);

    const contact = await upsertContact(db, data);
    const inquiry = await insertInquiry(db, data, contact, { ipHash, userAgent: req.headers.get("user-agent") ?? "", turnstileVerified: true });
    const attachments = inquiry.status === "pending_files" ? await insertAttachments(db, inquiry, data.files) : [];
    const uploads = await issueUploadGrants(db, cfg, attachments);

    if (inquiry.status === "received") {
      await enqueueEmails(db, cfg, inquiry, await loadContact(db, inquiry.contact_id));
      try {
        await processOutbox(db, cfg, 2);
      } catch (e) {
        console.error("[create] immediate send failed; cron will retry", e);
      }
    }

    const finalizeToken = await signFinalizeToken(cfg.tokenSecret, inquiry.id, Date.now() + UPLOAD_LIMITS.uploadUrlTtlSeconds * 1000);
    return json(200, { status: inquiry.status, reference: inquiry.reference, inquiryId: inquiry.id, finalizeToken, uploads }, cors);
  } catch (e) {
    if (e instanceof HttpError) return json(e.status, { error: e.message, ...e.extra }, cors);
    console.error("[inquiry-create]", e);
    return json(500, { error: "We could not save your inquiry. Please try again in a moment." }, cors);
  }
});
