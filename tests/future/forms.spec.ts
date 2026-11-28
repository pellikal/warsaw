import { expect, test, type Page } from "@playwright/test";
import { dwg, exe, mockFormspree, mockSupabase, mockTurnstile, pdf, png } from "./mocks";

async function fillContact(page: Page, company = "Test Studio") {
  await page.getByLabel(/^Name/).fill("Test Architect");
  if (company) await page.getByLabel(/^Company or practice/).fill(company);
  await page.getByLabel(/^Email/).fill("architect@example.com");
  await page.getByLabel(/^Phone/).fill("212 555 0100");
}

async function fillModern(page: Page) {
  await fillContact(page);
  await page.getByLabel(/^Project address/).fill("100 Example Street, Brooklyn");
  await page.getByLabel(/^Project type/).selectOption("New multifamily building");
  await page.getByLabel(/^Estimated number of windows/).fill("240");
  await page.getByLabel(/^Project stage/).selectOption("Design development");
  await page.getByLabel(/^Target installation timeframe/).selectOption("6 to 12 months");
  await page.getByLabel(/^I understand/).check();
}

async function waitForTurnstile(page: Page) {
  // The mocked widget issues a token on the next tick after render.
  await expect(page.getByTestId("turnstile")).toHaveAttribute("data-rendered", "1");
}

