/**
 * Google Analytics 4 with consent, written without any third-party package.
 *
 * Rules this module enforces:
 * - Nothing loads unless NEXT_PUBLIC_GA_MEASUREMENT_ID is set to a valid "G-…" id.
 *   No id is invented; an empty or malformed value disables analytics entirely.
 * - gtag.js is only requested after the visitor accepts analytics cookies.
 *   Before that (and after a refusal) no Google request is made and no event is sent.
 * - Advertising storage is always denied (Consent Mode v2); only analytics_storage
 *   follows the visitor's choice. An advertising provider can be added later.
 * - Conversion events are de-duplicated: a lead fires once per confirmed submission id,
 *   and the click listener is attached once per page load.
 */

export type ConsentChoice = "granted" | "denied";

const GA_ID_PATTERN = /^G-[A-Z0-9]{4,}$/;
const rawId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "").trim();

export const analyticsConfig = {
  measurementId: GA_ID_PATTERN.test(rawId) ? rawId : "",
  /** Stored per browser; bump the suffix if the consent wording changes materially. */
  storageKey: "warsaw-analytics-consent-v1",
};

export const analyticsEnabled = analyticsConfig.measurementId !== "";

/** Event names sent to GA4. `generate_lead` is GA4's recommended lead event. */
export const EVENTS = {
  lead: "generate_lead",
  phoneClick: "phone_click",
  emailClick: "email_click",
  quoteCta: "quote_cta_click",
} as const;

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag; __warsawGaLoaded?: boolean; __warsawClicksBound?: boolean } & Record<string, unknown>;

/** Google's documented per-property kill switch: when true, gtag.js sends nothing. */
const disableFlag = () => `ga-disable-${analyticsConfig.measurementId}`;

function win(): AnalyticsWindow | null {
  return typeof window === "undefined" ? null : (window as unknown as AnalyticsWindow);
}

export function readConsent(): ConsentChoice | null {
  try {
    const v = window.localStorage.getItem(analyticsConfig.storageKey);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(analyticsConfig.storageKey, choice);
  } catch {
    /* storage blocked: the choice applies to this page view only */
  }
}

function hasConsent() {
  return readConsent() === "granted";
}

/** Load gtag.js once, after consent. Safe to call repeatedly. */
export function loadAnalytics() {
  const w = win();
  if (!w || !analyticsEnabled || !hasConsent()) return;
  w[disableFlag()] = false; // re-accepting after a refusal in the same visit
  if (w.__warsawGaLoaded) {
    w.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }
  w.__warsawGaLoaded = true;

  w.dataLayer = w.dataLayer || [];
  // gtag must push the `arguments` object itself, as Google's snippet does.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  w.gtag("js", new Date());
  w.gtag("config", analyticsConfig.measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsConfig.measurementId)}`;
  document.head.appendChild(s);
}

/** Withdraw consent: switch GA off for the rest of the visit and clear its first-party cookies. */
export function revokeAnalytics() {
  const w = win();
  if (!w) return;
  if (analyticsEnabled) w[disableFlag()] = true;
  w.gtag?.("consent", "update", { analytics_storage: "denied" });
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", host, parts.length > 1 ? `.${parts.slice(-2).join(".")}` : ""];
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0]?.trim();
    if (!name || !(name === "_ga" || name.startsWith("_ga_") || name === "_gid")) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

/** Send an event if, and only if, analytics is configured, consented and loaded. */
export function track(event: string, params: Record<string, string | number> = {}) {
  const w = win();
  if (!w || !analyticsEnabled || !hasConsent() || typeof w.gtag !== "function") return false;
  w.gtag("event", event, params);
  return true;
}

const sentLeads = new Set<string>();

/**
 * Record a confirmed inquiry. Call only after the form service has confirmed delivery.
 * `submissionId` makes the event idempotent: re-renders or double callbacks do not resend it.
 */
export function trackLead(submissionId: string, service: string) {
  if (sentLeads.has(submissionId)) return false;
  sentLeads.add(submissionId);
  return track(EVENTS.lead, { form: "general_inquiry", service });
}

/** Test hook: reset de-duplication state between unit tests. */
export function __resetLeadsForTests() {
  sentLeads.clear();
}

/**
 * One delegated listener for phone, email and quote-CTA clicks. Links opt in by being
 * tel:/mailto: links or by carrying data-track="quote_cta" (plus optional data-track-label).
 */
export function bindClickTracking() {
  const w = win();
  if (!w || w.__warsawClicksBound) return;
  w.__warsawClicksBound = true;
  document.addEventListener(
    "click",
    (e) => {
      const target = e.target as Element | null;
      const a = target?.closest?.("a[href], [data-track]") as HTMLElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const placement = a.getAttribute("data-track-label") ?? a.closest("[data-section]")?.getAttribute("data-section") ?? "";
      if (href.startsWith("tel:")) track(EVENTS.phoneClick, { placement });
      else if (href.startsWith("mailto:")) track(EVENTS.emailClick, { placement });
      else if (a.getAttribute("data-track") === "quote_cta") track(EVENTS.quoteCta, { placement, destination: href });
    },
    { capture: true },
  );
}
