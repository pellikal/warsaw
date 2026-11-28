import { test as base, expect } from "@playwright/test";

/**
 * The test build sets a placeholder GA4 id (G-TEST000000), so the consent banner would
 * appear on every page and could cover controls. By default each test starts with the
 * choice "declined" already stored; analytics tests opt out with `consent: null`.
 * Requests to Google are always intercepted: nothing leaves the test machine.
 */
type Fixtures = { consent: "granted" | "denied" | null };

export const test = base.extend<Fixtures>({
  consent: ["denied", { option: true }],
  page: async ({ page, consent }, use) => {
    await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.fulfill({ status: 204, body: "" }));
    if (consent) {
      await page.addInitScript((c) => {
        try {
          window.localStorage.setItem("warsaw-analytics-consent-v1", c);
        } catch {
          /* ignore */
        }
      }, consent);
    }
    await use(page);
  },
});

export { expect };