test.describe("modern windows workflow", () => {
  test.beforeEach(async ({ page }) => {
    await mockTurnstile(page);
  });

  test("blocks an empty submission with field-level errors and no network call", async ({ page }) => {
    const sb = mockSupabase(page);
    await page.goto("/request-a-quote/modern-windows/");
    await waitForTurnstile(page);
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByRole("alert").first()).toContainText("Some fields need attention");
    await expect(page.getByText("Enter your name.")).toBeVisible();
    await expect(page.getByText("Choose a project type.")).toBeVisible();
    await expect(page.getByText("Please confirm you have read")).toBeVisible();
    await expect(page.getByLabel(/^Name/)).toHaveAttribute("aria-invalid", "true");
    expect(sb.createRequests).toHaveLength(0);
  });

  test("rejects a disallowed file type before anything is sent", async ({ page }) => {
    const sb = mockSupabase(page);
    await page.goto("/request-a-quote/modern-windows/");
    await waitForTurnstile(page);
    await fillModern(page);
    await page.locator("input[name='files']").setInputFiles(exe());
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByText(/not an accepted file type/)).toBeVisible();
    expect(sb.createRequests).toHaveLength(0);
  });

  test("rejects a mislabelled file by its header", async ({ page }) => {
    mockSupabase(page);
    await page.goto("/request-a-quote/modern-windows/");
    await waitForTurnstile(page);
    await fillModern(page);
    await page.locator("input[name='files']").setInputFiles({ name: "notreally.pdf", mimeType: "application/pdf", buffer: Buffer.from("MZ\x90\x00 fake") });
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByText(/does not look like a PDF/)).toBeVisible();
  });

  test("saves, uploads two files to signed URLs and shows the reference", async ({ page }) => {
    const sb = mockSupabase(page, { reference: "WW-20261103-K7QX" });
    await page.goto("/request-a-quote/modern-windows/");
    await waitForTurnstile(page);
    await fillModern(page);
    await page.locator("input[name='files']").setInputFiles([pdf("window-schedule.pdf"), dwg("elevations.dwg")]);
    await expect(page.getByRole("list", { name: "Selected files" })).toContainText("elevations.dwg");
    await page.getByRole("button", { name: "Submit window schedule" }).click();

    const success = page.getByTestId("inquiry-success");
    await expect(success).toContainText("Reference WW-20261103-K7QX");
    await expect(success.getByRole("list", { name: "Files" })).toContainText("window-schedule.pdf");
    await expect(success).not.toContainText("Not received");

    // Step 1 carried the manifest and anti-abuse fields, never file contents.
    expect(sb.createRequests).toHaveLength(1);
    const body = sb.createRequests[0] as Record<string, unknown>;
    expect(body.type).toBe("modern_windows");
    expect(body.turnstileToken).toBe("test-turnstile-token");
    expect(body.idempotencyKey).toMatch(/^[0-9a-f-]{36}$/);
    expect(body.files).toEqual([
      { name: "window-schedule.pdf", size: expect.any(Number), kind: "other" },
      { name: "elevations.dwg", size: expect.any(Number), kind: "drawing" },
    ]);
    expect(JSON.stringify(body)).not.toContain("%PDF");

    // Step 2 went straight to Storage with the server-chosen path and the bucket's expected types.
    expect(sb.uploads.map((u) => u.path)).toEqual([`2026/11/${sb.inquiryId}/att-0-window-schedule.pdf`, `2026/11/${sb.inquiryId}/att-1-elevations.dwg`]);
    expect(sb.uploads.map((u) => u.contentType)).toEqual(["application/pdf", "image/vnd.dwg"]);

    // Step 3 finalized with the token from step 1.
    expect(sb.finalizeRequests).toEqual([{ inquiryId: sb.inquiryId, finalizeToken: sb.token, action: "finalize" }]);
  });

  test("reports a file that failed to upload, keeps the inquiry, and can retry it", async ({ page }) => {
    const sb = mockSupabase(page, { failUploads: ["elevations.dwg"] });
    await page.goto("/request-a-quote/modern-windows/");
    await waitForTurnstile(page);
    await fillModern(page);
    await page.locator("input[name='files']").setInputFiles([pdf("window-schedule.pdf"), dwg("elevations.dwg")]);
    await page.getByRole("button", { name: "Submit window schedule" }).click();

    const success = page.getByTestId("inquiry-success");
    await expect(success).toContainText("Reference WW-20261103-TEST");
    await expect(success).toContainText("One file did not finish uploading");
    const row = success.getByRole("list", { name: "Files" }).getByRole("listitem").filter({ hasText: "elevations.dwg" });
    await expect(row).toContainText("Not received");

    sb.healUploads();
    await success.getByRole("button", { name: "Try the upload again" }).click();
    await expect(page.getByTestId("inquiry-success")).not.toContainText("Not received");
    const actions = sb.finalizeRequests.map((r) => r.action);
    expect(actions).toEqual(["finalize", "retry-uploads", "finalize"]);
  });

  test("retries a transient server error with the same idempotency key", async ({ page }) => {
    const sb = mockSupabase(page, { createFailures: [503] });
    await page.goto("/request-a-quote/modern-windows/");
    await waitForTurnstile(page);
    await fillModern(page);
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByTestId("inquiry-success")).toContainText("Reference");
    expect(sb.createRequests).toHaveLength(2);
    expect(sb.createRequests[0].idempotencyKey).toBe(sb.createRequests[1].idempotencyKey);
  });

  test("shows the rate-limit message and keeps what was typed", async ({ page }) => {
    mockSupabase(page, { createFailures: [429, 429, 429] });
    await page.goto("/request-a-quote/modern-windows/");
    await waitForTurnstile(page);
    await fillModern(page);
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByRole("alert").first()).toContainText("Too many submissions");
    await expect(page.getByLabel(/^Project address/)).toHaveValue("100 Example Street, Brooklyn");
  });

  test("maps server-side field errors back onto the form", async ({ page }) => {
    mockSupabase(page, { createFailures: [400], createErrorBody: { error: "Some fields need attention.", fieldErrors: { phone: "Server says: unreachable number." } } });
    await page.goto("/request-a-quote/modern-windows/");
    await waitForTurnstile(page);
    await fillModern(page);
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByText("Server says: unreachable number.")).toBeVisible();
    await expect(page.getByLabel(/^Phone/)).toHaveAttribute("aria-invalid", "true");
  });

  test("is embedded on the For Professionals page too", async ({ page }) => {
    mockSupabase(page);
    await page.goto("/for-professionals/");
    await expect(page.getByTestId("inquiry-form-modern_windows")).toBeVisible();
  });
});

