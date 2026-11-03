/**
 * inquiry-finalize — step 3 of the quote workflow.
 *
 * With a valid finalize token, confirms which declared files actually reached Storage,
 * marks the inquiry received, queues the emails and attempts delivery. The response is
 * the state the browser shows as success. `action: "retry-uploads"` re-issues upload
 * grants for files that did not arrive, so the user can try again without re-submitting.
 */
import { z } from "zod";
import { verifyFinalizeToken } from "../_shared/crypto.ts";
import { inquiryConfig } from "../_shared/server/env.ts";
import { corsHeaders, HttpError, json, originAllowed, readJson } from "../_shared/server/http.ts";
import { serviceClient } from "../_shared/server/services.ts";
import { finalizeInquiry, issueUploadGrants, loadAttachments, loadInquiry } from "../_shared/server/inquiry.ts";

const bodySchema = z.object({
  inquiryId: z.string().uuid(),
  finalizeToken: z.string().min(10).max(300),
  action: z.enum(["finalize", "retry-uploads"]).default("finalize"),
});

Deno.serve(async (req) => {
  const cfg = inquiryConfig();
  const origin = req.headers.get("origin");
  const cors = corsHeaders(origin, cfg.allowedOrigins);

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json(405, { error: "Method not allowed." }, cors);
  if (!originAllowed(origin, cfg.allowedOrigins)) return json(403, { error: "Origin not allowed." }, cors);

  try {
    const parsed = bodySchema.safeParse(await readJson(req));
    if (!parsed.success) return json(400, { error: "Invalid request." }, cors);
    const { inquiryId, finalizeToken, action } = parsed.data;

    if (!(await verifyFinalizeToken(cfg.tokenSecret, finalizeToken, inquiryId))) {
      return json(403, { error: "This upload session has expired. Your inquiry is still saved; reply to the confirmation email with any missing files." }, cors);
    }

    const db = serviceClient(cfg);
    const inquiry = await loadInquiry(db, inquiryId);
    if (!inquiry) return json(404, { error: "Inquiry not found." }, cors);

    if (action === "retry-uploads") {
      const attachments = await loadAttachments(db, inquiryId);
      const uploads = await issueUploadGrants(db, cfg, attachments.filter((a) => a.status === "missing" || a.status === "expected"));
      return json(200, { status: inquiry.status, reference: inquiry.reference, inquiryId, uploads }, cors);
    }

    const attachments = await finalizeInquiry(db, cfg, inquiry);
    return json(
      200,
      {
        status: "received",
        reference: inquiry.reference,
        inquiryId,
        files: attachments.map((a) => ({ attachmentId: a.id, name: a.original_filename, status: a.status })),
      },
      cors,
    );
  } catch (e) {
    if (e instanceof HttpError) return json(e.status, { error: e.message, ...e.extra }, cors);
    console.error("[inquiry-finalize]", e);
    return json(500, { error: "We could not confirm your files. Your inquiry is saved; we will follow up by email." }, cors);
  }
});
