/** External services used by the Edge Functions: Supabase (service role), Turnstile, Resend. */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { InquiryConfig } from "./env.ts";

export type Service = SupabaseClient;

export function serviceClient(cfg: InquiryConfig): Service {
  return createClient(cfg.supabaseUrl, cfg.serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { "x-client-info": "warsaw-inquiry-functions" } },
  });
}

/** Verifies a Turnstile token with Cloudflare. Fails closed when no secret is configured. */
export async function verifyTurnstile(secret: string, token: string, ip: string): Promise<{ ok: boolean; reason?: string }> {
  if (!secret) return { ok: false, reason: "verification-not-configured" };
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    return data.success ? { ok: true } : { ok: false, reason: (data["error-codes"] ?? []).join(",") || "failed" };
  } catch (e) {
    return { ok: false, reason: `siteverify-unreachable: ${(e as Error).message}` };
  }
}

export type OutgoingEmail = {
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
};

export class SendError extends Error {
  constructor(
    message: string,
    public status: number,
    public retryable: boolean,
  ) {
    super(message);
  }
}

/** Sends one email through Resend's REST API. */
export async function sendWithResend(apiKey: string, email: OutgoingEmail): Promise<{ id: string }> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: email.from,
      to: email.to,
      reply_to: email.replyTo || undefined,
      subject: email.subject,
      html: email.html,
      text: email.text,
      headers: email.headers,
    }),
  });
  if (res.ok) {
    const data = (await res.json()) as { id: string };
    return { id: data.id };
  }
  const detail = await res.text().catch(() => "");
  // 429 and 5xx are worth retrying; 4xx (bad address, unverified domain) are not until config changes.
  const retryable = res.status === 429 || res.status >= 500;
  throw new SendError(`Resend ${res.status}: ${detail.slice(0, 300)}`, res.status, retryable);
}
