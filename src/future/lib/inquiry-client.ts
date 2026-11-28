/**
 * Browser client for the three-step quote workflow:
 *   1. inquiry-create  → inquiry saved, upload grants issued
 *   2. direct uploads  → each file to its signed URL (retried)
 *   3. inquiry-finalize → files confirmed, emails queued; this is the success signal
 *
 * Network calls retry on transient failures with the same idempotency key, so a retry
 * can never create a duplicate inquiry. Partial upload failure is reported, not hidden.
 */
import { futureConfig } from "./config";
import { UPLOAD_LIMITS, mimeFor, checkManifest, checkMagicBytes } from "@shared/files.ts";
import type { InquiryInput } from "@shared/schemas.ts";

export type UploadGrant = { attachmentId: string; name: string; path: string; token: string; contentType: string };

export type CreateResponse = {
  status: "pending_files" | "received";
  reference: string;
  inquiryId: string | null;
  finalizeToken?: string;
  uploads: UploadGrant[];
};

export type FinalizeResponse = {
  status: "received";
  reference: string;
  inquiryId: string;
  files: { attachmentId: string; name: string; status: "uploaded" | "missing" | "rejected" | "expected" | "purged" }[];
};

export class InquiryError extends Error {
  constructor(
    message: string,
    public status: number,
    public fieldErrors: Record<string, string> = {},
  ) {
    super(message);
  }
}

export type Progress =
  | { phase: "creating" }
  | { phase: "uploading"; file: string; index: number; total: number }
  | { phase: "finalizing" };

export type SubmitResult = {
  reference: string;
  inquiryId: string | null;
  finalizeToken?: string;
  files: { name: string; status: "uploaded" | "missing" }[];
};

const RETRYABLE = new Set([408, 425, 429, 500, 502, 503, 504]);

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function callFunction<T>(name: string, body: unknown, attempts = 3): Promise<T> {
  const url = `${futureConfig.supabaseUrl}/functions/v1/${name}`;
  let lastError: Error = new Error("unknown");
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: futureConfig.supabaseAnonKey,
          Authorization: `Bearer ${futureConfig.supabaseAnonKey}`,
        },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fieldErrors?: Record<string, string> } & T;
      if (res.ok) return data;
      const err = new InquiryError(data.error ?? `Request failed (${res.status}).`, res.status, data.fieldErrors ?? {});
      if (!RETRYABLE.has(res.status) || i === attempts - 1) throw err;
      lastError = err;
    } catch (e) {
      if (e instanceof InquiryError) {
        if (!RETRYABLE.has(e.status) || i === attempts - 1) throw e;
        lastError = e;
      } else {
        lastError = new InquiryError("We could not reach the inquiry service. Check your connection and try again.", 0);
        if (i === attempts - 1) throw lastError;
      }
    }
    await sleep(600 * Math.pow(2, i));
  }
  throw lastError;
}

/** The Supabase client is only needed for uploads, so it is loaded on demand (≈70 kB). */
async function storage() {
  const { createClient } = await import("@supabase/supabase-js");
  return createClient(futureConfig.supabaseUrl, futureConfig.supabaseAnonKey, { auth: { persistSession: false } }).storage;
}

async function uploadOne(grant: UploadGrant, file: File, attempts = 3): Promise<boolean> {
  // Browsers leave the type empty for DWG/DXF; the bucket's allow-list checks the part's
  // Content-Type, so re-wrap the file with the type the server expects for this extension.
  const typed = new File([file], file.name, { type: grant.contentType, lastModified: file.lastModified });
  for (let i = 0; i < attempts; i++) {
    const { error } = await (await storage()).from("inquiry-files").uploadToSignedUrl(grant.path, grant.token, typed, { upsert: false });
    if (!error) return true;
    // "already exists" means an earlier attempt landed after a timeout: treat as success.
    if (/exists|duplicate/i.test(error.message)) return true;
    if (i < attempts - 1) await sleep(800 * Math.pow(2, i));
  }
  return false;
}

