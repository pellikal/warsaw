/** HTTP helpers for Edge Functions: CORS, JSON responses, body limits. */

export const MAX_JSON_BYTES = 64 * 1024;

export function corsHeaders(origin: string | null, allowed: string[]): Record<string, string> {
  // With no allow-list configured (local development) reflect the caller's origin.
  const allowOrigin = allowed.length === 0 ? origin ?? "*" : origin && allowed.includes(origin) ? origin : allowed[0];
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

export function originAllowed(origin: string | null, allowed: string[]): boolean {
  if (allowed.length === 0) return true; // local development
  if (!origin) return true; // non-browser clients: gated by Turnstile and rate limits instead
  return allowed.includes(origin);
}

export function json(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    public extra: Record<string, unknown> = {},
  ) {
    super(message);
  }
}

export async function readJson(req: Request): Promise<unknown> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_JSON_BYTES) throw new HttpError(413, "Request body too large.");
  const text = await req.text();
  if (text.length > MAX_JSON_BYTES) throw new HttpError(413, "Request body too large.");
  try {
    return JSON.parse(text);
  } catch {
    throw new HttpError(400, "Request body must be JSON.");
  }
}

export function clientIp(req: Request): string {
  const cf = req.headers.get("cf-connecting-ip");
  if (cf) return cf.trim();
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return "0.0.0.0";
}
