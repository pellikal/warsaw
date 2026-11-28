import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { imageSlots, type ImageSlot } from "@/content/image-slots";
import { photos } from "@/content/images";
import { parseWebpSize, webpSize } from "@/lib/webp-size";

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
    // Slot files: <slot>.webp, <slot>-mobile.webp and responsive copies <slot>-<width>.webp.
    const slotFiles = (f: string) => f.replace(/(-mobile|-\d{3,})?\.webp$/, "") in imageSlots;
    const actual = readdirSync(dir).filter((f) => f.endsWith(".webp") && !slotFiles(f));
    expect([...expected].filter((f) => !actual.includes(f))).toEqual([]);
    expect(actual.filter((f) => !expected.has(f))).toEqual([]);
  });

  it("every slot still waiting for a photograph has its file name and brief in IMAGE_REQUIREMENTS.md", () => {
    const doc = readFileSync(join(root, "IMAGE_REQUIREMENTS.md"), "utf8");
    const outstanding = Object.entries(imageSlots).filter(([, d]) => "subject" in d && d.subject);
    for (const [slot] of outstanding) expect(doc, slot).toContain(`public/images/${slot}.webp`);
  });

  it("every photograph saved in a slot has alt text, a provenance and no outstanding subject", () => {
    for (const [slot, def] of Object.entries(imageSlots) as [string, ImageSlot][]) {
      if (!existsSync(join(root, "public", "images", `${slot}.webp`))) continue;
      expect(def.alt.trim().length, `${slot} alt`).toBeGreaterThan(20);
      expect(def.provenance, `${slot} provenance`).toBeDefined();
      expect(def.subject, `${slot} is filled, so it is no longer outstanding`).toBeUndefined();
    }
  });
});

describe("WebP size reader (slot photographs)", () => {
  it("reads the size of every manifest photograph's largest file", () => {
    for (const p of Object.values(photos)) {
      expect(webpSize(join(root, "public", "images", `${p.id}-${p.width}.webp`)), p.id).toEqual({ width: p.width, height: p.height });
    }
  });

  it("reads lossless (VP8L) and extended (VP8X) headers, and rejects other files", () => {
    const header = (chunk: string, body: number[]) => {
      const b = new Uint8Array(30);
      b.set([..."RIFF"].map((c) => c.charCodeAt(0)), 0);
      b.set([..."WEBP"].map((c) => c.charCodeAt(0)), 8);
      b.set([...chunk].map((c) => c.charCodeAt(0)), 12);
      b.set(body, 20);
      return b;
    };
    // VP8L: signature 0x2f, then 14-bit width-1 and height-1, little-endian bit packing.
    const bits = (1200 - 1) | ((800 - 1) << 14);
    expect(parseWebpSize(header("VP8L", [0x2f, bits & 0xff, (bits >> 8) & 0xff, (bits >> 16) & 0xff, (bits >> 24) & 0xff]))).toEqual({ width: 1200, height: 800 });
    // VP8X: 24-bit width-1 and height-1 at bytes 24 and 27.
    expect(parseWebpSize(header("VP8X", [0, 0, 0, 0, 2399 & 0xff, 2399 >> 8, 0, 1599 & 0xff, 1599 >> 8, 0]))).toEqual({ width: 2400, height: 1600 });
    expect(parseWebpSize(new Uint8Array(30))).toBeNull();
  });
});