async function readHeader(file: File): Promise<Uint8Array> {
  const buf = await file.slice(0, 8).arrayBuffer();
  return new Uint8Array(buf);
}

/** Client-side file checks: same rules as the server plus a magic-byte sanity check. */
export async function preflightFiles(files: File[]): Promise<string | null> {
  const manifest = checkManifest(files.map((f) => ({ name: f.name, size: f.size })));
  if (!manifest.ok) return manifest.message;
  for (const f of files) {
    const problem = checkMagicBytes(f.name, await readHeader(f));
    if (problem) return problem;
  }
  return null;
}

export type SubmitOptions = {
  payload: Omit<InquiryInput, "files">;
  files: File[];
  onProgress?: (p: Progress) => void;
};

export async function submitInquiry({ payload, files, onProgress }: SubmitOptions): Promise<SubmitResult> {
  onProgress?.({ phase: "creating" });
  const manifest = files.map((f) => ({ name: f.name, size: f.size, kind: kindFor(f.name) }));
  const created = await callFunction<CreateResponse>("inquiry-create", { ...payload, files: manifest });

  if (created.status === "received" || !created.inquiryId || !created.finalizeToken) {
    // No files declared (or a bot-shaped submission): the server has already finished.
    return { reference: created.reference, inquiryId: created.inquiryId, files: [] };
  }

  const results = await uploadAll(created.uploads, files, onProgress);

  onProgress?.({ phase: "finalizing" });
  const finalized = await callFunction<FinalizeResponse>("inquiry-finalize", { inquiryId: created.inquiryId, finalizeToken: created.finalizeToken, action: "finalize" });
  return {
    reference: finalized.reference,
    inquiryId: finalized.inquiryId,
    finalizeToken: created.finalizeToken,
    files: [
      ...finalized.files.map((f) => ({ name: f.name, status: f.status === "uploaded" ? ("uploaded" as const) : ("missing" as const) })),
      // Anything the server does not know about (should not happen) is reported as missing.
      ...results.filter((r) => !finalized.files.some((f) => f.name === r.name)).map((r) => ({ name: r.name, status: "missing" as const })),
    ],
  };
}

async function uploadAll(grants: UploadGrant[], files: File[], onProgress?: (p: Progress) => void) {
  const results: { name: string; ok: boolean }[] = [];
  for (let i = 0; i < grants.length; i++) {
    const grant = grants[i];
    const file = files.find((f) => f.name === grant.name);
    onProgress?.({ phase: "uploading", file: grant.name, index: i + 1, total: grants.length });
    results.push({ name: grant.name, ok: file ? await uploadOne(grant, file) : false });
  }
  return results;
}

/** Second chance for files that did not arrive, using the same inquiry and token. */
export async function retryMissingUploads(inquiryId: string, finalizeToken: string, files: File[], onProgress?: (p: Progress) => void): Promise<SubmitResult> {
  const grants = await callFunction<{ uploads: UploadGrant[]; reference: string }>("inquiry-finalize", { inquiryId, finalizeToken, action: "retry-uploads" });
  await uploadAll(grants.uploads, files, onProgress);
  onProgress?.({ phase: "finalizing" });
  const finalized = await callFunction<FinalizeResponse>("inquiry-finalize", { inquiryId, finalizeToken, action: "finalize" });
  return {
    reference: finalized.reference,
    inquiryId,
    finalizeToken,
    files: finalized.files.map((f) => ({ name: f.name, status: f.status === "uploaded" ? ("uploaded" as const) : ("missing" as const) })),
  };
}

function kindFor(name: string): "window_schedule" | "drawing" | "photo" | "other" {
  const mime = mimeFor(name) ?? "";
  if (mime.startsWith("image/vnd.d")) return "drawing";
  if (mime.startsWith("image/")) return "photo";
  if (mime.includes("spreadsheet") || mime.includes("excel") || mime === "text/csv") return "window_schedule";
  return "other";
}

export { UPLOAD_LIMITS };
