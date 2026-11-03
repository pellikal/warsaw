import { describe, expect, it } from "vitest";
import { escapeHtml, renderCustomerConfirmation, renderStaffNotification } from "@shared/email/templates.ts";

const brand = { siteUrl: "https://www.warsawwindows.com", companyName: "Warsaw Windows & Preservation", contactEmail: "" };
const rows = [
  { label: "Name", value: "Test <script>alert(1)</script>" },
  { label: "Project address", value: "100 Example Street" },
];

describe("email templates", () => {
  it("renders the customer confirmation with the reference, logo and escaped values", () => {
    const e = renderCustomerConfirmation({ brand, reference: "WW-20261103-ABCD", type: "modern_windows", name: "Test", rows, files: [{ name: "schedule.pdf", status: "uploaded" }, { name: "plan.dwg", status: "missing" }] });
    expect(e.subject).toContain("WW-20261103-ABCD");
    expect(e.html).toContain("/brand/warsaw-logo-black-480.png");
    expect(e.html).toContain("&lt;script&gt;");
    expect(e.html).not.toContain("<script>alert");
    expect(e.html).toContain("not received");
    expect(e.text).toContain("plan.dwg (not received)");
    expect(e.text).toContain("WW-20261103-ABCD");
  });

  it("renders the staff notification with download links and the caution note", () => {
    const e = renderStaffNotification({ brand, reference: "WW-20261103-ABCD", type: "restoration", rows, files: [{ name: "front.jpg", status: "uploaded", downloadUrl: "https://x.supabase.co/signed?token=abc" }], receivedAt: "Tue, 03 Nov 2026 16:00:00 GMT", recordUrl: "https://supabase.com/dashboard/project/x/editor" });
    expect(e.subject).toMatch(/^New window restoration inquiry WW-20261103-ABCD$/);
    expect(e.html).toContain("signed?token=abc");
    expect(e.html).toContain("have not been scanned");
    expect(e.text).toContain("Record: https://supabase.com/dashboard/project/x/editor");
  });

  it("escapes every special character", () => {
    expect(escapeHtml(`&<>"'`)).toBe("&amp;&lt;&gt;&quot;&#39;");
  });
});
