import { expect, test } from "./fixtures";

/** The public pages (brief §4). Must match src/lib/routes.ts. */
const routes = ["/", "/modern-windows/", "/historic-replicas/", "/window-restoration/", "/for-professionals/", "/our-approach/", "/contact/", "/privacy/", "/terms/"];

/** Pages removed from the public site; their code is parked in src/future/ and the URLs redirect. */
const removed = ["/showroom/", "/resources/", "/request-a-quote/", "/request-a-quote/modern-windows/", "/request-a-quote/historic-replicas/", "/request-a-quote/restoration/", "/projects/"];

test.describe("pages render (static export)", () => {
  for (const route of routes) {
    test(`${route} responds with a single h1, the logo, a unique title and no overflow`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByRole("img", { name: "Warsaw Windows & Preservation" }).first()).toBeVisible();
      await expect(page).toHaveTitle(/Warsaw Windows & Preservation/);
      const desc = await page.locator('meta[name="description"]').getAttribute("content");
      expect(desc?.length ?? 0).toBeGreaterThan(70);
      expect(desc?.length ?? 999).toBeLessThanOrEqual(160);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${route.replace(/\//g, "\\/")}$`));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(0);
    });
  }

  test("titles and descriptions are unique across pages", async ({ page }) => {
    const titles = new Set<string>();
    const descs = new Set<string>();
    for (const route of routes) {
      await page.goto(route);
      titles.add(await page.title());
      descs.add((await page.locator('meta[name="description"]').getAttribute("content")) ?? "");
    }
    expect(titles.size).toBe(routes.length);
    expect(descs.size).toBe(routes.length);
  });

  test("extensionless URLs redirect to the trailing-slash form, as on Cloudflare Pages", async ({ request }) => {
    const res = await request.get("/modern-windows", { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers()["location"]).toBe("/modern-windows/");
  });

  test("404 page renders for unknown routes and offers the inquiry form", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist/");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("not here");
    await expect(page.getByRole("main").getByRole("link", { name: "Request a quote" })).toHaveAttribute("href", "/contact/#inquiry");
  });

  test("sitemap lists exactly the public pages; previews are not indexable", async ({ request, page }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    expect(locs.sort()).toEqual([...routes].sort());
    // This build has no NEXT_PUBLIC_INDEXING=true, so it is a preview: disallow all, noindex.
    expect(await (await request.get("/robots.txt")).text()).toMatch(/Disallow: \/$/m);
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    expect(await (await request.get("/_headers")).text()).toContain("Content-Security-Policy");
  });

  test("removed pages are not built, and each has a 301 redirect", async ({ request }) => {
    const redirects = await (await request.get("/_redirects")).text();
    for (const path of removed) {
      expect((await request.get(path, { maxRedirects: 0 })).status(), `${path} must not be built`).toBe(404);
      const base = path.replace(/\/$/, "");
      expect(redirects, `redirect for ${path}`).toMatch(new RegExp(`^${base.replace(/\//g, "\\/")}(\\/\\*)?\\s+\\/\\S*\\s+301$`, "m"));
    }
  });

  test("structured data: Organization with phone and the brief's service areas, no address", async ({ page }) => {
    await page.goto("/historic-replicas/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const items = blocks.flatMap((b) => {
      const j = JSON.parse(b);
      return Array.isArray(j) ? j : [j];
    });
    const org = items.find((i) => i["@type"] === "Organization");
    expect(org.telephone).toBe("+1-516-661-0183");
    expect(org.address).toBeUndefined();
    expect(org.email).toBeUndefined(); // pending confirmation (brief §2)
    expect(org.areaServed.map((a: { name: string }) => a.name)).toEqual([
      "New York City", "Manhattan", "Queens", "Brooklyn", "Bronx", "Staten Island", "Nassau County", "Suffolk County", "New Jersey", "Pennsylvania", "Connecticut",
    ]);
    expect(items.some((i) => i["@type"] === "Service" && i.provider?.["@id"] === org["@id"])).toBe(true);
    expect(items.some((i) => i["@type"] === "BreadcrumbList")).toBe(true);
  });

  test("no page shows an architectural drawing, a diagram or an empty image frame", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      const main = page.getByRole("main");
      // The line drawings were retired (drawing-replacement pass, 27 Nov 2026).
      expect(await page.locator("[aria-label^='Drawing:']").count(), `${route} drawings`).toBe(0);
      // Only small interface icons are drawn in SVG; nothing the size of an illustration.
      const svgSizes = await main.locator("svg").evaluateAll((els) => els.map((e) => Math.max(e.getBoundingClientRect().width, e.getBoundingClientRect().height)));
      expect(svgSizes.filter((s) => s > 48), `${route} large SVG`).toEqual([]);
      // Every figure is a photograph with its image element; no frame stands empty.
      const figures = await main.locator("figure").evaluateAll((fs) =>
        fs.map((f) => ({ photo: f.hasAttribute("data-photo") || f.hasAttribute("data-slot") || !!f.querySelector("figure[data-photo], figure[data-slot]"), img: !!f.querySelector("img") })),
      );
      for (const f of figures) expect(f, `${route} figure`).toEqual({ photo: true, img: true });
    }
  });

  for (const route of ["/", "/modern-windows/", "/historic-replicas/", "/window-restoration/", "/for-professionals/", "/our-approach/"]) {
    test(`${route} photographs load, are responsive, and carry no overlay or claims`, async ({ page }) => {
      await page.goto(route);
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 60));
        }
      });
      // Manifest photographs and photographs saved in slots alike.
      const photos = page.locator("figure[data-photo], figure[data-slot]");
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
        // No development overlay on the photograph itself; the footer carries the disclosure.
        expect((await fig.innerText()).trim()).toBe("");
        if (["illustrative", "representative"].includes((await fig.getAttribute("data-provenance")) ?? "")) {
          // Representative imagery never claims a project, Warsaw's own work or a manufacturer's product.
          expect(alt).not.toMatch(/\b(our|warsaw|oknoplast|cypress|aurora|project|illustrative)\b/i);
        }
      }
    });
  }

  test("the hero photographs load immediately; the first with high priority", async ({ page }) => {
    await page.goto("/");
    const heroImgs = page.locator("#main section").first().locator("figure[data-photo] img");
    await expect(heroImgs.nth(0)).toHaveAttribute("loading", "eager");
    await expect(heroImgs.nth(0)).toHaveAttribute("fetchpriority", "high");
    await expect(heroImgs.nth(1)).toHaveAttribute("loading", "eager");
    expect(await page.locator("figure[data-photo] img[loading='lazy']").count()).toBeGreaterThan(1);
  });
});

