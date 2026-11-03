import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/modern-windows",
  "/historic-replicas",
  "/window-restoration",
  "/for-professionals",
  "/our-approach",
  "/showroom",
  "/request-a-quote",
  "/privacy",
];

test.describe("pages render", () => {
  for (const route of routes) {
    test(`${route} responds with a single h1 and the logo`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByRole("img", { name: "Warsaw Windows & Preservation" }).first()).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(0);
    });
  }

  test("404 page renders for unknown routes", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("not here");
  });

  test("sitemap and robots exist", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("/for-professionals");
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("sitemap.xml");
  });
});

test.describe("navigation", () => {
  test("every internal link on the homepage resolves", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.locator("a[href^='/']").evaluateAll((as) =>
      Array.from(new Set(as.map((a) => (a as HTMLAnchorElement).getAttribute("href") || "").filter((h) => !h.startsWith("/#")))),
    );
    expect(hrefs.length).toBeGreaterThan(5);
    for (const href of hrefs) {
      const res = await request.get(href.split("#")[0]);
      expect(res.status(), href).toBe(200);
    }
  });

  test("manufacturer links open in a new tab with safe rel", async ({ page }) => {
    await page.goto("/");
    const external = page.locator("a[href^='http']");
    const count = await external.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(external.nth(i)).toHaveAttribute("target", "_blank");
      await expect(external.nth(i)).toHaveAttribute("rel", /noopener/);
    }
  });

  test("mobile menu opens, traps to links, and closes with Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    const button = page.getByRole("button", { name: "Open menu" });
    await expect(button).toBeVisible();
    await button.click();
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
    await expect(page.getByRole("dialog").getByRole("link", { name: "Modern windows" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("desktop navigation marks the current page", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/modern-windows");
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Modern windows" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("skip link reaches main content", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard flow on desktop");
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
});

test.describe("inquiry form", () => {
  test("required-field validation returns inline errors from the server", async ({ page }) => {
    await page.goto("/request-a-quote");
    // Bypass the minimum-fill-time guard by backdating the timing field.
    await page.locator("input[name='startedAt']").evaluate((el) => ((el as HTMLInputElement).value = String(Date.now() - 10_000)));
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByRole("alert").first()).toContainText("Some fields need attention");
    await expect(page.getByText("Enter your name.")).toBeVisible();
    await expect(page.getByText("Choose a project type.")).toBeVisible();
    await expect(page.getByText("Please confirm you have read")).toBeVisible();
    // Errors are wired to their fields for assistive technology.
    await expect(page.getByLabel(/^Name/)).toHaveAttribute("aria-invalid", "true");
  });

  test("rejects disallowed file types", async ({ page }) => {
    await page.goto("/request-a-quote");
    await page.locator("input[name='startedAt']").evaluate((el) => ((el as HTMLInputElement).value = String(Date.now() - 10_000)));
    await fillValidForm(page);
    await page.locator("input[name='files']").setInputFiles({ name: "schedule.exe", mimeType: "application/octet-stream", buffer: Buffer.from("MZ") });
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByText(/not an accepted file type/)).toBeVisible();
  });

  test("accepts a complete submission with a PDF and shows a reference", async ({ page }) => {
    await page.goto("/request-a-quote");
    await page.locator("input[name='startedAt']").evaluate((el) => ((el as HTMLInputElement).value = String(Date.now() - 10_000)));
    await fillValidForm(page);
    await page.locator("input[name='files']").setInputFiles({ name: "window-schedule.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n%test") });
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByRole("status")).toContainText(/Reference WW-\d{8}-[A-Z0-9]{4}/);
  });

  test("honeypot submissions are swallowed without validation errors", async ({ page }) => {
    await page.goto("/request-a-quote");
    await page.locator("input[name='website']").evaluate((el) => ((el as HTMLInputElement).value = "spam"));
    await page.getByRole("button", { name: "Submit window schedule" }).click();
    await expect(page.getByRole("status")).toContainText("Received");
  });
});

async function fillValidForm(page: import("@playwright/test").Page) {
  await page.getByLabel(/^Name/).fill("Test Architect");
  await page.getByLabel(/^Company or practice/).fill("Test Studio");
  await page.getByLabel(/^Email/).fill("architect@example.com");
  await page.getByLabel(/^Phone/).fill("212 555 0100");
  await page.getByLabel(/^Project address/).fill("100 Example Street, Brooklyn");
  await page.getByLabel(/^Project type/).selectOption("New multifamily building");
  await page.getByLabel(/^Estimated number of windows/).fill("240");
  await page.getByLabel(/^Project stage/).selectOption("Design development");
  await page.getByLabel(/^Target installation timeframe/).selectOption("6 to 12 months");
  await page.getByLabel(/^I understand/).check();
}