test.describe("historic replica and restoration workflows", () => {
  test.beforeEach(async ({ page }) => {
    await mockTurnstile(page);
  });

  test("historic replica inquiry without files is received in one step", async ({ page }) => {
    const sb = mockSupabase(page);
    await page.goto("/request-a-quote/historic-replicas/");
    await waitForTurnstile(page);
    await fillContact(page, "");
    await page.getByLabel(/^Building address/).fill("1 Montague Terrace, Brooklyn Heights");
    await page.getByLabel(/^Landmark designation/).selectOption("Within a historic district");
    await page.getByLabel(/^Approximate number of windows/).fill("14");
    await page.getByLabel(/^Condition of the existing windows/).selectOption("Mixed: some sound, some failing");
    await page.getByLabel(/^Architect or preservation consultant/).fill("Example Preservation Architects");
    await page.getByLabel(/^I understand/).check();
    await page.getByRole("button", { name: "Send replication inquiry" }).click();
    await expect(page.getByTestId("inquiry-success")).toContainText("historic replication inquiry is saved");
    expect(sb.createRequests[0].type).toBe("historic_replica");
    expect(sb.createRequests[0].landmarkDesignation).toBe("Within a historic district");
    expect(sb.finalizeRequests).toHaveLength(0); // no files: server finished in step 1
  });

  test("restoration assessment with a photograph", async ({ page }) => {
    const sb = mockSupabase(page);
    await page.goto("/request-a-quote/restoration/");
    await waitForTurnstile(page);
    await fillContact(page, "");
    await page.getByLabel(/^Property address/).fill("250 Example Place, Park Slope");
    await page.getByLabel(/^Property type/).selectOption("Brownstone or rowhouse");
    await page.getByLabel(/^Number of windows/).fill("22");
    await page.getByLabel(/^Condition of the windows/).selectOption("Widespread deterioration");
    await page.getByLabel(/^Historic status/).selectOption("Designated landmark or in a historic district");
    await page.getByLabel(/^I understand/).check();
    await page.locator("input[name='files']").setInputFiles(png("front.png"));
    await page.getByRole("button", { name: "Request a restoration assessment" }).click();
    await expect(page.getByTestId("inquiry-success")).toContainText("window restoration inquiry is saved");
    expect((sb.createRequests[0].files as { kind: string }[])[0].kind).toBe("photo");
    expect(sb.uploads[0].contentType).toBe("image/png");
  });

  test("a required select left empty is reported", async ({ page }) => {
    mockSupabase(page);
    await page.goto("/request-a-quote/restoration/");
    await waitForTurnstile(page);
    await fillContact(page, "");
    await page.getByLabel(/^Property address/).fill("250 Example Place");
    await page.getByLabel(/^Number of windows/).fill("22");
    await page.getByLabel(/^I understand/).check();
    await page.getByRole("button", { name: "Request a restoration assessment" }).click();
    await expect(page.getByText("Choose the property type.")).toBeVisible();
    await expect(page.getByText("Choose the historic status, or Unknown.")).toBeVisible();
  });
});

test.describe("contact form (Formspree)", () => {
  test("validates before sending", async ({ page }) => {
    const fs = mockFormspree(page);
    await page.goto("/contact/");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Enter your name.")).toBeVisible();
    await expect(page.getByText(/Tell us a little more/)).toBeVisible();
    expect(fs.requests).toHaveLength(0);
  });

  test("sends a JSON submission with the honeypot empty and shows confirmation", async ({ page }) => {
    const fs = mockFormspree(page);
    await page.goto("/contact/");
    await page.getByLabel(/^Name/).fill("Test Owner");
    await page.getByLabel(/^Email/).fill("owner@example.com");
    await page.getByLabel(/^Message/).fill("We have a question about restoring the parlour windows.");
    await page.getByLabel(/^I understand/).check();
    await page.waitForTimeout(3100); // minimum fill time
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByTestId("contact-success")).toContainText("Message sent");
    expect(fs.requests).toHaveLength(1);
    expect(fs.requests[0]).toMatchObject({ name: "Test Owner", email: "owner@example.com", _gotcha: "" });
  });

  test("surfaces Formspree errors", async ({ page }) => {
    mockFormspree(page, { status: 422, body: { errors: [{ field: "email", message: "should be an email" }] } });
    await page.goto("/contact/");
    await page.getByLabel(/^Name/).fill("Test Owner");
    await page.getByLabel(/^Email/).fill("owner@example.com");
    await page.getByLabel(/^Message/).fill("We have a question about restoring the parlour windows.");
    await page.getByLabel(/^I understand/).check();
    await page.waitForTimeout(3100);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("alert").first()).toContainText("should be an email");
  });
});
