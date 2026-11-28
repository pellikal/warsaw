import { z } from "zod";
import { isServiceSlug, serviceLabel, type InquiryServiceSlug } from "./inquiry-services";

// zod probes `new Function("")` to decide whether to compile validators. The site's CSP
// forbids eval, so the probe would only produce a CSP report; jitless skips it.
z.config({ jitless: true });

export { INQUIRY_SERVICES, inquiryHref, isServiceSlug, serviceLabel, type InquiryServiceSlug } from "./inquiry-services";

/**
 * The single general inquiry form used across the site (brief §9).
 * Delivered by Formspree; nothing is stored by this website.
 */

/** Count digits so "(516) 661-0183", "516.661.0183" and "+1 516 661 0183" are all accepted. */
function digitCount(v: string) {
  return (v.match(/\d/g) ?? []).length;
}

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120, "Keep your name under 120 characters."),
  email: z.string().trim().min(1, "Enter your email address.").email("Enter a valid email address, like name@example.com.").max(200),
  phone: z
    .string()
    .trim()
    .min(1, "Enter a phone number.")
    .max(30, "Enter a phone number of 30 characters or fewer.")
    .regex(/^[+()\d\s.\-ext]+$/i, "Use digits, spaces and + ( ) - only.")
    .refine((v) => digitCount(v) >= 10 && digitCount(v) <= 15, "Enter a full phone number, including area code."),
  service: z.string().refine(isServiceSlug, "Choose the service you are asking about."),
  company: z.string().trim().max(160, "Keep the company name under 160 characters.").optional().default(""),
  location: z.string().trim().max(200, "Keep the location under 200 characters.").optional().default(""),
  message: z.string().trim().max(5000, "Keep the description under 5,000 characters.").optional().default(""),
});

export type InquiryValues = z.input<typeof inquirySchema>;
export type InquiryData = z.output<typeof inquirySchema>;

/** Validate and return either clean data or one message per field. */
export function validateInquiry(values: InquiryValues): { ok: true; data: InquiryData } | { ok: false; errors: Record<string, string> } {
  const parsed = inquirySchema.safeParse(values);
  if (parsed.success) return { ok: true, data: parsed.data };
  const errors: Record<string, string> = {};
  for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
  return { ok: false, errors };
}

/** The JSON body sent to Formspree. Field names become the labels in the delivered email. */
export function formspreePayload(data: InquiryData, honeypot: string, pagePath: string) {
  const label = serviceLabel(data.service as InquiryServiceSlug);
  return {
    name: data.name,
    email: data.email,
    phone: data.phone,
    service: label,
    company: data.company || "—",
    project_location: data.location || "—",
    project_description: data.message || "—",
    submitted_from: pagePath,
    _subject: `Website inquiry: ${label} — ${data.name}`,
    _gotcha: honeypot,
  };
}

/** Formspree confirms success with HTTP 2xx and `{ ok: true }`; anything else is not a success. */
export function isConfirmedFormspreeSuccess(status: number, body: unknown) {
  return status >= 200 && status < 300 && typeof body === "object" && body !== null && (body as { ok?: unknown }).ok === true;
}

const FIELD_LABELS: Record<string, string> = {
  name: "Full name",
  email: "Email address",
  phone: "Phone number",
  service: "Requested service",
  company: "Company name",
  project_location: "Project location",
  project_description: "Project description",
};

/** Turn a Formspree error response into a sentence for the visitor, naming the field. */
export function formspreeErrorMessage(body: unknown) {
  const errors = (body as { errors?: { field?: string; message?: string }[] } | null)?.errors;
  const text = Array.isArray(errors)
    ? errors
        .filter((e) => e?.message)
        .map((e) => {
          const label = e.field ? FIELD_LABELS[e.field] : undefined;
          const msg = String(e.message);
          return label ? `${label}: ${msg}.` : `${msg.charAt(0).toUpperCase()}${msg.slice(1)}.`;
        })
        .join(" ")
    : "";
  return text ? `Your inquiry was not sent. ${text}` : "Your inquiry could not be sent. Please try again, or call us.";
}
