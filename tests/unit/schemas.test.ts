import { describe, expect, it } from "vitest";
import { MANUFACTURERS, fieldErrors, inquirySchema, summarize } from "@shared/schemas.ts";
import { manufacturers as parkedManufacturers } from "@/future/lib/inquiry";

const base = {
  name: "Test Architect",
  email: "Architect@Example.com",
  phone: "212 555 0100",
  company: "Studio",
  consent: true,
  website: "",
  startedAt: 1700000000000,
  idempotencyKey: "123e4567-e89b-42d3-a456-426614174000",
  turnstileToken: "token",
  files: [],
};

describe("inquiry schemas", () => {
  it("offers only Oknoplast and Cypress as manufacturers (client update of 27 Nov 2026)", () => {
    const named = ["No preference yet", "Oknoplast", "Cypress", "Undecided between options"];
    expect([...MANUFACTURERS]).toEqual(named);
    expect([...parkedManufacturers]).toEqual(named);
    const modern = { ...base, type: "modern_windows", projectAddress: "100 Example Street, Brooklyn", projectType: "New multifamily building", windowQuantity: "240", projectStage: "Design development", timeframe: "6 to 12 months" };
    expect(inquirySchema.safeParse({ ...modern, preferredManufacturer: "Oknoplast" }).success).toBe(true);
    const removed = inquirySchema.safeParse({ ...modern, preferredManufacturer: "Aurora" });
    expect(removed.success).toBe(false);
    expect(removed.error?.issues.map((i) => i.path.join("."))).toEqual(["preferredManufacturer"]);
  });

  it("accepts a complete modern windows inquiry and normalises the email", () => {
    const r = inquirySchema.safeParse({
      ...base,
      type: "modern_windows",
      projectAddress: "100 Example Street, Brooklyn",
      projectType: "New multifamily building",
      windowQuantity: "240",
      projectStage: "Design development",
      timeframe: "6 to 12 months",
    });
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.email).toBe("architect@example.com");
      expect(r.data.windowQuantity).toBe(240);
      expect(r.data.type === "modern_windows" && r.data.preferredManufacturer).toBe("No preference yet");
    }
  });

  it("requires a company for modern windows but not for restoration", () => {
    const modern = inquirySchema.safeParse({ ...base, company: "", type: "modern_windows", projectAddress: "100 Example St", projectType: "Other", windowQuantity: 1, projectStage: "Concept or feasibility", timeframe: "Not yet known" });
    expect(modern.success).toBe(false);
    const restoration = inquirySchema.safeParse({ ...base, company: "", type: "restoration", projectAddress: "100 Example St", propertyType: "Brownstone or rowhouse", windowQuantity: 12, existingCondition: "Unknown", historicStatus: "Unknown" });
    expect(restoration.success).toBe(true);
  });

  it("reports one message per field", () => {
    const r = inquirySchema.safeParse({ ...base, name: "", email: "nope", consent: false, type: "historic_replica", projectAddress: "", windowQuantity: 0, landmarkDesignation: "x", existingCondition: "" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const e = fieldErrors(r.error);
      expect(e.name).toBe("Enter your name.");
      expect(e.email).toBe("Enter a valid email address.");
      expect(e.consent).toMatch(/confirm/);
      expect(e.landmarkDesignation).toMatch(/designation/);
      expect(e.windowQuantity).toMatch(/number of windows/);
    }
  });

  it("rejects a filled honeypot, unknown enum values and more than five files", () => {
    const honeypot = inquirySchema.safeParse({ ...base, website: "http://spam", type: "restoration", projectAddress: "100 Example St", propertyType: "Other", windowQuantity: 2, existingCondition: "Unknown", historicStatus: "Unknown" });
    expect(honeypot.success).toBe(false);
    const files = Array.from({ length: 6 }, (_, i) => ({ name: `f${i}.pdf`, size: 10 }));
    const tooMany = inquirySchema.safeParse({ ...base, files, type: "restoration", projectAddress: "100 Example St", propertyType: "Other", windowQuantity: 2, existingCondition: "Unknown", historicStatus: "Unknown" });
    expect(tooMany.success).toBe(false);
  });

  it("summarises business fields only", () => {
    const r = inquirySchema.parse({ ...base, type: "historic_replica", projectAddress: "1 Montague Terrace", landmarkDesignation: "Within a historic district", windowQuantity: 14, existingCondition: "Unknown", architectContact: "", notes: "Rear façade only" });
    const rows = summarize(r);
    const labels = rows.map((x) => x.label);
    expect(labels).toContain("Landmark designation");
    expect(labels).toContain("Notes");
    expect(labels).not.toContain("Architect or consultant");
    expect(JSON.stringify(rows)).not.toContain("token");
  });
});

describe("untouched form fields", () => {
  it("produce the friendly messages, not type errors", () => {
    const r = inquirySchema.safeParse({ ...base, name: "", company: "", role: "", type: "modern_windows", projectAddress: "", projectType: "", windowQuantity: "", projectStage: "", timeframe: "", preferredManufacturer: "No preference yet" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const e = fieldErrors(r.error);
      expect(e.name).toBe("Enter your name.");
      expect(e.windowQuantity).toBe("Enter an approximate number of windows.");
      expect(e.projectType).toBe("Choose a project type.");
      expect(e.role).toBeUndefined();
      expect(JSON.stringify(e)).not.toContain("received undefined");
    }
  });
});
