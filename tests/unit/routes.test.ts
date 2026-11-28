import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { publicRoutes } from "@/lib/routes";

describe("public route list (brief §4)", () => {
  it("matches the pages under src/app exactly, so the sitemap cannot drift", () => {
    const appDir = join(__dirname, "..", "..", "src", "app");
    const pages = readdirSync(appDir, { recursive: true })
      .map(String)
      .filter((f) => f.endsWith("page.tsx") && !f.split(/[\\/]/).some((seg) => seg.startsWith("_")))
      .map((f) => {
        const dir = f.replace(/[\\/]?page\.tsx$/, "");
        return dir ? `/${dir.replace(/\\/g, "/")}/` : "/";
      })
      .sort();
    expect(publicRoutes.map((r) => r.path).sort()).toEqual(pages);
  });

  it("does not include parked pages", () => {
    for (const parked of ["/showroom/", "/resources/", "/request-a-quote/", "/projects/"]) {
      expect(publicRoutes.some((r) => r.path.startsWith(parked))).toBe(false);
    }
  });
});
