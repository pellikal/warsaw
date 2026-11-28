/**
 * Public runtime configuration, baked in at build time from NEXT_PUBLIC_* variables.
 * Everything here is safe to ship to the browser. Secrets never appear in this file,
 * and no credential is invented: an unset value switches the feature off.
 *
 * Production domain: warsawwp.com (the client's domain, already serving the coming-soon
 * page). Override with NEXT_PUBLIC_SITE_URL for any other origin.
 */
const FORMSPREE_ENDPOINT_PATTERN = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/;

function formspreeEndpoint() {
  const endpoint = (process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "").trim().replace(/\/+$/, "");
  if (endpoint) return FORMSPREE_ENDPOINT_PATTERN.test(endpoint) ? endpoint : "";
  // Backward compatibility with the earlier variable, which held only the form id.
  const id = (process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "").trim();
  return /^[A-Za-z0-9]+$/.test(id) ? `https://formspree.io/f/${id}` : "";
}

export const publicConfig = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://warsawwp.com").trim().replace(/\/+$/, ""),
  /** Search Console HTML-tag verification token (the content="" value only). */
  googleSiteVerification: (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "").trim(),
};

/** The general inquiry form (brief §9). Unconfigured → the form shows, but asks visitors to call instead of sending. */
export const formConfig = {
  endpoint: formspreeEndpoint(),
  get configured() {
    return this.endpoint !== "";
  },
};
