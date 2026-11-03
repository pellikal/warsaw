/**
 * Upload rules, shared by browser and server. The server is authoritative; the
 * browser uses the same rules for immediate feedback and to choose the Content-Type
 * it sends, which the Storage bucket's allow-list must match exactly.
 */

export const UPLOAD_LIMITS = {
  maxFiles: 5,
  maxBytesPerFile: 15 * 1024 * 1024,
  maxBytesTotal: 25 * 1024 * 1024,
  /** Signed upload URLs are valid for this long (Supabase default). */
  uploadUrlTtlSeconds: 2 * 60 * 60,
} as const;

/** Extension → the single MIME type we send and the bucket accepts. */
export const EXTENSION_MIME: Record<string, string> = {
  ".pdf": "application/pdf",
  ".dwg": "image/vnd.dwg",
  ".dxf": "image/vnd.dxf",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".xls": "application/vnd.ms-excel",
  ".csv": "text/csv",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

export const ALLOWED_EXTENSIONS = Object.keys(EXTENSION_MIME);
export const ALLOWED_MIME_TYPES = Array.from(new Set(Object.values(EXTENSION_MIME)));

export function extensionOf(name: string): string {
  const i = name.lastIndexOf(".");
  return i < 0 ? "" : name.slice(i).toLowerCase();
}

export function mimeFor(name: string): string | null {
  return EXTENSION_MIME[extensionOf(name)] ?? null;
}

/** Collapses a user filename to a safe object-key segment. */
export function safeFilename(name: string): string {
  const ext = extensionOf(name);
  const stem = name.slice(0, name.length - ext.length);
  const cleaned = stem
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 80);
  return `${cleaned || "file"}${ext}`;
}

export type ManifestCheck = { ok: true } | { ok: false; message: string };

/** Validates a manifest of {name,size} entries against the rules. */
export function checkManifest(files: { name: string; size: number }[]): ManifestCheck {
  if (files.length > UPLOAD_LIMITS.maxFiles) return { ok: false, message: `Attach up to ${UPLOAD_LIMITS.maxFiles} files.` };
  let total = 0;
  for (const f of files) {
    if (!mimeFor(f.name)) {
      return { ok: false, message: `"${f.name}" is not an accepted file type. Accepted: ${ALLOWED_EXTENSIONS.join(", ")}.` };
    }
    if (f.size <= 0) return { ok: false, message: `"${f.name}" is empty.` };
    if (f.size > UPLOAD_LIMITS.maxBytesPerFile) return { ok: false, message: `"${f.name}" is larger than 15 MB.` };
    total += f.size;
  }
  if (total > UPLOAD_LIMITS.maxBytesTotal) {
    return { ok: false, message: "Attachments exceed 25 MB in total. Send larger sets by file-transfer link in the notes." };
  }
  return { ok: true };
}

/**
 * Magic-byte signatures for the formats that have them. DWG/DXF/CSV/XLS have no
 * reliable signature we can check cheaply in the browser, so they are skipped.
 * Returns null when the header is consistent with the extension or unknown,
 * otherwise a message. This is a courtesy check, not a security boundary.
 */
export function checkMagicBytes(name: string, header: Uint8Array): string | null {
  const ext = extensionOf(name);
  const starts = (...bytes: number[]) => bytes.every((b, i) => header[i] === b);
  const ascii = (s: string) => starts(...Array.from(s).map((c) => c.charCodeAt(0)));
  switch (ext) {
    case ".pdf":
      return ascii("%PDF") ? null : `"${name}" does not look like a PDF.`;
    case ".png":
      return starts(0x89, 0x50, 0x4e, 0x47) ? null : `"${name}" does not look like a PNG image.`;
    case ".jpg":
    case ".jpeg":
      return starts(0xff, 0xd8, 0xff) ? null : `"${name}" does not look like a JPEG image.`;
    case ".xlsx":
      return starts(0x50, 0x4b, 0x03, 0x04) ? null : `"${name}" does not look like an Excel workbook.`;
    default:
      return null;
  }
}
