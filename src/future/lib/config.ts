/**
 * PARKED configuration for the Supabase upload workflow (not used by the public site).
 * Restoring the workflow means restoring these NEXT_PUBLIC_* variables in .env.example
 * and the CSP allowances in public/_headers. See src/future/README.md.
 */
export const futureConfig = {
  supabaseUrl: (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, ""),
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
};

export const inquiryConfigured = Boolean(futureConfig.supabaseUrl && futureConfig.supabaseAnonKey && futureConfig.turnstileSiteKey);
