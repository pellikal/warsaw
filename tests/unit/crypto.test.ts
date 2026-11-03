import { describe, expect, it } from "vitest";
import { emailKey, ipKey, makeReference, REFERENCE_PATTERN, signFinalizeToken, verifyFinalizeToken } from "@shared/crypto.ts";

describe("finalize tokens", () => {
  const secret = "test-secret-at-least-32-characters-long";
  const id = "123e4567-e89b-42d3-a456-426614174000";

  it("round-trips and binds to the inquiry id", async () => {
    const token = await signFinalizeToken(secret, id, Date.now() + 60_000);
    expect(await verifyFinalizeToken(secret, token, id)).toBe(true);
    expect(await verifyFinalizeToken(secret, token, "223e4567-e89b-42d3-a456-426614174000")).toBe(false);
    expect(await verifyFinalizeToken("other-secret-at-least-32-characters-long", token, id)).toBe(false);
  });

  it("expires and rejects tampering", async () => {
    const token = await signFinalizeToken(secret, id, Date.now() - 1);
    expect(await verifyFinalizeToken(secret, token, id)).toBe(false);
    const good = await signFinalizeToken(secret, id, Date.now() + 60_000);
    expect(await verifyFinalizeToken(secret, good.slice(0, -2) + "zz", id)).toBe(false);
    expect(await verifyFinalizeToken(secret, "garbage", id)).toBe(false);
  });
});

describe("rate-limit keys and references", () => {
  it("hashes IPs with a daily salt and never contains the address", async () => {
    const k = await ipKey("203.0.113.9", "salt", new Date("2026-11-03T12:00:00Z"));
    expect(k).toMatch(/^ip:[0-9a-f]{32}$/);
    expect(k).not.toContain("203");
    const next = await ipKey("203.0.113.9", "salt", new Date("2026-11-04T12:00:00Z"));
    expect(next).not.toBe(k);
    expect(await emailKey("A@B.com", "salt")).toBe(await emailKey("a@b.com ", "salt"));
  });

  it("formats references", () => {
    const ref = makeReference(new Date("2026-11-03T12:00:00Z"), () => 0);
    expect(ref).toBe("WW-20261103-AAAA");
    expect(REFERENCE_PATTERN.test(makeReference())).toBe(true);
  });
});
