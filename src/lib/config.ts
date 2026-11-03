/**
 * Public runtime configuration, baked in at build time from NEXT_PUBLIC_* variables.
 * Everything here is safe to ship to the browser: the Supabase anon key can do nothing
 * against tables protected by RLS with no policies, and the Turnstile site key and
 * Formspree form id are designed to be public. Secrets never appear in this file.
 */
export const publicConfig = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.warsawwindows.com").replace(/\/+$/, ""),
  supabaseUrl: (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, ""),
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
  formspreeFormId: process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "",
};

export const inquiryConfigured = Boolean(publicConfig.supabaseUrl && publicConfig.supabaseAnonKey && publicConfig.turnstileSiteKey);
export const contactConfigured = Boolean(publicConfig.formspreeFormId);
