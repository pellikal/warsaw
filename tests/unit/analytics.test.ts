import { afterEach, describe, expect, it, vi } from "vitest";

const ENV = { ...process.env };
type Fake = { gtagCalls: unknown[][] };

/** Minimal browser stand-in: localStorage with a consent value and a gtag spy. */
function fakeBrowser(consent: "granted" | "denied" | null): Fake {
  const store = new Map<string, string>();
  if (consent) store.set("warsaw-analytics-consent-v1", consent);
  const fake: Fake = { gtagCalls: [] };
  vi.stubGlobal("window", {
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) },
    gtag: (...args: unknown[]) => fake.gtagCalls.push(args),
  });
  return fake;
}

async function load(id: string | undefined) {
  vi.resetModules();
  process.env = { ...ENV, NEXT_PUBLIC_GA_MEASUREMENT_ID: id };
  return import("@/lib/analytics");
}

afterEach(() => {
  vi.unstubAllGlobals();
  process.env = { ...ENV };
});

describe("analytics configuration", () => {
  it("is disabled with no id or a malformed id", async () => {
    expect((await load(undefined)).analyticsEnabled).toBe(false);
    expect((await load("UA-12345-1")).analyticsEnabled).toBe(false);
    expect((await load("G-ABC")).analyticsEnabled).toBe(false);
  });

  it("is enabled with a G- measurement id", async () => {
    expect((await load("G-AB12CD34EF")).analyticsEnabled).toBe(true);
  });
});

describe("events respect consent and are not duplicated", () => {
  it("sends nothing without consent", async () => {
    const a = await load("G-AB12CD34EF");
    const fake = fakeBrowser(null);
    expect(a.track("phone_click")).toBe(false);
    expect(a.trackLead("s1", "general")).toBe(false);
    expect(fake.gtagCalls).toHaveLength(0);
  });

  it("sends nothing after a refusal", async () => {
    const a = await load("G-AB12CD34EF");
    const fake = fakeBrowser("denied");
    expect(a.track("email_click")).toBe(false);
    expect(fake.gtagCalls).toHaveLength(0);
  });

  it("sends a lead exactly once per confirmed submission", async () => {
    const a = await load("G-AB12CD34EF");
    a.__resetLeadsForTests();
    const fake = fakeBrowser("granted");
    expect(a.trackLead("submission-1", "historic-replicas")).toBe(true);
    expect(a.trackLead("submission-1", "historic-replicas")).toBe(false);
    expect(a.trackLead("submission-2", "general")).toBe(true);
    expect(fake.gtagCalls).toEqual([
      ["event", "generate_lead", { form: "general_inquiry", service: "historic-replicas" }],
      ["event", "generate_lead", { form: "general_inquiry", service: "general" }],
    ]);
  });

  it("sends nothing when analytics is not configured, even with consent", async () => {
    const a = await load(undefined);
    const fake = fakeBrowser("granted");
    expect(a.trackLead("x", "general")).toBe(false);
    expect(fake.gtagCalls).toHaveLength(0);
  });
});
