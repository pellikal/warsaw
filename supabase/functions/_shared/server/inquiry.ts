/**
 * Inquiry persistence, upload authorisation, reconciliation and the email outbox.
 * Used by inquiry-create, inquiry-finalize and inquiry-maintenance.
 */
import type { InquiryConfig } from "./env.ts";
import { HttpError } from "./http.ts";
import { SendError, sendWithResend, type Service } from "./services.ts";
import { makeReference } from "../crypto.ts";
import { mimeFor, safeFilename, UPLOAD_LIMITS } from "../files.ts";
import { summarize, type InquiryData, type InquiryType } from "../schemas.ts";
import { renderCustomerConfirmation, renderStaffNotification, type FileRow } from "../email/templates.ts";

export type InquiryRow = {
  id: string;
  reference: string;
  type: InquiryType;
  status: "pending_files" | "received" | "in_review" | "quoted" | "closed" | "spam";
  contact_id: string;
  project_address: string;
  project_type: string | null;
  window_quantity: number | null;
  project_stage: string | null;
  timeframe: string | null;
  preferred_manufacturer: string | null;
  landmark_designation: string | null;
  architect_contact: string | null;
  existing_condition: string | null;
  property_type: string | null;
  historic_status: string | null;
  notes: string | null;
  details: Record<string, unknown>;
  created_at: string;
  received_at: string | null;
  closed_at: string | null;
};

export type AttachmentRow = {
  id: string;
  inquiry_id: string;
  kind: string;
  storage_path: string;
  original_filename: string;
  mime_type: string;
  size_bytes: number;
  status: "expected" | "uploaded" | "missing" | "rejected" | "purged";
  uploaded_at: string | null;
};

export type ContactRow = { id: string; email: string; name: string; company: string | null; phone: string | null; role: string | null };

export type UploadGrant = { attachmentId: string; name: string; path: string; token: string; contentType: string };

export type CreateMeta = { ipHash: string; userAgent: string; turnstileVerified: boolean };

function fail(error: { message: string } | null, what: string): never {
  throw new HttpError(500, `${what}: ${error?.message ?? "unknown error"}`);
}

export async function findByIdempotencyKey(db: Service, key: string): Promise<InquiryRow | null> {
  const { data, error } = await db.from("inquiries").select("*").eq("idempotency_key", key).maybeSingle();
  if (error) fail(error, "idempotency lookup failed");
  return (data as InquiryRow | null) ?? null;
}

export async function upsertContact(db: Service, data: InquiryData): Promise<ContactRow> {
  const { data: row, error } = await db
    .from("contacts")
    .upsert(
      { email: data.email, name: data.name, company: data.company || null, phone: data.phone, role: data.role },
      { onConflict: "email" },
    )
    .select("id, email, name, company, phone, role")
    .single();
  if (error || !row) fail(error, "contact upsert failed");
  return row as ContactRow;
}

function columnsFor(data: InquiryData): Partial<InquiryRow> {
  const common = { project_address: data.projectAddress, window_quantity: data.windowQuantity, notes: data.notes || null };
  switch (data.type) {
    case "modern_windows":
      return {
        ...common,
        project_type: data.projectType,
        project_stage: data.projectStage,
        timeframe: data.timeframe,
        preferred_manufacturer: data.preferredManufacturer,
      };
    case "historic_replica":
      return {
        ...common,
        landmark_designation: data.landmarkDesignation,
        architect_contact: data.architectContact || null,
        existing_condition: data.existingCondition,
      };
    case "restoration":
      return {
        ...common,
        property_type: data.propertyType,
        existing_condition: data.existingCondition,
        historic_status: data.historicStatus,
      };
  }
}

