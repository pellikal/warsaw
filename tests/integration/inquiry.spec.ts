/**
 * Integration suite: the exported site against a REAL local Supabase stack with the
 * Edge Functions served locally (see .github/workflows/integration.yml).
 *
 * Required environment:
 *   BASE_URL                       static site built with NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
 *   SUPABASE_URL                   http://127.0.0.1:54321
 *   SUPABASE_ANON_KEY              from `supabase status`
 *   SUPABASE_SERVICE_ROLE_KEY      from `supabase status` (test-only inspection of rows)
 *   RESEND_API_KEY (optional)      when present, the delivery test sends to delivered@resend.dev
 *
 * These tests are skipped, and reported as skipped, when the stack is not configured.
 */
import { expect, test, type Page } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL ?? "";
const ANON = process.env.SUPABASE_ANON_KEY ?? "";
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
const configured = Boolean(SUPABASE_URL && ANON && SERVICE);

test.skip(!configured, "Local Supabase stack not configured (SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY)");

const admin = () => createClient(SUPABASE_URL, SERVICE, { auth: { persistSession: false } });
const anon = () => createClient(SUPABASE_URL, ANON, { auth: { persistSession: false } });

async function fillModern(page: Page, email: string) {
  await page.getByLabel(/^Name/).fill("Integration Architect");
  await page.getByLabel(/^Company or practice/).fill("Integration Studio");
  await page.getByLabel(/^Email/).fill(email);
  await page.getByLabel(/^Phone/).fill("212 555 0199");
  await page.getByLabel(/^Project address/).fill("100 Integration Street, Queens");
  await page.getByLabel(/^Project type/).selectOption("Multifamily renovation");
  await page.getByLabel(/^Estimated number of windows/).fill("48");
  await page.getByLabel(/^Project stage/).selectOption("Construction documents");
  await page.getByLabel(/^Target installation timeframe/).selectOption("3 to 6 months");
  await page.getByLabel(/^I understand/).check();
}

