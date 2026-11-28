import { expect, test } from "./fixtures";

/** Regression tests for the independent QA review of 27 Nov 2026. */
const FORMSPREE = "https://formspree.io/f/testform";

test.describe("inquiry form regressions", () => {
  test("without scripts, the form POSTs to Formspree and never puts details in the URL", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    const sent: { method: string; url: string; body: string }[] = [];
    await page.route(FORMSPREE, (r) => {
      sent.push({ method: r.request().method(), url: r.request().url(), body: r.request().postData() ?? "" });
      return r.fulfill({ status: 200, contentType: "text/html", body: "<p>Thanks</p>" });
    });
    await page.goto("/contact/");
    await page.getByLabel("Full name").fill("Jan Kowalski");
    await page.getByLabel("Email address").fill("jan@example.com");
    await page.getByLabel("Phone number").fill("516-555-0100");
    await page.getByLabel("Requested service").selectOption("general");
    await page.getByTestId("inquiry-submit").click();
    await expect.poll(() => sent.length).toBe(1);
    expect(sent[0].method).toBe("POST");
    expect(sent[0].url).toBe(FORMSPREE);
    expect(sent[0].body).toContain("name=Jan+Kowalski");
    await ctx.close();
  });

  test("the success message names the service once, and another inquiry can be sent", async ({ page }) => {
    await page.route(FORMSPREE, (r) => r.fulfill({ status: 200, json: { ok: true } }));
    await page.goto("/for-professionals/");
    const form = page.getByTestId("inquiry-form");
    await form.getByLabel("Full name").fill("Ada Lovelace");
    await form.getByLabel("Email address").fill("ada@example.com");
    await form.getByLabel("Phone number").fill("516-555-0100");
    await page.getByTestId("inquiry-submit").click();
    const success = page.getByTestId("inquiry-success");
    await expect(success).toContainText("We received your inquiry (Architectural / Professional Inquiry)");
    expect(await success.innerText()).not.toMatch(/inquiry inquiry/i);
    await page.getByTestId("inquiry-another").click();
    await expect(page.getByLabel("Full name")).toHaveValue("");
    await expect(page.getByLabel("Full name")).toBeFocused();
    await expect(page.getByLabel("Requested service")).toHaveValue("professional");
  });

  test("a request that never answers times out with a clear message", async ({ page }) => {
    await page.clock.install();
    await page.route(FORMSPREE, () => {
      /* never respond */
    });
    await page.goto("/contact/?service=general");
    await page.getByLabel("Full name").fill("Ada Lovelace");
    await page.getByLabel("Email address").fill("ada@example.com");
    await page.getByLabel("Phone number").fill("516-555-0100");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-submit")).toHaveText("Sending…");
    await page.clock.fastForward(21_000);
    await expect(page.getByTestId("inquiry-error")).toContainText("took too long");
    await expect(page.getByTestId("inquiry-success")).toHaveCount(0);
  });

  test("an empty submit produces one alert, not one per field", async ({ page }) => {
    await page.goto("/contact/");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-invalid")).toBeVisible();
    await expect(page.locator("main [role=alert]")).toHaveCount(1);
  });

  test("form fields have a visible 2px focus outline", async ({ page }) => {
    await page.goto("/contact/");
    await page.getByLabel("Full name").focus();
    const outline = await page.getByLabel("Full name").evaluate((el) => {
      const s = getComputedStyle(el);
      return { width: s.outlineWidth, style: s.outlineStyle };
    });
    expect(outline).toEqual({ width: "2px", style: "solid" });
  });
});

test.describe("menus and banner regressions", () => {
  test.describe("as a new visitor (banner showing)", () => {
    test.use({ consent: null });

    test("the open mobile menu sits above the cookie banner", async ({ page, isMobile }) => {
      test.skip(!isMobile, "mobile only");
      await page.goto("/");
      await expect(page.getByTestId("consent-banner")).toBeVisible();
      await page.getByRole("button", { name: "Open menu" }).click();
      const cta = page.getByRole("dialog").getByRole("link", { name: "Request a quote" });
      await cta.scrollIntoViewIfNeeded();
      const box = (await cta.boundingBox())!;
      const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("a")?.textContent ?? "", [box.x + box.width / 2, box.y + box.height / 2]);
      expect(hit).toContain("Request a quote");
    });

    test("the banner never covers the footer's legal links", async ({ page }) => {
      await page.goto("/terms/");
      await expect(page.getByTestId("consent-banner")).toBeVisible();
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      const link = page.getByRole("contentinfo").getByRole("link", { name: "Privacy policy" });
      const box = (await link.boundingBox())!;
      const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("a")?.textContent ?? "", [box.x + box.width / 2, box.y + box.height / 2]);
      expect(hit).toBe("Privacy policy");
    });

    test("after deciding, focus returns to Cookie preferences when reopened from there", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Decline" }).click();
      const prefs = page.getByRole("contentinfo").getByRole("button", { name: "Cookie preferences" });
      await prefs.focus();
      await page.keyboard.press("Enter");
      await page.getByRole("button", { name: "Accept analytics" }).click();
      await expect(prefs).toBeFocused();
    });

    test("Accept, Decline, Accept in one visit leaves analytics on", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Accept analytics" }).click();
      const prefs = page.getByRole("contentinfo").getByRole("button", { name: "Cookie preferences" });
      await prefs.click();
      await page.getByRole("button", { name: "Decline" }).click();
      await prefs.click();
      await page.getByRole("button", { name: "Accept analytics" }).click();
      const state = await page.evaluate(() => {
        const w = window as unknown as { dataLayer: unknown[] } & Record<string, unknown>;
        const consents = w.dataLayer.map((e) => Array.from(e as ArrayLike<unknown>)).filter((a) => a[0] === "consent");
        return { disabled: w["ga-disable-G-TEST000000"], last: consents[consents.length - 1]?.[2] };
      });
      expect(state.disabled).toBe(false);
      expect(state.last).toMatchObject({ analytics_storage: "granted" });
    });
  });

  test("Tab stays inside the open mobile menu", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const a = document.activeElement;
        return !!a && (!!a.closest("[role=dialog]") || a.getAttribute("aria-label") === "Close menu");
      });
      expect(inside, `Tab ${i + 1}`).toBe(true);
    }
  });

  test("tapping the current page in the mobile menu closes it and unlocks scrolling", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/our-approach/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Our approach" }).click();
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
  });

  test("widening to desktop with the menu open closes it and unlocks scrolling", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
  });

  test("hovering then clicking Expertise keeps the menu open", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    const button = page.getByRole("button", { name: "Expertise" });
    await button.hover();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
  });

  test("a direct mouse click on Expertise opens it (hover and click in one gesture)", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    await page.getByRole("button", { name: "Expertise" }).click();
    await expect(page.getByRole("button", { name: "Expertise" })).toHaveAttribute("aria-expanded", "true");
  });

  test("the privacy #analytics anchor lands below the sticky header", async ({ page }) => {
    await page.goto("/privacy/#analytics");
    await page.waitForTimeout(400);
    const [headingTop, headerBottom] = await page.evaluate(() => [
      document.getElementById("analytics")!.getBoundingClientRect().top,
      document.querySelector("header")!.getBoundingClientRect().bottom,
    ]);
    expect(headingTop).toBeGreaterThanOrEqual(headerBottom);
  });

  test("pages do not download other pages' hero photographs", async ({ page }) => {
    const images: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("/images/")) images.push(r.url());
    });
    await page.goto("/contact/", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    expect(images).toEqual([]);
  });
});
