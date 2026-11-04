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
  "/resources/",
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

  test("sitemap, robots and headers file are exported; previews are not indexable", async ({ request, page }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    expect(xml).toContain("/request-a-quote/restoration/");
    expect(xml).toContain("/resources/");
    expect(xml).not.toContain("/projects/"); // hidden until approved content exists
    expect(xml).not.toMatch(/<loc>[^<]*[^/]<\/loc>/); // every URL ends with a slash
    // This build has no NEXT_PUBLIC_INDEXING=true, so it is a preview: disallow all, noindex.
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toMatch(/Disallow: \/$/m);
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const headers = await request.get("/_headers");
    expect(await headers.text()).toContain("Content-Security-Policy");
  });

  test("the hidden projects page exists, is noindex, and is not linked from navigation", async ({ page }) => {
    const res = await page.goto("/projects/");
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await page.goto("/");
    expect(await page.locator("header a[href*='/projects']").count()).toBe(0);
  });

  test("concept drawings stay labelled as drawings", async ({ page }) => {
    await page.goto("/");
    const plates = page.locator("[role='img'][aria-label^='Concept drawing']");
    expect(await plates.count()).toBeGreaterThan(0);
    for (const label of await plates.evaluateAll((els) => els.map((e) => e.getAttribute("aria-label") ?? ""))) {
      expect(label).toMatch(/^Concept drawing: \S/);
    }
  });

  for (const route of ["/", "/modern-windows/", "/historic-replicas/", "/window-restoration/", "/for-professionals/", "/our-approach/"]) {
    test(`${route} photographs load, are responsive, and illustrative ones say so`, async ({ page }) => {
      await page.goto(route);
      // Bring every lazy image into view so it loads.
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 60));
        }
      });
      const photos = page.locator("figure[data-photo]");
      const count = await photos.count();
      expect(count, "page has photographs").toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const fig = photos.nth(i);
        const img = fig.locator("img");
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), { timeout: 10_000 }).toBe(true);
        await expect(img).toHaveAttribute("srcset", /\/images\/.+\.webp \d+w/);
        await expect(img).toHaveAttribute("sizes", /\S/);
        const alt = (await img.getAttribute("alt")) ?? "";
        expect(alt.length, "alt text").toBeGreaterThan(20);
        if ((await fig.getAttribute("data-provenance")) === "illustrative") {
          await expect(fig.getByText("Illustrative image", { exact: true })).toBeVisible();
          expect(alt).toContain("(illustrative image)");
          // Illustrative images must never be presented as projects, products or staff.
          expect(alt).not.toMatch(/\b(our|warsaw|oknoplast|cypress|aurora|project)\b/i);
        }
      }
    });
  }

  test("the hero photograph is fetched eagerly with high priority; others lazily", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#main section").first().locator("figure[data-photo] img").first();
    await expect(hero).toHaveAttribute("loading", "eager");
    await expect(hero).toHaveAttribute("fetchpriority", "high");
    const lazy = await page.locator("figure[data-photo] img[loading='lazy']").count();
    expect(lazy).toBeGreaterThan(3);
  });
});

test.describe("navigation", () => {
  test("every internal link on the homepage resolves", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => Array.from(new Set(as.map((a) => (a as HTMLAnchorElement).getAttribute("href") || "").filter((h) => !h.startsWith("/#")))));
    expect(hrefs.length).toBeGreaterThan(12);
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
    await expect(page.getByRole("dialog").getByRole("link", { name: "Upload window schedule" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("desktop navigation marks the current page", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/our-approach/");
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Our approach" })).toHaveAttribute("aria-current", "page");
  });

  test("the Expertise menu opens with the keyboard, lists the three divisions, and closes on Escape", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    const button = page.getByRole("button", { name: "Expertise" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const menu = page.locator(`#${await button.getAttribute("aria-controls")}`);
    await expect(menu.getByRole("link", { name: /Modern windows/ })).toBeVisible();
    await expect(menu.getByRole("link", { name: /Historic replicas/ })).toBeVisible();
    await expect(menu.getByRole("link", { name: /Window restoration/ })).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: /Modern windows/ })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
    // Hover opens it for pointer users and the links navigate.
    await button.hover();
    await menu.getByRole("link", { name: /Historic replicas/ }).click();
    await expect(page).toHaveURL(/\/historic-replicas\/$/);
  });

  test("the header compacts after scrolling", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    const header = page.locator("header");
    await expect(header).toHaveAttribute("data-compact", "false");
    await page.mouse.wheel(0, 600);
    await expect(header).toHaveAttribute("data-compact", "true");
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
