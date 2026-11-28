import { describe, expect, it } from "vitest";
import {
  INQUIRY_SERVICES,
  formspreeErrorMessage,
  formspreePayload,
  inquiryHref,
  isConfirmedFormspreeSuccess,
  isServiceSlug,
  validateInquiry,
} from "@/lib/general-inquiry";

const valid = { name: "Ada Lovelace", email: "ada@example.com", phone: "(516) 661-0183", service: "historic-replicas" };

describe("general inquiry validation (brief §9)", () => {
  it("accepts the four required fields and defaults the optional ones", () => {
    const r = validateInquiry(valid);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data).toMatchObject({ ...valid, company: "", location: "", message: "" });
  });

  it("requires full name, email, phone and service, with one message each", () => {
    const r = validateInquiry({ name: "", email: "", phone: "", service: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "name", "phone", "service"]);
  });

  it("trims whitespace before validating", () => {
    const r = validateInquiry({ ...valid, name: "  Ada  ", email: " ada@example.com " });
    expect(r.ok && r.data.name).toBe("Ada");
  });

  it.each(["516-661-0183", "516.661.0183", "+1 516 661 0183", "(516) 661 0183 ext 12"])("accepts phone %s", (phone) => {
    expect(validateInquiry({ ...valid, phone }).ok).toBe(true);
  });

  it.each(["661-0183", "call me", "5166610183516610183"])("rejects phone %s", (phone) => {
    const r = validateInquiry({ ...valid, phone });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.phone).toBeTruthy();
  });

  it("rejects an invalid email and an unknown service", () => {
    const r = validateInquiry({ ...valid, email: "not-an-email", service: "showroom" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "service"]);
  });

  it("limits the optional description length", () => {
    expect(validateInquiry({ ...valid, message: "x".repeat(5001) }).ok).toBe(false);
  });
});

describe("services and links", () => {
  it("offers exactly the five services in the brief", () => {
    expect(INQUIRY_SERVICES.map((s) => s.label)).toEqual([
      "Modern / Commercial Windows",
      "Historic Window Replicas",
      "Historic Window Restoration",
      "Architectural / Professional Inquiry",
      "General Inquiry",
    ]);
  });

  it("builds preselection links and recognises slugs", () => {
    expect(inquiryHref("window-restoration")).toBe("/contact/?service=window-restoration#inquiry");
    expect(inquiryHref()).toBe("/contact/#inquiry");
    expect(isServiceSlug("professional")).toBe(true);
    expect(isServiceSlug("resources")).toBe(false);
    expect(isServiceSlug(null)).toBe(false);
  });
});

describe("Formspree payload and confirmation", () => {
  it("sends readable labels, the honeypot and a subject", () => {
    const r = validateInquiry({ ...valid, company: "Acme" });
    if (!r.ok) throw new Error("expected valid");
    const p = formspreePayload(r.data, "", "/contact/");
    expect(p).toMatchObject({
      name: "Ada Lovelace",
      service: "Historic Window Replicas",
      company: "Acme",
      project_location: "—",
      submitted_from: "/contact/",
      _gotcha: "",
    });
    expect(p._subject).toContain("Historic Window Replicas");
  });

  it("treats only 2xx with { ok: true } as success", () => {
    expect(isConfirmedFormspreeSuccess(200, { ok: true, next: "/thanks" })).toBe(true);
    expect(isConfirmedFormspreeSuccess(200, {})).toBe(false);
    expect(isConfirmedFormspreeSuccess(200, null)).toBe(false);
    expect(isConfirmedFormspreeSuccess(200, { ok: "true" })).toBe(false);
    expect(isConfirmedFormspreeSuccess(422, { ok: true })).toBe(false);
    expect(isConfirmedFormspreeSuccess(500, null)).toBe(false);
  });

  it("explains Formspree errors, with a fallback", () => {
    expect(formspreeErrorMessage({ errors: [{ field: "email", message: "should be an email" }] })).toBe("Your inquiry was not sent. Email address: should be an email.");
    expect(formspreeErrorMessage({ errors: [{ message: "form is disabled" }] })).toBe("Your inquiry was not sent. Form is disabled.");
    expect(formspreeErrorMessage(null)).toMatch(/could not be sent/);
  });
});
