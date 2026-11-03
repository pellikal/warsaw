/** Runs `next build` with NEXT_PUBLIC_* values from the given env file (placeholders for tests). */
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const file = process.argv[2] ?? ".env.test";
const env = { ...process.env };
for (const line of readFileSync(file, "utf8").split("\n")) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
  if (m && !line.trim().startsWith("#")) env[m[1]] = m[2];
}
const r = spawnSync("npx", ["next", "build"], { stdio: "inherit", env: { ...env, NEXT_TELEMETRY_DISABLED: "1" } });
process.exit(r.status ?? 1);
