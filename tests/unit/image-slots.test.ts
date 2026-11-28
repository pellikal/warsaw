import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { imageSlots } from "@/content/image-slots";
import { photos } from "@/content/images";

const root = join(__dirname, "..", "..");

describe("image slot register (brief §11)", () => {
  it("every real photograph placed in a slot has alt text", () => {
    for (const [slot, def] of Object.entries(imageSlots)) {
      if (existsSync(join(root, "public", "images", `${slot}.webp`))) expect(def.alt.trim(), `${slot} alt`).not.toBe("");
    }
  });

  it("every slot used by the public pages is registered, and every registered public slot is used", () => {
    const files = ["src/components/editorial/Hero.tsx", "src/components/editorial/HomeSections.tsx", ...readdirSync(join(root, "src/app"), { recursive: true }).filter((f) => String(f).endsWith("page.tsx")).map((f) => `src/app/${f}`)];
    const used = new Set<string>();
    for (const f of files) {
      const src = readFileSync(join(root, f), "utf8");
      for (const m of src.matchAll(/(?:name|slot):\s*"([a-z0-9-]+)"|name="([a-z0-9-]+)"/g)) used.add(m[1] ?? m[2]);
    }
    const registered = Object.entries(imageSlots).filter(([, d]) => !d.page.startsWith("(parked)")).map(([k]) => k);
    expect([...used].filter((u) => !(u in imageSlots))).toEqual([]);
    expect(registered.filter((r) => !used.has(r))).toEqual([]);
  });

  it("every manifest photograph has its files, and public/images holds no orphaned or retired files", () => {
    const dir = join(root, "public", "images");
    const expected = new Set<string>();
    for (const p of Object.values(photos)) {
      expect(p.widths.at(-1), `${p.id} native width`).toBe(p.width);
      for (const w of p.widths) expected.add(`${p.id}-${w}.webp`);
      expect(p.alt.length, `${p.id} alt`).toBeGreaterThan(20);
    }
    const slotFiles = (f: string) => f.replace(/(-mobile)?\.webp$/, "") in imageSlots;
    const actual = readdirSync(dir).filter((f) => f.endsWith(".webp") && !slotFiles(f));
    expect([...expected].filter((f) => !actual.includes(f))).toEqual([]);
    expect(actual.filter((f) => !expected.has(f))).toEqual([]);
  });
});
