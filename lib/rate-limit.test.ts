import { beforeEach, describe, expect, test } from "bun:test";
import { clientKey, rateLimited, resetRateLimits } from "@/lib/rate-limit";

describe("rate limiter", () => {
  beforeEach(resetRateLimits);

  test("blocks after the limit and recovers after the window", () => {
    for (let i = 0; i < 3; i++) expect(rateLimited("a", 3, 1000, 100 + i)).toBe(false);
    expect(rateLimited("a", 3, 1000, 200)).toBe(true);
    expect(rateLimited("b", 3, 1000, 200)).toBe(false);
    expect(rateLimited("a", 3, 1000, 5000)).toBe(false);
  });

  test("keys on the first forwarded address", () => {
    const headers = new Headers({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" });
    expect(clientKey(headers, "contact")).toBe("contact:1.2.3.4");
    expect(clientKey(new Headers(), "contact")).toBe("contact:unknown");
  });
});
