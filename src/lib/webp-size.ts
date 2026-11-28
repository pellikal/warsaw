import { closeSync, openSync, readSync } from "node:fs";

/**
 * Pixel size of a WebP file, read from its header (lossy VP8, lossless VP8L or extended VP8X).
 * Build-time only: used for photographs saved into image slots, so their <img> carries its
 * real intrinsic size. Returns null for anything that is not a WebP file.
 */
export function webpSize(path: string): { width: number; height: number } | null {
  const b = Buffer.alloc(30);
  const fd = openSync(path, "r");
  try {
    readSync(fd, b, 0, 30, 0);
  } finally {
    closeSync(fd);
  }
  return parseWebpSize(b);
}

export function parseWebpSize(b: Uint8Array): { width: number; height: number } | null {
  const tag = (o: number, n: number) => String.fromCharCode(...b.subarray(o, o + n));
  if (b.length < 30 || tag(0, 4) !== "RIFF" || tag(8, 4) !== "WEBP") return null;
  const chunk = tag(12, 4);
  if (chunk === "VP8 ") {
    return { width: (b[26] | (b[27] << 8)) & 0x3fff, height: (b[28] | (b[29] << 8)) & 0x3fff };
  }
  if (chunk === "VP8L") {
    if (b[20] !== 0x2f) return null;
    return {
      width: 1 + (((b[22] & 0x3f) << 8) | b[21]),
      height: 1 + (((b[24] & 0x0f) << 10) | (b[23] << 2) | ((b[22] & 0xc0) >> 6)),
    };
  }
  if (chunk === "VP8X") {
    return { width: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), height: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
  }
  return null;
}
