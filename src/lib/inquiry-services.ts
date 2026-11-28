/**
 * Inquiry service options and links (brief §9). Kept free of the validation library so
 * navigation, footers and CTAs can import it without loading zod on every page.
 */
export const INQUIRY_SERVICES = [
  { slug: "modern-windows", label: "Modern / Commercial Windows" },
  { slug: "historic-replicas", label: "Historic Window Replicas" },
  { slug: "window-restoration", label: "Historic Window Restoration" },
  { slug: "professional", label: "Architectural / Professional Inquiry" },
  { slug: "general", label: "General Inquiry" },
] as const;

export type InquiryServiceSlug = (typeof INQUIRY_SERVICES)[number]["slug"];

export function isServiceSlug(v: unknown): v is InquiryServiceSlug {
  return typeof v === "string" && INQUIRY_SERVICES.some((s) => s.slug === v);
}

export function serviceLabel(slug: InquiryServiceSlug) {
  return INQUIRY_SERVICES.find((s) => s.slug === slug)!.label;
}

/** Link to the inquiry form with a service preselected. */
export function inquiryHref(service?: InquiryServiceSlug) {
  return service ? `/contact/?service=${service}#inquiry` : "/contact/#inquiry";
}
