import { defineConfig, devices } from "@playwright/test";

/**
 * Three projects:
 *  - desktop / mobile: the exported site served statically with every external service
 *    (Supabase, Turnstile, Formspree) mocked at the network layer. Runs anywhere.
 *  - integration: the same site against a real local Supabase stack (Docker) with the
 *    Edge Functions served locally. Runs in CI; see .github/workflows/integration.yml.
 *
 * Build first: `npm run build:test` (placeholder public config) or `npm run build` with
 * real NEXT_PUBLIC_* values for the integration project.
 */
const baseURL = process.env.BASE_URL ?? "http://localhost:4173";

export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL ?? "chrome",
    launchOptions: { args: ["--no-sandbox", "--disable-dev-shm-usage"] },
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", testDir: "./tests/e2e", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", testDir: "./tests/e2e", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: "integration", testDir: "./tests/future/integration", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "node scripts/serve-static.mjs", url: "http://localhost:4173/", reuseExistingServer: true, timeout: 30_000 },
});
