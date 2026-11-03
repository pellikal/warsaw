/** Type-checks every Supabase Edge Function with Deno (installed as a dev dependency). */
import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";

const dirs = readdirSync("supabase/functions", { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
  .map((d) => d.name);
let failed = false;
for (const fn of dirs) {
  const r = spawnSync("npx", ["deno", "check", "index.ts"], { cwd: `supabase/functions/${fn}`, stdio: "inherit" });
  console.log(`${r.status === 0 ? "ok  " : "FAIL"} ${fn}`);
  if (r.status !== 0) failed = true;
}
process.exit(failed ? 1 : 0);