test.describe("content rules from the brief", () => {
  test("no page mentions the showroom, uploads, resource library, unverified claims or development notes", async ({ page }) => {
    const forbidden = [
      /showroom/i, /ridgewood/i, /upload (a|your) window/i, /technical resources/i, /no permit/i, /without a (landmarks )?permit/i, /lead[- ]?times?\b/i,
      /german-engineered/i, /nfrc-rated/i, /lead-safe/i, /cost per opening/i, /\bwe guarantee\b/i, /guaranteed (landmark |lpc )?approval/i, /approval is guaranteed/i,
      // Development-stage wording (photography and presentation pass, 27 Nov 2026).
      /illustrative image/i, /awaiting client/i, /concept drawing/i, /\bdraft\b/i, /\bpreview\b/i, /placeholder/i, /coming soon/i, /\bpending\b/i, /not connected/i,
      /manufacturer confirmation/i, /client material/i,
    ];
    for (const route of routes) {
      await page.goto(route);
      const text = await page.locator("body").innerText();
      for (const re of forbidden) expect(text, `${route} must not match ${re}`).not.toMatch(re);
    }
  });

  test("Oknoplast and Cypress are the only manufacturers: no former manufacturer in text, markup, metadata or links", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      // Full markup: visible text, alt text, meta tags, JSON-LD and link targets.
      expect(await page.content(), `${route} markup`).not.toMatch(/aurora/i);
      // The footer's manufacturer list, on every page, links to exactly the two manufacturers.
      const list = page.locator("footer").getByText("Manufacturers", { exact: true }).locator("xpath=following-sibling::ul[1]");
      const hrefs = await list.locator("a").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
      expect(hrefs, `${route} footer manufacturers`).toEqual(["https://oknoplast.us/", "https://www.cypresswd.com/"]);
    }
    // Our Approach lists the same two manufacturers, and only them.
    await page.goto("/our-approach/");
    const names = await page.locator("section[aria-labelledby='partners-heading'] li > span.font-display").allInnerTexts();
    expect(names).toEqual(["Oknoplast", "Cypress"]);
  });

  test("Modern Windows is Oknoplast-focused and offers no domestic, double-hung or casement modern windows", async ({ page }) => {
    await page.goto("/modern-windows/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Oknoplast European windows");
    await expect(page.locator("#oknoplast")).toHaveCount(1);
    await expect(page).toHaveTitle(/Oknoplast/);
    const main = await page.getByRole("main").innerText();
    for (const re of [/domestic/i, /double[- ]hung/i, /casement/i, /american styles?/i, /both manufacturers/i, /smaller contractors/i]) {
      expect(main, `/modern-windows/ must not match ${re}`).not.toMatch(re);
    }
    const cta = page.getByRole("link", { name: "Request a commercial quote" });
    await expect(cta).toHaveAttribute("href", /service=modern-windows/);
    // The homepage distribution division makes the same offer, with Oknoplast as its only manufacturer.
    await page.goto("/");
    const distribution = await page.locator("#architectural-distribution").innerText();
    expect(distribution).toContain("Oknoplast");
    for (const re of [/domestic/i, /double[- ]hung/i, /casement/i]) expect(distribution).not.toMatch(re);
  });

  test("every page carries the photography disclosure in the footer", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("footer").getByTestId("photo-disclosure")).toHaveText(
        "Architectural imagery is representative and may not depict completed Warsaw projects or specific manufacturer products.",
      );
    }
  });

  test("no photograph is repeated across pages", async ({ page }) => {
    const seen = new Map<string, string>();
    for (const route of routes) {
      await page.goto(route);
      const ids = await page.locator("figure[data-photo]").evaluateAll((fs) => fs.map((f) => f.getAttribute("data-photo") ?? ""));
      for (const id of ids) {
        expect(seen.get(id), `${id} on ${route} and ${seen.get(id)}`).toBeUndefined();
        seen.set(id, route);
      }
    }
    expect(seen.size).toBeGreaterThanOrEqual(12);
  });

  test("the phone number and hours appear; no email is displayed while it is pending", async ({ page }) => {
    await page.goto("/contact/");
    await expect(page.getByRole("main").getByRole("link", { name: "516-661-0183" })).toHaveAttribute("href", "tel:+15166610183");
    await expect(page.getByRole("main").getByText("Hours: 8 AM–6 PM")).toBeVisible();
    expect(await page.locator("a[href^='mailto:']").count()).toBe(0);
  });

  test("the homepage presents both sides of the business with search-friendly headings", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Architectural windows and historic window preservation");
    await expect(page.getByRole("heading", { level: 2, name: "Architectural window distribution" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Historic window preservation" })).toBeVisible();
  });
});

