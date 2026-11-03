/**
 * Small crypto helpers on WebCrypto, so they run identically in Deno, Node 22 and browsers.
 */

const enc = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  const b64 = typeof btoa === "function" ? btoa(s) : Buffer.from(s, "binary").toString("base64");
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(input));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmac(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Finalize token: lets the browser that created an inquiry finish it (and nobody else),
 * without a user account. Bound to the inquiry id and an expiry.
 */
export async function signFinalizeToken(secret: string, inquiryId: string, expiresAtMs: number): Promise<string> {
  const payload = `${inquiryId}.${expiresAtMs}`;
  const sig = await hmac(secret, payload);
  return `${payload}.${sig}`;
}

export async function verifyFinalizeToken(secret: string, token: string, inquiryId: string, nowMs = Date.now()): Promise<boolean> {
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [id, expStr, sig] = parts;
  const exp = Number(expStr);
  if (id !== inquiryId || !Number.isFinite(exp) || exp < nowMs) return false;
  const expected = await hmac(secret, `${id}.${exp}`);
  return timingSafeEqual(expected, sig);
}

/** Rate-limit key for an IP: hashed with a salt and the day, so raw addresses are never stored. */
export async function ipKey(ip: string, salt: string, now = new Date()): Promise<string> {
  const day = now.toISOString().slice(0, 10);
  return `ip:${(await sha256Hex(`${salt}:${day}:${ip}`)).slice(0, 32)}`;
}

export async function emailKey(email: string, salt: string): Promise<string> {
  return `email:${(await sha256Hex(`${salt}:${email.trim().toLowerCase()}`)).slice(0, 32)}`;
}

/** Reference numbers: WW-YYYYMMDD-XXXX with an unambiguous alphabet. */
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeReference(now = new Date(), random: () => number = Math.random): string {
  const stamp = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;
  let suffix = "";
  for (let i = 0; i < 4; i++) suffix += ALPHABET[Math.floor(random() * ALPHABET.length)];
  return `WW-${stamp}-${suffix}`;
}

export const REFERENCE_PATTERN = /^WW-\d{8}-[A-HJ-NP-Z2-9]{4}$/;
