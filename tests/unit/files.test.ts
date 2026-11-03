import { describe, expect, it } from "vitest";
import { ALLOWED_MIME_TYPES, checkMagicBytes, checkManifest, mimeFor, safeFilename } from "@shared/files.ts";
import { readFileSync } from "node:fs";

describe("upload rules", () => {
  it("maps extensions to the single MIME type the bucket accepts", () => {
    expect(mimeFor("Schedule.XLSX")).toBe("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    expect(mimeFor("plan.dwg")).toBe("image/vnd.dwg");
    expect(mimeFor("virus.exe")).toBeNull();
    expect(mimeFor("noext")).toBeNull();
  });

  it("keeps the bucket allow-list in the migration in sync with files.ts", () => {
    const sql = readFileSync("supabase/migrations/20261103000000_init_inquiries.sql", "utf8");
    for (const mime of ALLOWED_MIME_TYPES) expect(sql).toContain(`'${mime}'`);
  });

  it("enforces count, per-file and total size limits", () => {
    expect(checkManifest([{ name: "a.pdf", size: 1 }])).toEqual({ ok: true });
    expect(checkManifest([{ name: "a.exe", size: 1 }]).ok).toBe(false);
    expect(checkManifest([{ name: "a.pdf", size: 16 * 1024 * 1024 }]).ok).toBe(false);
    expect(checkManifest([{ name: "a.pdf", size: 0 }]).ok).toBe(false);
    const total = Array.from({ length: 2 }, (_, i) => ({ name: `f${i}.pdf`, size: 13 * 1024 * 1024 }));
    expect(checkManifest(total).ok).toBe(false);
  });

  it("sanitises filenames", () => {
    expect(safeFilename("Window Schedule (final) v2.PDF")).toBe("Window-Schedule-final-v2.pdf");
    expect(safeFilename("../../etc/passwd.pdf")).toBe("etc-passwd.pdf");
    expect(safeFilename("ż.png")).toMatch(/\.png$/);
  });

  it("checks magic bytes where a format has them", () => {
    expect(checkMagicBytes("a.pdf", new TextEncoder().encode("%PDF-1.4"))).toBeNull();
    expect(checkMagicBytes("a.pdf", new TextEncoder().encode("MZ......"))).toMatch(/PDF/);
    expect(checkMagicBytes("a.png", new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toBeNull();
    expect(checkMagicBytes("a.dwg", new Uint8Array([1, 2, 3]))).toBeNull();
  });
});