test.describe("real Supabase stack", () => {
  test("RLS: the anon key can read nothing and cannot upload without a grant", async () => {
    const client = anon();
    const { data, error } = await client.from("inquiries").select("id").limit(1);
    // Either an explicit permission error or an empty result; never rows.
    expect(error?.message ?? "").not.toContain("does not exist");
    expect(data ?? []).toHaveLength(0);
    const upload = await client.storage.from("inquiry-files").upload("rogue/attempt.pdf", new Blob(["%PDF-1.4"]), { contentType: "application/pdf" });
    expect(upload.error).not.toBeNull();
    const list = await client.storage.from("inquiry-files").list("");
    expect(list.data ?? []).toHaveLength(0);
  });

  test("full workflow: inquiry row, contact row, uploaded attachment and queued emails", async ({ page }) => {
    // With a Resend key present, use Resend's test inbox so the delivery test below can verify a send.
    const email = process.env.RESEND_API_KEY ? "delivered@resend.dev" : `integration+${Date.now()}@example.com`;
    await page.goto("/request-a-quote/modern-windows/");
    await fillModern(page, email);
    await page.locator("input[name='files']").setInputFiles({ name: "schedule.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n%integration\n") });
    // Turnstile test site key renders a widget that passes automatically; wait for the token.
    await page.waitForTimeout(4500); // also satisfies the server's minimum fill time
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    const success = page.getByTestId("inquiry-success");
    await expect(success).toContainText(/Reference WW-\d{8}-[A-Z0-9]{4}/, { timeout: 30_000 });
    await expect(success).not.toContainText("Not received");
    const reference = (await success.textContent())!.match(/WW-\d{8}-[A-Z0-9]{4}/)![0];

    const db = admin();
    const { data: inquiry } = await db.from("inquiries").select("*").eq("reference", reference).single();
    expect(inquiry).toMatchObject({ type: "modern_windows", status: "received", window_quantity: 48, turnstile_verified: true });
    expect(inquiry.ip_hash).toMatch(/^ip:[0-9a-f]{32}$/);
    const { data: contact } = await db.from("contacts").select("*").eq("id", inquiry.contact_id).single();
    expect(contact.email).toBe(email);
    const { data: attachments } = await db.from("inquiry_attachments").select("*").eq("inquiry_id", inquiry.id);
    expect(attachments).toHaveLength(1);
    expect(attachments![0]).toMatchObject({ status: "uploaded", mime_type: "application/pdf", original_filename: "schedule.pdf" });
    const { data: objects } = await db.storage.from("inquiry-files").list(attachments![0].storage_path.split("/").slice(0, -1).join("/"));
    expect(objects?.map((o) => o.name)).toContain(attachments![0].storage_path.split("/").pop());
    const { data: outbox } = await db.from("email_outbox").select("kind, status, to_email, last_error").eq("inquiry_id", inquiry.id);
    expect(outbox?.map((o) => o.kind)).toContain("customer_confirmation");
    if (!process.env.RESEND_API_KEY) {
      // Delivery disabled: rows stay pending with the reason recorded, never silently dropped.
      expect(outbox?.every((o) => o.status === "pending")).toBe(true);
    }
  });

  test("rate limit: the fourth submission from one email in a day is refused", async ({ request }) => {
    const email = `ratelimit+${Date.now()}@example.com`;
    const body = (key: string) => ({
      type: "restoration",
      name: "Rate Limit",
      email,
      phone: "2125550100",
      company: "",
      role: "owner",
      projectAddress: "1 Limit Lane",
      propertyType: "Other",
      windowQuantity: 2,
      existingCondition: "Unknown",
      historicStatus: "Unknown",
      notes: "",
      consent: true,
      files: [],
      website: "",
      startedAt: Date.now() - 10_000,
      idempotencyKey: key,
      turnstileToken: "XXXX.DUMMY.TOKEN.XXXX", // accepted by Turnstile's test secret
    });
    const statuses: number[] = [];
    for (let i = 0; i < 4; i++) {
      const res = await request.post(`${SUPABASE_URL}/functions/v1/inquiry-create`, { headers: { apikey: ANON, Authorization: `Bearer ${ANON}` }, data: body(crypto.randomUUID()) });
      statuses.push(res.status());
    }
    expect(statuses.slice(0, 3)).toEqual([200, 200, 200]);
    expect(statuses[3]).toBe(429);
  });

  test("idempotency: replaying the same key returns the same reference, not a second row", async ({ request }) => {
    const key = crypto.randomUUID();
    const body = {
      type: "historic_replica",
      name: "Idem Potent",
      email: `idem+${Date.now()}@example.com`,
      phone: "2125550100",
      company: "",
      role: "architect",
      projectAddress: "2 Replay Row",
      landmarkDesignation: "Unknown",
      windowQuantity: 3,
      existingCondition: "Unknown",
      architectContact: "",
      notes: "",
      consent: true,
      files: [],
      website: "",
      startedAt: Date.now() - 10_000,
      idempotencyKey: key,
      turnstileToken: "XXXX.DUMMY.TOKEN.XXXX",
    };
    const headers = { apikey: ANON, Authorization: `Bearer ${ANON}` };
    const a = await (await request.post(`${SUPABASE_URL}/functions/v1/inquiry-create`, { headers, data: body })).json();
    const b = await (await request.post(`${SUPABASE_URL}/functions/v1/inquiry-create`, { headers, data: body })).json();
    expect(a.reference).toBe(b.reference);
    const { count } = await admin().from("inquiries").select("id", { count: "exact", head: true }).eq("idempotency_key", key);
    expect(count).toBe(1);
  });

  test("finalize rejects a forged token", async ({ request }) => {
    const res = await request.post(`${SUPABASE_URL}/functions/v1/inquiry-finalize`, {
      headers: { apikey: ANON, Authorization: `Bearer ${ANON}` },
      data: { inquiryId: "123e4567-e89b-42d3-a456-426614174000", finalizeToken: "123e4567-e89b-42d3-a456-426614174000.9999999999999.forged", action: "finalize" },
    });
    expect(res.status()).toBe(403);
  });

  test("email delivery through Resend (only when RESEND_API_KEY is provided)", async ({ request }) => {
    test.skip(!process.env.RESEND_API_KEY, "RESEND_API_KEY not provided: delivery not tested, not claimed");
    // The maintenance function sends due outbox rows; with EMAIL_DELIVERY_ENABLED=true and the
    // key set in the functions env, rows for delivered@resend.dev must end up 'sent'.
    const res = await request.post(`${SUPABASE_URL}/functions/v1/inquiry-maintenance`, { headers: { "x-maintenance-secret": process.env.MAINTENANCE_SECRET ?? "" }, data: {} });
    expect(res.status()).toBe(200);
    const { data } = await admin().from("email_outbox").select("status, last_error, to_email").eq("to_email", "delivered@resend.dev");
    expect(data?.length).toBeGreaterThan(0);
    expect(data?.some((r) => r.status === "sent")).toBe(true);
  });
});
