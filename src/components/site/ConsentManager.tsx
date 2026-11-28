"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { analyticsConfig, analyticsEnabled, bindClickTracking, loadAnalytics, readConsent, revokeAnalytics, writeConsent, type ConsentChoice } from "@/lib/analytics";

export const OPEN_CONSENT_EVENT = "warsaw:open-consent";

/**
 * Analytics consent. Renders nothing at all when no GA4 id is configured, so preview
 * builds and launches without analytics show no banner. With an id configured, the
 * banner asks once; "Accept" loads GA4, "Decline" keeps it off. The footer's
 * "Cookie preferences" button reopens it.
 *
 * The banner is part of the static HTML so it paints with the page (a banner that
 * appears after hydration becomes a late "largest contentful paint"). For visitors who
 * have already chosen, ConsentBootScript marks <html data-consent> before first paint
 * and CSS hides the banner; hydration then removes it from the DOM.
 */
export function ConsentManager() {
  const [open, setOpen] = useState(analyticsEnabled);
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bannerRef = useRef<HTMLElement>(null);
  /** Element that reopened the banner (the footer button), to return focus to afterwards. */
  const returnFocus = useRef<HTMLElement | null>(null);

  // While open, reserve space at the foot of the page so the banner never hides the footer.
  useEffect(() => {
    const el = bannerRef.current;
    const root = document.documentElement;
    if (!open || !el) return;
    root.setAttribute("data-consent-open", "");
    const measure = () => root.style.setProperty("--consent-height", `${el.offsetHeight}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.removeAttribute("data-consent-open");
      root.style.removeProperty("--consent-height");
    };
  }, [open]);

  useEffect(() => {
    if (!analyticsEnabled) return;
    const stored = readConsent();
    setChoice(stored);
    if (stored === "granted") loadAnalytics();
    if (stored !== null) setOpen(false);
    // From here React owns visibility; the boot attribute must not hide a reopened banner.
    document.documentElement.removeAttribute("data-consent");
    bindClickTracking();
    const reopen = () => {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
      requestAnimationFrame(() => headingRef.current?.focus());
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!analyticsEnabled || !open) return null;

  function decide(next: ConsentChoice) {
    writeConsent(next);
    setChoice(next);
    setOpen(false);
    if (next === "granted") loadAnalytics();
    else revokeAnalytics();
    // Keep keyboard users in place: back to the control that reopened the banner, otherwise
    // to the start of the main content (never lost on <body>).
    requestAnimationFrame(() => {
      const target = returnFocus.current ?? document.getElementById("main");
      returnFocus.current = null;
      if (!target) return;
      if (target.id === "main" && !target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  return (
    <section
      aria-labelledby="consent-heading"
      data-testid="consent-banner"
      data-consent-banner=""
      ref={bannerRef}
      // Below the header (z-50) and the mobile menu panel (z-40), above page content.
      className="fixed inset-x-0 bottom-0 z-30 border-t border-limestone-deep bg-ivory shadow-[0_-8px_24px_rgba(36,35,31,0.08)]"
    >
      <div className="mx-auto flex w-full max-w-site flex-col gap-3 px-gutter py-4 sm:gap-4 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-[60ch]">
          <h2 id="consent-heading" ref={headingRef} tabIndex={-1} className="font-sans text-sm font-medium text-charcoal">
            Analytics cookies
          </h2>
          <p className="mt-1 text-sm text-body">
            With your permission we use Google Analytics to understand how the site is used and which pages lead to inquiries. No advertising cookies.{" "}
            <Link href="/privacy/#analytics" className="link-rule">
              Privacy policy
            </Link>
            {choice ? <span className="text-mute"> Current choice: {choice === "granted" ? "accepted" : "declined"}.</span> : null}
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          <button type="button" className="btn-secondary px-5 py-3 text-sm" onClick={() => decide("denied")}>
            Decline
          </button>
          <button type="button" className="btn-primary px-5 py-3 text-sm" onClick={() => decide("granted")}>
            Accept analytics
          </button>
        </div>
      </div>
    </section>
  );
}

/**
 * Inline, pre-paint: mark <html> when a choice is already stored so CSS hides the
 * server-rendered banner without a flash. Without JavaScript the banner is hidden too,
 * since analytics cannot load anyway. Renders nothing when analytics is not configured.
 */
export function ConsentBootScript() {
  if (!analyticsEnabled) return null;
  const key = JSON.stringify(analyticsConfig.storageKey);
  const js = `try{var c=localStorage.getItem(${key});if(c==="granted"||c==="denied")document.documentElement.setAttribute("data-consent",c)}catch(e){}`;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: js }} />
      <noscript>
        <style>{"[data-consent-banner]{display:none}"}</style>
      </noscript>
    </>
  );
}

/** Footer control that reopens the banner. Hidden when analytics is not configured. */
export function CookiePreferencesButton({ className }: { className?: string }) {
  if (!analyticsEnabled) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Cookie preferences
    </button>
  );
}
