/**
 * Captures full-page screenshots of every route at the brief's viewport widths
 * using Chrome through Playwright. Run against the static export:
 *   npm run build:test && npm run serve &
 *   BASE_URL=http://localhost:4173 npm run screenshots
 * Output: screenshots/<route>-<width>.png, plus a mobile menu-open capture.
 */
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:4173";
const OUT = process.env.OUT_DIR ?? "screenshots";
const widths = (process.env.WIDTHS ?? "375,390,768,1024,1440,1920").split(",").map(Number);
const routes = (
  process.env.ROUTES ??
  "/,/modern-windows/,/historic-replicas/,/window-restoration/,/for-professionals/,/our-approach/,/showroom/,/request-a-quote/,/request-a-quote/modern-windows/,/request-a-quote/historic-replicas/,/request-a-quote/restoration/,/contact/"
).split(",");

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  channel: process.env.PW_CHANNEL ?? "chrome",
  executablePath: process.env.CHROME_PATH || undefined,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const issues = [];
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  for (const route of routes) {
    const name = route === "/" ? "home" : route.replace(/^\/|\/$/g, "").replace(/\//g, "-");
    await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(800); // let the hero entrance settle
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) issues.push(`${route} @${width}: horizontal overflow ${overflow}px`);
    await page.screenshot({ path: `${OUT}/${name}-${width}.png`, fullPage: true });
  }
  if (width < 1024) {
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/home-${width}-menu-open.png`, fullPage: false });
  }
  await context.close();
}
await browser.close();

if (issues.length) {
  console.log("Layout issues found:\n" + issues.map((i) => ` - ${i}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Captured ${routes.length * widths.length} screenshots with no horizontal overflow.`);
}