export async function insertInquiry(db: Service, data: InquiryData, contact: ContactRow, meta: CreateMeta): Promise<InquiryRow> {
  const hasFiles = data.files.length > 0;
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: row, error } = await db
      .from("inquiries")
      .insert({
        reference: makeReference(),
        idempotency_key: data.idempotencyKey,
        type: data.type,
        status: hasFiles ? "pending_files" : "received",
        received_at: hasFiles ? null : new Date().toISOString(),
        contact_id: contact.id,
        ...columnsFor(data),
        details: {},
        source_url: data.sourceUrl ?? null,
        user_agent: meta.userAgent.slice(0, 500),
        ip_hash: meta.ipHash,
        turnstile_verified: meta.turnstileVerified,
      })
      .select("*")
      .single();
    if (!error && row) return row as InquiryRow;
    // 23505 = unique violation; retry only when the reference collided.
    if (error?.code === "23505" && /reference/.test(error.message)) continue;
    if (error?.code === "23505" && /idempotency/.test(error.message)) {
      const existing = await findByIdempotencyKey(db, data.idempotencyKey);
      if (existing) return existing;
    }
    fail(error, "inquiry insert failed");
  }
  throw new HttpError(500, "could not allocate a reference number");
}

export function storagePathFor(inquiry: { id: string; created_at: string }, attachmentId: string, originalName: string): string {
  const d = new Date(inquiry.created_at);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${yyyy}/${mm}/${inquiry.id}/${attachmentId}-${safeFilename(originalName)}`;
}

export async function insertAttachments(db: Service, inquiry: InquiryRow, files: InquiryData["files"]): Promise<AttachmentRow[]> {
  if (files.length === 0) return [];
  const rows = files.map((f) => {
    const id = crypto.randomUUID();
    return {
      id,
      inquiry_id: inquiry.id,
      kind: f.kind,
      storage_path: storagePathFor(inquiry, id, f.name),
      original_filename: f.name.slice(0, 255),
      mime_type: mimeFor(f.name) ?? "application/octet-stream",
      size_bytes: f.size,
      status: "expected",
    };
  });
  const { data, error } = await db.from("inquiry_attachments").insert(rows).select("*");
  if (error || !data) fail(error, "attachment insert failed");
  return data as AttachmentRow[];
}

export async function loadAttachments(db: Service, inquiryId: string): Promise<AttachmentRow[]> {
  const { data, error } = await db.from("inquiry_attachments").select("*").eq("inquiry_id", inquiryId).order("created_at");
  if (error) fail(error, "attachment load failed");
  return (data ?? []) as AttachmentRow[];
}

export async function loadInquiry(db: Service, id: string): Promise<InquiryRow | null> {
  const { data, error } = await db.from("inquiries").select("*").eq("id", id).maybeSingle();
  if (error) fail(error, "inquiry load failed");
  return (data as InquiryRow | null) ?? null;
}

export async function loadContact(db: Service, id: string): Promise<ContactRow> {
  const { data, error } = await db.from("contacts").select("id, email, name, company, phone, role").eq("id", id).single();
  if (error || !data) fail(error, "contact load failed");
  return data as ContactRow;
}

/** Issues signed upload URLs for attachments still expected. Paths are ours, never the client's. */
export async function issueUploadGrants(db: Service, cfg: InquiryConfig, attachments: AttachmentRow[]): Promise<UploadGrant[]> {
  const grants: UploadGrant[] = [];
  for (const a of attachments) {
    if (a.status !== "expected" && a.status !== "missing") continue;
    const { data, error } = await db.storage.from(cfg.bucket).createSignedUploadUrl(a.storage_path);
    if (error || !data) fail(error, "could not create upload URL");
    if (a.status === "missing") {
      await db.from("inquiry_attachments").update({ status: "expected" }).eq("id", a.id);
    }
    grants.push({ attachmentId: a.id, name: a.original_filename, path: data.path, token: data.token, contentType: a.mime_type });
  }
  return grants;
}

/** Confirms which expected objects actually exist in Storage and records the outcome. */
export async function reconcileAttachments(db: Service, cfg: InquiryConfig, inquiryId: string): Promise<AttachmentRow[]> {
  const attachments = await loadAttachments(db, inquiryId);
  const pending = attachments.filter((a) => a.status === "expected");
  if (pending.length === 0) return attachments;

  const dir = pending[0].storage_path.split("/").slice(0, -1).join("/");
  const { data: objects, error } = await db.storage.from(cfg.bucket).list(dir, { limit: 100 });
  if (error) fail(error, "storage listing failed");
  const present = new Map((objects ?? []).map((o) => [o.name, o]));

  for (const a of pending) {
    const name = a.storage_path.split("/").pop() as string;
    const obj = present.get(name);
    const size = Number((obj?.metadata as { size?: number } | undefined)?.size ?? -1);
    const ok = !!obj && (size < 0 || size === a.size_bytes);
    const update = ok
      ? { status: "uploaded", uploaded_at: new Date().toISOString() }
      : obj
        ? { status: "rejected" } // exists but size differs from the manifest: treat as not acceptable
        : { status: "missing" };
    const { error: uerr } = await db.from("inquiry_attachments").update(update).eq("id", a.id);
    if (uerr) fail(uerr, "attachment update failed");
    if (obj && !ok) await db.storage.from(cfg.bucket).remove([a.storage_path]);
    a.status = update.status as AttachmentRow["status"];
  }
  return attachments;
}

export async function markReceived(db: Service, inquiryId: string): Promise<void> {
  const { error } = await db
    .from("inquiries")
    .update({ status: "received", received_at: new Date().toISOString() })
    .eq("id", inquiryId)
    .eq("status", "pending_files");
  if (error) fail(error, "inquiry status update failed");
}

// ---------------------------------------------------------------------------
// Email outbox
// ---------------------------------------------------------------------------

type OutboxRow = {
  id: string;
  inquiry_id: string;
  kind: "customer_confirmation" | "staff_notification" | "staff_update";
  to_email: string;
  payload: Record<string, unknown>;
  status: "pending" | "sent" | "failed";
  attempts: number;
};

/**
 * Queues the two emails for an inquiry. Idempotent: the partial unique index means a
 * second call is a no-op. Staff rows are skipped when no address is configured.
 */
export async function enqueueEmails(db: Service, cfg: InquiryConfig, inquiry: InquiryRow, contact: ContactRow): Promise<void> {
  const rows: Omit<OutboxRow, "id" | "status" | "attempts">[] = [
    { inquiry_id: inquiry.id, kind: "customer_confirmation", to_email: contact.email, payload: {} },
  ];
  if (cfg.staffNotifyEmails.length > 0) {
    rows.push({ inquiry_id: inquiry.id, kind: "staff_notification", to_email: cfg.staffNotifyEmails.join(","), payload: {} });
  } else {
    console.warn(`[outbox] STAFF_NOTIFY_EMAILS not configured; no staff notification queued for ${inquiry.reference}`);
  }
  const { error } = await db.from("email_outbox").upsert(rows, { onConflict: "inquiry_id,kind", ignoreDuplicates: true });
  if (error && error.code !== "23505") fail(error, "outbox insert failed");
}

function rowsFromInquiry(inquiry: InquiryRow, contact: ContactRow) {
  // Rebuild the typed data shape from columns so summarize() renders the same rows the user saw.
  const base = {
    name: contact.name,
    email: contact.email,
    phone: contact.phone ?? "",
    company: contact.company ?? "",
    role: (contact.role ?? "other") as InquiryData["role"],
    notes: inquiry.notes ?? "",
    consent: true as const,
    files: [],
    website: "",
    startedAt: 1,
    idempotencyKey: "00000000-0000-0000-0000-000000000000",
    turnstileToken: "-",
    projectAddress: inquiry.project_address,
    windowQuantity: inquiry.window_quantity ?? 0,
  };
  let data: InquiryData;
  switch (inquiry.type) {
    case "modern_windows":
      data = {
        ...base,
        type: "modern_windows",
        projectType: inquiry.project_type as InquiryData extends { projectType: infer T } ? T : never,
        projectStage: inquiry.project_stage as never,
        timeframe: inquiry.timeframe as never,
        preferredManufacturer: (inquiry.preferred_manufacturer ?? "No preference yet") as never,
      } as InquiryData;
      break;
    case "historic_replica":
      data = {
        ...base,
        type: "historic_replica",
        landmarkDesignation: inquiry.landmark_designation as never,
        architectContact: inquiry.architect_contact ?? "",
        existingCondition: inquiry.existing_condition as never,
      } as InquiryData;
      break;
    default:
      data = {
        ...base,
        type: "restoration",
        propertyType: inquiry.property_type as never,
        existingCondition: inquiry.existing_condition as never,
        historicStatus: inquiry.historic_status as never,
      } as InquiryData;
  }
  return summarize(data);
}

async function fileRows(db: Service, cfg: InquiryConfig, inquiryId: string, withLinks: boolean): Promise<FileRow[]> {
  const attachments = await loadAttachments(db, inquiryId);
  const rows: FileRow[] = [];
  for (const a of attachments) {
    if (a.status === "purged" || a.status === "rejected") continue;
    if (a.status !== "uploaded") {
      rows.push({ name: a.original_filename, status: "missing" });
      continue;
    }
    let downloadUrl: string | undefined;
    if (withLinks) {
      const { data } = await db.storage.from(cfg.bucket).createSignedUrl(a.storage_path, 7 * 24 * 3600, { download: a.original_filename });
      downloadUrl = data?.signedUrl;
    }
    rows.push({ name: a.original_filename, status: "uploaded", downloadUrl });
  }
  return rows;
}

function backoffMinutes(attempts: number): number {
  return Math.min(6 * 60, Math.pow(2, attempts)); // 2, 4, 8 … minutes, capped at 6 h
}

/**
 * Sends due outbox rows. Returns counts. Never throws for a single bad email; records
 * the error on the row and schedules a retry (or marks it failed after 8 attempts).
 * When delivery is disabled, rows stay pending untouched (attempts not consumed).
 */
export async function processOutbox(db: Service, cfg: InquiryConfig, limit = 25): Promise<{ sent: number; deferred: number; failed: number }> {
  const result = { sent: 0, deferred: 0, failed: 0 };
  const { data, error } = await db
    .from("email_outbox")
    .select("id, inquiry_id, kind, to_email, payload, status, attempts")
    .eq("status", "pending")
    .lte("next_attempt_at", new Date().toISOString())
    .order("next_attempt_at")
    .limit(limit);
  if (error) fail(error, "outbox read failed");
  const rows = (data ?? []) as OutboxRow[];

  for (const row of rows) {
    if (!cfg.emailDeliveryEnabled || !cfg.resendApiKey || !cfg.emailFrom) {
      await db
        .from("email_outbox")
        .update({ last_error: "delivery disabled (EMAIL_DELIVERY_ENABLED, RESEND_API_KEY and EMAIL_FROM required)", next_attempt_at: new Date(Date.now() + 3600_000).toISOString() })
        .eq("id", row.id);
      result.deferred++;
      continue;
    }
    try {
      const inquiry = await loadInquiry(db, row.inquiry_id);
      if (!inquiry) throw new SendError("inquiry no longer exists", 410, false);
      const contact = await loadContact(db, inquiry.contact_id);
      const brand = { siteUrl: cfg.siteUrl, companyName: cfg.companyName, contactEmail: cfg.emailReplyTo };
      const summary = rowsFromInquiry(inquiry, contact);
      let email;
      if (row.kind === "customer_confirmation") {
        const content = renderCustomerConfirmation({ brand, reference: inquiry.reference, type: inquiry.type, name: contact.name, rows: summary, files: await fileRows(db, cfg, inquiry.id, false) });
        email = { from: cfg.emailFrom, to: [row.to_email], replyTo: cfg.emailReplyTo || undefined, ...content };
      } else {
        const ref = cfg.supabaseUrl.match(/^https:\/\/([a-z0-9-]+)\.supabase\.co/)?.[1];
        const content = renderStaffNotification({
          brand,
          reference: inquiry.reference,
          type: inquiry.type,
          rows: summary,
          files: await fileRows(db, cfg, inquiry.id, true),
          receivedAt: new Date(inquiry.received_at ?? inquiry.created_at).toUTCString(),
          recordUrl: ref ? `https://supabase.com/dashboard/project/${ref}/editor` : undefined,
        });
        email = { from: cfg.emailFrom, to: row.to_email.split(",").map((s) => s.trim()).filter(Boolean), replyTo: contact.email, ...content };
      }
      const { id } = await sendWithResend(cfg.resendApiKey, email);
      await db.from("email_outbox").update({ status: "sent", sent_at: new Date().toISOString(), provider_message_id: id, attempts: row.attempts + 1, last_error: null }).eq("id", row.id);
      result.sent++;
    } catch (e) {
      const err = e as Partial<SendError> & Error;
      const attempts = row.attempts + 1;
      const giveUp = attempts >= 8 || err.retryable === false;
      await db
        .from("email_outbox")
        .update({
          attempts,
          last_error: (err.message ?? String(e)).slice(0, 500),
          status: giveUp ? "failed" : "pending",
          next_attempt_at: new Date(Date.now() + backoffMinutes(attempts) * 60_000).toISOString(),
        })
        .eq("id", row.id);
      if (giveUp) result.failed++;
      else result.deferred++;
      console.error(`[outbox] ${row.kind} for ${row.inquiry_id} attempt ${attempts}: ${err.message}`);
    }
  }
  return result;
}

