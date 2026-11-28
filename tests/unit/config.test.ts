import { afterEach, describe, expect, it, vi } from "vitest";

const ENV = { ...process.env };
afterEach(() => {
  process.env = { ...ENV };
  vi.resetModules();
});

async function load(env: Record<string, string | undefined>) {
  vi.resetModules();
  process.env = { ...ENV, NEXT_PUBLIC_FORMSPREE_ENDPOINT: undefined, NEXT_PUBLIC_FORMSPREE_FORM_ID: undefined, NEXT_PUBLIC_SITE_URL: undefined, ...env };
  return import("@/lib/config");
}

describe("public configuration (no credentials are invented)", () => {
  it("leaves the form unconfigured when nothing is set", async () => {
    const { formConfig } = await load({});
    expect(formConfig.configured).toBe(false);
    expect(formConfig.endpoint).toBe("");
  });

  it("accepts a Formspree endpoint and strips a trailing slash", async () => {
    const { formConfig } = await load({ NEXT_PUBLIC_FORMSPREE_ENDPOINT: "https://formspree.io/f/abcd1234/" });
    expect(formConfig.endpoint).toBe("https://formspree.io/f/abcd1234");
    expect(formConfig.configured).toBe(true);
  });

  it("rejects an endpoint that is not Formspree", async () => {
    const { formConfig } = await load({ NEXT_PUBLIC_FORMSPREE_ENDPOINT: "https://evil.example/f/abcd" });
    expect(formConfig.configured).toBe(false);
  });

  it("still accepts the legacy form-id variable", async () => {
    const { formConfig } = await load({ NEXT_PUBLIC_FORMSPREE_FORM_ID: "xyzw9876" });
    expect(formConfig.endpoint).toBe("https://formspree.io/f/xyzw9876");
  });

  it("defaults the production origin to warsawwp.com", async () => {
    const { publicConfig } = await load({});
    expect(publicConfig.siteUrl).toBe("https://warsawwp.com");
  });
});
