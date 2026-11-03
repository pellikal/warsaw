import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/modern-windows/",
  "/historic-replicas/",
  "/window-restoration/",
  "/for-professionals/",
  "/our-approach/",
  "/showroom/",
  "/request-a-quote/",
  "/request-a-quote/modern-windows/",
  "/request-a-quote/historic-replicas/",
  "/request-a-quote/restoration/",
  "/contact/",
  "/privacy/",
];

test.describe("pages render (static export)", () => {
  for (const route of routes) {
    test(`${route} responds with a single h1, the logo and no overflow`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByRole("img", { name: "Warsaw Windows & Preservation" }).first()).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(0);
    });
  }

  test("extensionless URLs redirect to the trailing-slash form, as on Cloudflare Pages", async ({ request }) => {
    const res = await request.get("/modern-windows", { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers()["location"]).toBe("/modern-windows/");
  });

  test("404 page renders for unknown routes", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist/");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("not here");
  });

  test("sitemap, robots and headers file are exported", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    expect(xml).toContain("/request-a-quote/restoration/");
    expect(xml).not.toMatch(/<loc>[^<]*[^/]<\/loc>/); // every URL ends with a slash
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toContain("sitemap.xml");
    const headers = await request.get("/_headers");
    expect(await headers.text()).toContain("Content-Security-Policy");
  });
});

test.describe("navigation", () => {
  test("every internal link on the homepage resolves", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => Array.from(new Set(as.map((a) => (a as HTMLAnchorElement).getAttribute("href") || "").filter((h) => !h.startsWith("/#")))));
    expect(hrefs.length).toBeGreaterThan(8);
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

  test("mobile menu opens, moves focus to links, and closes with Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    const button = page.getByRole("button", { name: "Open menu" });
    await button.click();
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
    await expect(page.getByRole("dialog").getByRole("link", { name: "Modern windows" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("desktop navigation marks the current page", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/modern-windows/");
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Modern windows" })).toHaveAttribute("aria-current", "page");
  });

  test("skip link reaches main content", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard flow on desktop");
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  test("the quote chooser routes to the three workflows", async ({ page }) => {
    await page.goto("/request-a-quote/");
    await page.getByRole("link", { name: "Discuss a replication project" }).click();
    await expect(page).toHaveURL(/\/request-a-quote\/historic-replicas\/$/);
    await expect(page.getByTestId("inquiry-form-historic_replica")).toBeVisible();
  });
});
