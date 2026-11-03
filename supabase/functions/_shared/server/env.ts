/**
 * Environment access for Edge Functions (Deno only). Secrets are set with
 * `supabase secrets set` and are never present in the repository or the browser.
 */

export function requireEnv(name: string): string {
  const v = Deno.env.get(name);
  if (!v) throw new Error(`Missing required environment variable ${name}`);
  return v;
}

export function optionalEnv(name: string, fallback = ""): string {
  return Deno.env.get(name) ?? fallback;
}

export function envFlag(name: string): boolean {
  return (Deno.env.get(name) ?? "").trim().toLowerCase() === "true";
}

export function envList(name: string): string[] {
  return (Deno.env.get(name) ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function envInt(name: string, fallback: number): number {
  const n = Number(Deno.env.get(name));
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

/** Everything the inquiry functions need, resolved once per worker. */
export function inquiryConfig() {
  return {
    supabaseUrl: requireEnv("SUPABASE_URL"),
    serviceRoleKey: requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
    tokenSecret: requireEnv("INQUIRY_TOKEN_SECRET"),
    ipHashSalt: requireEnv("IP_HASH_SALT"),
    turnstileSecret: optionalEnv("TURNSTILE_SECRET_KEY"),
    allowedOrigins: envList("ALLOWED_ORIGINS"),
    siteUrl: optionalEnv("SITE_URL", "https://www.warsawwindows.com").replace(/\/+$/, ""),
    companyName: optionalEnv("COMPANY_NAME", "Warsaw Windows & Preservation"),
    emailDeliveryEnabled: envFlag("EMAIL_DELIVERY_ENABLED"),
    resendApiKey: optionalEnv("RESEND_API_KEY"),
    emailFrom: optionalEnv("EMAIL_FROM"),
    emailReplyTo: optionalEnv("EMAIL_REPLY_TO"),
    staffNotifyEmails: envList("STAFF_NOTIFY_EMAILS"),
    retentionDays: envInt("ATTACHMENT_RETENTION_DAYS", 365),
    maintenanceSecret: optionalEnv("MAINTENANCE_SECRET"),
    bucket: "inquiry-files",
  };
}

export type InquiryConfig = ReturnType<typeof inquiryConfig>;
