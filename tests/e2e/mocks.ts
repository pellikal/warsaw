/**
 * Network-level mocks for the external services the static site talks to. Every mock
 * records the requests it receives so tests can assert on payloads.
 */
import type { Page, Route } from "@playwright/test";
import { mimeFor } from "../../supabase/functions/_shared/files.ts";

export const SUPABASE = "https://test-project.supabase.co";

export async function mockTurnstile(page: Page) {
  await page.route("https://challenges.cloudflare.com/turnstile/v0/api.js*", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `window.turnstile = {
        render: function (el, opts) { el.setAttribute('data-rendered', '1'); setTimeout(function () { opts.callback('test-turnstile-token'); }, 0); return 'w1'; },
        reset: function () {}, remove: function () {}
      };`,
    }),
  );
}

export type SupabaseMockOptions = {
  /** Status codes to return for successive inquiry-create calls before succeeding. */
  createFailures?: number[];
  /** Body for a non-retryable create failure (used with createFailures). */
  createErrorBody?: Record<string, unknown>;
  /** File names whose uploads should fail (every attempt) until `healUploads()` is called. */
  failUploads?: string[];
  reference?: string;
};

export function mockSupabase(page: Page, opts: SupabaseMockOptions = {}) {
  const state = {
    createRequests: [] as Record<string, unknown>[],
    finalizeRequests: [] as Record<string, unknown>[],
    uploads: [] as { path: string; contentType: string; size: number }[],
    failing: new Set(opts.failUploads ?? []),
    createFailures: [...(opts.createFailures ?? [])],
    reference: opts.reference ?? "WW-20261103-TEST",
    inquiryId: "123e4567-e89b-42d3-a456-426614174000",
    token: "123e4567-e89b-42d3-a456-426614174000.9999999999999.sig",
    manifest: [] as { name: string; size: number }[],
    uploaded: new Set<string>(),
    healUploads() {
      state.failing.clear();
    },
  };

  const grants = (names: string[]) =>
    names.map((name, i) => ({ attachmentId: `att-${i}`, name, path: `2026/11/${state.inquiryId}/att-${i}-${name}`, token: `tok-${i}`, contentType: mimeFor(name) ?? "application/octet-stream" }));

  page.route(`${SUPABASE}/functions/v1/inquiry-create`, async (route: Route) => {
    const body = route.request().postDataJSON();
    state.createRequests.push(body);
    if (state.createFailures.length) {
      const status = state.createFailures.shift() as number;
      return route.fulfill({ status, contentType: "application/json", body: JSON.stringify(opts.createErrorBody ?? { error: status === 429 ? "Too many submissions for now. Please try again later or email us directly." : "Temporary failure" }) });
    }
    state.manifest = body.files ?? [];
    const hasFiles = state.manifest.length > 0;
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        status: hasFiles ? "pending_files" : "received",
        reference: state.reference,
        inquiryId: state.inquiryId,
        finalizeToken: state.token,
        uploads: hasFiles ? grants(state.manifest.map((f) => f.name)) : [],
      }),
    });
  });

  page.route(`${SUPABASE}/storage/v1/object/upload/sign/inquiry-files/**`, async (route: Route) => {
    const url = new URL(route.request().url());
    const path = decodeURIComponent(url.pathname.replace("/storage/v1/object/upload/sign/inquiry-files/", ""));
    const name = path.split("/").pop()!.replace(/^att-\d+-/, "");
    if (state.failing.has(name)) return route.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ statusCode: "500", error: "Internal", message: "simulated storage failure" }) });
    // supabase-js sends a multipart body; the file part carries the Content-Type the bucket checks.
    const raw = route.request().postDataBuffer()?.toString("latin1") ?? "";
    const part = raw.match(/filename="[^"]*"\r\nContent-Type:\s*([^\r\n]+)/i);
    state.uploads.push({ path, contentType: part?.[1] ?? route.request().headers()["content-type"] ?? "", size: raw.length });
    state.uploaded.add(name);
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ Key: `inquiry-files/${path}` }) });
  });

  page.route(`${SUPABASE}/functions/v1/inquiry-finalize`, async (route: Route) => {
    const body = route.request().postDataJSON();
    state.finalizeRequests.push(body);
    if (body.action === "retry-uploads") {
      const missing = state.manifest.filter((f) => !state.uploaded.has(f.name)).map((f) => f.name);
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ status: "received", reference: state.reference, inquiryId: state.inquiryId, uploads: grants(missing) }) });
    }
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        status: "received",
        reference: state.reference,
        inquiryId: state.inquiryId,
        files: state.manifest.map((f, i) => ({ attachmentId: `att-${i}`, name: f.name, status: state.uploaded.has(f.name) ? "uploaded" : "missing" })),
      }),
    });
  });

  return state;
}

export function mockFormspree(page: Page, opts: { status?: number; body?: unknown } = {}) {
  const state = { requests: [] as Record<string, unknown>[] };
  page.route("https://formspree.io/f/testform", (route) => {
    state.requests.push(route.request().postDataJSON());
    return route.fulfill({ status: opts.status ?? 200, contentType: "application/json", body: JSON.stringify(opts.body ?? { ok: true }) });
  });
  return state;
}

export const pdf = (name = "window-schedule.pdf") => ({ name, mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n%mock content\n") });
export const png = (name = "front.png") => ({ name, mimeType: "image/png", buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]) });
export const dwg = (name = "elevations.dwg") => ({ name, mimeType: "application/octet-stream", buffer: Buffer.from("AC1032mock") });
export const exe = (name = "schedule.exe") => ({ name, mimeType: "application/octet-stream", buffer: Buffer.from("MZ") });