/** Finalizes one inquiry: reconcile files, mark received, queue emails, try sending now. */
export async function finalizeInquiry(db: Service, cfg: InquiryConfig, inquiry: InquiryRow): Promise<AttachmentRow[]> {
  const attachments = await reconcileAttachments(db, cfg, inquiry.id);
  if (inquiry.status === "pending_files") await markReceived(db, inquiry.id);
  const contact = await loadContact(db, inquiry.contact_id);
  await enqueueEmails(db, cfg, inquiry, contact);
  try {
    await processOutbox(db, cfg, 2);
  } catch (e) {
    console.error("[finalize] immediate send attempt failed; cron will retry", e);
  }
  return attachments;
}

/** Inquiries left in pending_files beyond the upload-URL lifetime are finalized with what arrived. */
export async function sweepAbandoned(db: Service, cfg: InquiryConfig): Promise<number> {
  const cutoff = new Date(Date.now() - UPLOAD_LIMITS.uploadUrlTtlSeconds * 1000).toISOString();
  const { data, error } = await db.from("inquiries").select("*").eq("status", "pending_files").lt("created_at", cutoff).limit(50);
  if (error) fail(error, "sweep query failed");
  let n = 0;
  for (const inquiry of (data ?? []) as InquiryRow[]) {
    await finalizeInquiry(db, cfg, inquiry);
    n++;
  }
  return n;
}

