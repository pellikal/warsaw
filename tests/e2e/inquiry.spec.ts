import type { Page, Route } from "@playwright/test";
import { expect, test } from "./fixtures";

/**
 * The single general inquiry form (brief §9), against a mocked Formspree endpoint.
 * The test build points at https://formspree.io/f/testform; nothing is really sent.
 */
const FORMSPREE = "https://formspree.io/f/testform";

async function mockFormspree(page: Page, respond: (route: Route) => Promise<void>) {
  const bodies: Record<string, string>[] = [];
  await page.route(FORMSPREE, async (route) => {
    bodies.push(JSON.parse(route.request().postData() ?? "{}"));
    await respond(route);
  });
  return bodies;
}

async function fillRequired(page: Page, service?: string) {
  const form = page.getByTestId("inquiry-form");
  await form.getByLabel("Full name").fill("Ada Lovelace");
  await form.getByLabel("Email address").fill("ada@example.com");
  await form.getByLabel("Phone number").fill("516-555-0100");
  if (service) await form.getByLabel("Requested service").selectOption(service);
}

test.describe("inquiry form", () => {
  for (const [slug, label] of [
    ["modern-windows", "Modern / Commercial Windows"],
    ["historic-replicas", "Historic Window Replicas"],
    ["window-restoration", "Historic Window Restoration"],
    ["professional", "Architectural / Professional Inquiry"],
    ["general", "General Inquiry"],
  ]) {
    test(`?service=${slug} preselects "${label}"`, async ({ page }) => {
      await page.goto(`/contact/?service=${slug}#inquiry`);
      await expect(page.getByLabel("Requested service")).toHaveValue(slug);
      await expect(page.getByLabel("Requested service").locator("option:checked")).toHaveText(label);
    });
  }

  test("an unknown ?service= value is ignored", async ({ page }) => {
    await page.goto("/contact/?service=showroom");
    await expect(page.getByLabel("Requested service")).toHaveValue("");
  });

  test("service buttons across the site lead to the form with the right service", async ({ page }) => {
    await page.goto("/window-restoration/");
    await page.locator("#assessment").getByRole("link", { name: "Request an assessment" }).click();
    await expect(page).toHaveURL(/\/contact\/\?service=window-restoration#inquiry$/);
    await expect(page.getByLabel("Requested service")).toHaveValue("window-restoration");
  });

  test("the For Professionals form starts on the professional service", async ({ page }) => {
    await page.goto("/for-professionals/");
    await expect(page.getByTestId("inquiry-form").getByLabel("Requested service")).toHaveValue("professional");
  });

  test("has labelled required and optional fields and a privacy link", async ({ page }) => {
    await page.goto("/contact/");
    const form = page.getByTestId("inquiry-form");
    for (const name of ["Full name", "Email address", "Phone number", "Requested service"]) {
      await expect(form.getByLabel(name)).toHaveAttribute("required", "");
    }
    for (const name of ["Company name", "Project location", "Project description"]) {
      await expect(form.getByLabel(name)).not.toHaveAttribute("required", "");
    }
    await expect(form.getByRole("link", { name: "privacy policy" })).toHaveAttribute("href", "/privacy/");
    // The honeypot is off-screen, out of the tab order and hidden from assistive technology.
    const honeypot = form.locator('input[name="_gotcha"]');
    await expect(honeypot).toHaveAttribute("tabindex", "-1");
    await expect(honeypot.locator("xpath=..")).toHaveAttribute("aria-hidden", "true");
    expect((await honeypot.boundingBox())?.x ?? 0).toBeLessThan(0);
  });

  test("empty submit shows four errors, focuses the first, and sends nothing", async ({ page }) => {
    const bodies = await mockFormspree(page, (r) => r.fulfill({ status: 200, json: { ok: true } }));
    await page.goto("/contact/");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-invalid")).toContainText("4 fields need attention");
    await expect(page.getByLabel("Full name")).toBeFocused();
    for (const name of ["Full name", "Email address", "Phone number", "Requested service"]) {
      await expect(page.getByLabel(name)).toHaveAttribute("aria-invalid", "true");
    }
    expect(bodies).toHaveLength(0);
  });

  test("an incomplete phone number is explained, and the error clears when fixed", async ({ page }) => {
    await page.goto("/contact/");
    await fillRequired(page, "general");
    await page.getByLabel("Phone number").fill("555-0100");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByText("Enter a full phone number, including area code.")).toBeVisible();
    await page.getByLabel("Phone number").fill("516-555-0100");
    await expect(page.getByLabel("Phone number")).toHaveAttribute("aria-invalid", "false");
  });

  test("shows success only after Formspree confirms, and sends every field", async ({ page }) => {
    const bodies = await mockFormspree(page, (r) => r.fulfill({ status: 200, json: { ok: true, next: "https://formspree.io/thanks" } }));
    await page.goto("/contact/?service=historic-replicas");
    await fillRequired(page);
    await page.getByLabel("Company name").fill("Lovelace Architects");
    await page.getByLabel("Project location").fill("Park Slope, Brooklyn");
    await page.getByLabel("Project description").fill("Twelve double-hung windows on a landmarked brownstone.");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-success")).toContainText("Your inquiry has been sent");
    await expect(page.getByRole("heading", { name: "Thank you. Your inquiry has been sent." })).toBeFocused();
    expect(bodies).toHaveLength(1);
    expect(bodies[0]).toMatchObject({
      name: "Ada Lovelace",
      email: "ada@example.com",
      phone: "516-555-0100",
      service: "Historic Window Replicas",
      company: "Lovelace Architects",
      project_location: "Park Slope, Brooklyn",
      project_description: "Twelve double-hung windows on a landmarked brownstone.",
      submitted_from: "/contact/",
      _gotcha: "",
    });
  });

  test("a 200 without { ok: true } is not treated as success", async ({ page }) => {
    await mockFormspree(page, (r) => r.fulfill({ status: 200, json: {} }));
    await page.goto("/contact/");
    await fillRequired(page, "general");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-error")).toBeVisible();
    await expect(page.getByTestId("inquiry-success")).toHaveCount(0);
  });

  test("Formspree validation errors are shown to the visitor", async ({ page }) => {
    await mockFormspree(page, (r) => r.fulfill({ status: 422, json: { errors: [{ field: "email", message: "should be an email" }] } }));
    await page.goto("/contact/");
    await fillRequired(page, "general");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-error")).toContainText("should be an email");
    await expect(page.getByTestId("inquiry-error").getByRole("link", { name: "516-661-0183" })).toBeVisible();
  });

  test("a network failure keeps the entries and allows a retry", async ({ page }) => {
    let attempt = 0;
    const bodies = await mockFormspree(page, async (r) => {
      attempt += 1;
      if (attempt === 1) await r.abort("failed");
      else await r.fulfill({ status: 200, json: { ok: true } });
    });
    await page.goto("/contact/");
    await fillRequired(page, "modern-windows");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-error")).toContainText("could not reach");
    await expect(page.getByLabel("Full name")).toHaveValue("Ada Lovelace");
    await page.getByTestId("inquiry-submit").click();
    await expect(page.getByTestId("inquiry-success")).toBeVisible();
    expect(bodies).toHaveLength(2);
  });

  test("while sending, the button is busy and a double click sends once", async ({ page }) => {
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    const bodies = await mockFormspree(page, async (r) => {
      await gate;
      await r.fulfill({ status: 200, json: { ok: true } });
    });
    await page.goto("/contact/");
    await fillRequired(page, "general");
    const submit = page.getByTestId("inquiry-submit");
    await submit.dblclick();
    await expect(submit).toHaveText("Sending…");
    await expect(submit).toHaveAttribute("aria-disabled", "true");
    await expect(submit).toHaveAttribute("aria-busy", "true");
    await expect(submit).toBeFocused(); // focus is not dropped while sending
    release();
    await expect(page.getByTestId("inquiry-success")).toBeVisible();
    expect(bodies).toHaveLength(1);
  });

  test("the form is usable by keyboard alone", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard flow on desktop");
    const bodies = await mockFormspree(page, (r) => r.fulfill({ status: 200, json: { ok: true } }));
    await page.goto("/contact/");
    await page.getByLabel("Full name").focus();
    await page.keyboard.type("Ada Lovelace");
    await page.keyboard.press("Tab");
    await page.keyboard.type("ada@example.com");
    await page.keyboard.press("Tab");
    await page.keyboard.type("516-555-0100");
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Requested service")).toBeFocused();
    await page.getByLabel("Requested service").selectOption("general");
    await page.getByLabel("Project description").focus();
    await page.keyboard.press("Tab"); // privacy link
    await page.keyboard.press("Tab"); // submit
    await expect(page.getByTestId("inquiry-submit")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("inquiry-success")).toBeVisible();
    expect(bodies).toHaveLength(1);
  });
});