test.describe("navigation", () => {
  test("every internal link on every page resolves", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const route of routes) {
      await page.goto(route);
      const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href") || ""));
      for (const h of hrefs) seen.add(h.split("#")[0].split("?")[0] || "/");
    }
    for (const href of seen) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test("in-page anchors used by navigation exist", async ({ page }) => {
    await page.goto("/window-restoration/");
    await expect(page.locator("#restore-or-replicate")).toHaveCount(1);
    await page.goto("/contact/");
    await expect(page.locator("#inquiry")).toHaveCount(1);
    await page.goto("/");
    await expect(page.locator("#architectural-distribution")).toHaveCount(1);
    await expect(page.locator("#historic-preservation")).toHaveCount(1);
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

  test("mobile menu opens, moves focus, offers quote and phone, and closes with Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Modern windows" })).toBeFocused();
    await expect(dialog.getByRole("link", { name: "Request a quote" })).toHaveAttribute("href", "/contact/#inquiry");
    await expect(dialog.getByRole("link", { name: "Call 516-661-0183" })).toHaveAttribute("href", "tel:+15166610183");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("the mobile menu closes when its quote link is used on the contact page", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/contact/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Request a quote" }).click();
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
  });

  test("desktop navigation marks the current page and shows the phone", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/our-approach/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link", { name: "Our approach" })).toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: /516-661-0183/ })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Request a quote" })).toHaveAttribute("href", "/contact/#inquiry");
  });

  test("the Expertise menu opens with the keyboard, lists the three services, and closes on Escape", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    const button = page.getByRole("button", { name: "Expertise" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const menu = page.locator(`#${await button.getAttribute("aria-controls")}`);
    await expect(menu.getByRole("link", { name: /Modern windows/ })).toBeVisible();
    await expect(menu.getByRole("link", { name: /Historic window replicas/ })).toBeVisible();
    await expect(menu.getByRole("link", { name: /Historic window restoration/ })).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: /Modern windows/ })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
    await button.hover();
    await menu.getByRole("link", { name: /Historic window replicas/ }).click();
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
});