/** Deletes stored files for inquiries closed longer ago than the retention period (and spam after 30 days). */
export async function purgeExpiredAttachments(db: Service, cfg: InquiryConfig): Promise<number> {
  const closedCutoff = new Date(Date.now() - cfg.retentionDays * 86400_000).toISOString();
  const spamCutoff = new Date(Date.now() - 30 * 86400_000).toISOString();
  const { data, error } = await db
    .from("inquiries")
    .select("id, status, closed_at, created_at")
    .or(`and(status.eq.closed,closed_at.lt.${closedCutoff}),and(status.eq.spam,created_at.lt.${spamCutoff})`)
    .limit(50);
  if (error) fail(error, "retention query failed");
  let n = 0;
  for (const inq of data ?? []) {
    const attachments = (await loadAttachments(db, inq.id)).filter((a) => a.status === "uploaded");
    if (attachments.length === 0) continue;
    const { error: rerr } = await db.storage.from(cfg.bucket).remove(attachments.map((a) => a.storage_path));
    if (rerr) {
      console.error("[retention] remove failed", rerr.message);
      continue;
    }
    await db
      .from("inquiry_attachments")
      .update({ status: "purged" })
      .in(
        "id",
        attachments.map((a) => a.id),
      );
    n += attachments.length;
  }
  return n;
}

export async function cleanupRateLimits(db: Service): Promise<void> {
  await db.from("rate_limits").delete().lt("window_start", new Date(Date.now() - 2 * 86400_000).toISOString());
}
