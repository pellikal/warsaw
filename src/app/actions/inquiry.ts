"use server";

import { inquirySchema, validateFiles, type InquiryFieldErrors } from "@/lib/inquiry";

export type InquiryState =
  | { status: "idle" }
  | { status: "error"; errors: InquiryFieldErrors; values: Record<string, string> }
  | { status: "success"; reference: string };

const MIN_FILL_MS = 4000;

/**
 * Server-side handling for the developer / contractor inquiry.
 *
 * Spam prevention: a honeypot field (`website`) that people never see, and a
 * minimum time-to-submit check. Both are silent — bots receive a "success"
 * response and nothing is recorded.
 *
 * Delivery: NO email or CRM provider is wired yet. The brief forbids inventing
 * credentials, so a verified inquiry is currently logged on the server and the
 * person is given a reference number. See docs/IMPLEMENTATION_PLAN.md, Stage 5,
 * for the recommended delivery path (transactional email now; CRM later).
 */
export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const values: Record<string, string> = {};
  for (const [key, v] of formData.entries()) {
    if (typeof v === "string") values[key] = v;
  }

  // Honeypot + timing. Silently accept so bots learn nothing.
  const startedAt = Number(values.startedAt ?? 0);
  if (values.website || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "success", reference: makeReference() };
  }

  const parsed = inquirySchema.safeParse(values);
  const errors: InquiryFieldErrors = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof InquiryFieldErrors;
      if (key && !errors[key]) errors[key] = issue.message;
    }
  }

  const files = formData.getAll("files").filter((f): f is File => f instanceof File);
  const fileError = validateFiles(files);
  if (fileError) errors.files = fileError;

  if (!parsed.success || fileError) {
    return { status: "error", errors, values };
  }

  const reference = makeReference();
  const record = {
    reference,
    receivedAt: new Date().toISOString(),
    ...parsed.data,
    attachments: files.filter((f) => f.size > 0).map((f) => ({ name: f.name, size: f.size, type: f.type })),
  };

  // Delivery stub. Replace with the chosen provider in Stage 5.
  if (process.env.INQUIRY_NOTIFY_EMAIL) {
    console.info("[inquiry] would notify", process.env.INQUIRY_NOTIFY_EMAIL, record);
  } else {
    console.info("[inquiry] received (no delivery provider configured)", record);
  }

  return { status: "success", reference };
}

function makeReference() {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `WW-${stamp}-${rand}`;
}
