import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

/**
 * GA4 behind consent (brief §13). The test build uses the placeholder id G-TEST000000 and
 * every Google request is intercepted (fixtures.ts), so these tests observe what WOULD be
 * requested and what is pushed to the dataLayer, without contacting Google.
 */
test.use({ consent: null });

function gaRequests(page: Page) {
  const urls: string[] = [];
  page.on("request", (r) => {
    if (/googletagmanager\.com|google-analytics\.com/.test(r.url())) urls.push(r.url());
  });
  return urls;
}

/** Events pushed through gtag: dataLayer entries are `arguments` objects ["event", name, params]. */
async function events(page: Page) {
  return page.evaluate(() =>
    ((window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [])
      .map((e) => Array.from(e as ArrayLike<unknown>))
      .filter((a) => a[0] === "event")
      .map((a) => ({ name: a[1] as string, params: a[2] as Record<string, string> })),
  );
}

test.describe("analytics consent", () => {
  test("asks first and loads nothing from Google before a choice", async ({ page }) => {
    const ga = gaRequests(page);
    await page.goto("/");
    await expect(page.getByTestId("consent-banner")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Analytics cookies" })).toBeVisible();
    await page.waitForTimeout(500);
    expect(ga).toHaveLength(0);
    expect(await page.evaluate(() => typeof (window as unknown as { gtag?: unknown }).gtag)).toBe("undefined");
  });

  test("declining keeps Google Analytics off, and the choice is remembered", async ({ page }) => {
    const ga = gaRequests(page);
    await page.goto("/");
    await page.getByRole("button", { name: "Decline" }).click();
    await expect(page.getByTestId("consent-banner")).toBeHidden();
    await page.reload();
    await expect(page.getByTestId("consent-banner")).toHaveCount(0);
    const tel = page.getByRole("main").locator("a[href^='tel:']").first();
    await tel.evaluate((a) => a.addEventListener("click", (e) => e.preventDefault(), { once: true }));
    await tel.click();
    expect(ga).toHaveLength(0);
    expect(await events(page)).toHaveLength(0);
  });

  test("accepting loads GA4 with the configured id and denies advertising storage", async ({ page }) => {
    const ga = gaRequests(page);
    await page.goto("/");
    await page.getByRole("button", { name: "Accept analytics" }).click();
    await expect.poll(() => ga.some((u) => u.includes("gtag/js?id=G-TEST000000"))).toBe(true);
    const consent = await page.evaluate(() =>
      ((window as unknown as { dataLayer: unknown[] }).dataLayer).map((e) => Array.from(e as ArrayLike<unknown>)).find((a) => a[0] === "consent"),
    );
    expect(consent?.[2]).toMatchObject({ ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  });

  test("the footer's Cookie preferences reopens the banner", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Accept analytics" }).click();
    await page.getByRole("contentinfo").getByRole("button", { name: "Cookie preferences" }).click();
    await expect(page.getByTestId("consent-banner")).toBeVisible();
    await expect(page.getByTestId("consent-banner")).toContainText("Current choice: accepted");
    await page.getByRole("button", { name: "Decline" }).click();
    expect(await page.evaluate(() => localStorage.getItem("warsaw-analytics-consent-v1"))).toBe("denied");
    // Declining after accepting switches GA off for the rest of the visit (Google's opt-out flag).
    expect(await page.evaluate(() => (window as unknown as Record<string, unknown>)["ga-disable-G-TEST000000"])).toBe(true);
  });

  test("GA is configured without Google signals or ad personalisation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Accept analytics" }).click();
    const config = await page.evaluate(() =>
      ((window as unknown as { dataLayer: unknown[] }).dataLayer).map((e) => Array.from(e as ArrayLike<unknown>)).find((a) => a[0] === "config"),
    );
    expect(config?.[1]).toBe("G-TEST000000");
    expect(config?.[2]).toMatchObject({ allow_google_signals: false, allow_ad_personalization_signals: false });
  });
});

test.describe("conversion events (after consent)", () => {
  test.use({ consent: "granted" });

  test("phone and quote clicks are each recorded once per click", async ({ page }) => {
    await page.goto("/");
    await expect.poll(() => page.evaluate(() => typeof (window as unknown as { gtag?: unknown }).gtag)).toBe("function");
    // Keep the test on the page: stop the tel: navigation, then click.
    const tel = page.getByRole("main").locator("a[href^='tel:']").first();
    await tel.evaluate((a) => a.addEventListener("click", (e) => e.preventDefault(), { once: true }));
    await tel.click();
    await page.getByRole("main").getByRole("link", { name: "Request a quote" }).first().click();
    await expect(page).toHaveURL(/\/contact\//);
    const names = (await events(page)).map((e) => e.name);
    // dataLayer survives client-side navigation in the same document.
    expect(names.filter((n) => n === "phone_click")).toHaveLength(1);
    expect(names.filter((n) => n === "quote_cta_click")).toHaveLength(1);
  });

  test("a confirmed inquiry records exactly one generate_lead; a failed one records none", async ({ page }) => {
    let ok = false;
    await page.route("https://formspree.io/f/testform", (r) => r.fulfill(ok ? { status: 200, json: { ok: true } } : { status: 500, json: {} }));
    await page.goto("/contact/?service=window-restoration");
    await expect.poll(() => page.evaluate(() => typeof (window as unknown as { gtag?: unknown }).gtag)).toBe("function");
    const form = page.getByTestId("inquiry-form");
    await form.getByLabel("Full name").fill("Ada Lovelace");
    await form.getByLabel("Email address").fill("ada@example.com");
    await form.getByLabel("Phone number").fill("516-555-0100");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-error")).toBeVisible();
    expect((await events(page)).filter((e) => e.name === "generate_lead")).toHaveLength(0);

    ok = true;
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-success")).toBeVisible();
    await page.waitForTimeout(300);
    const leads = (await events(page)).filter((e) => e.name === "generate_lead");
    expect(leads).toHaveLength(1);
    expect(leads[0].params).toEqual({ form: "general_inquiry", service: "window-restoration" });
  });
});
