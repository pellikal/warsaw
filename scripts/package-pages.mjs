/**
 * Zips the static export for Cloudflare Pages "Direct Upload" (drag the zip into the
 * Pages dashboard). Builds first with whatever NEXT_PUBLIC_* values are in the environment
 * or .env.production.local; with none set the forms render in their "not connected" state.
 */
import { spawnSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";

const out = process.argv[2] ?? "warsaw-windows-cloudflare-pages.zip";
if (!existsSync("out/index.html")) {
  console.error("No build found in out/. Run `npm run build` first.");
  process.exit(1);
}
rmSync(out, { force: true });
const r = spawnSync("zip", ["-qr", out, "."], { cwd: "out", stdio: "inherit" });
if (r.status !== 0) process.exit(r.status ?? 1);
// zip writes relative to cwd; move it up a level
spawnSync("mv", [`out/${out}`, out]);
console.log(`Wrote ${out}`);
