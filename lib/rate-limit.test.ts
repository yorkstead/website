import { beforeEach, describe, expect, test } from "bun:test";
import {
  CLEANUP_BUDGET,
  MAX_KEYS,
  clientKey,
  getRateLimitCacheSize,
  getRateLimitStats,
  rateLimited,
  resetRateLimits,
} from "@/lib/rate-limit";

describe("rate limiter", () => {
  beforeEach(resetRateLimits);

  test("blocks after the limit and recovers after the window", () => {
    for (let i = 0; i < 3; i++) expect(rateLimited("a", 3, 1000, 100 + i)).toBe(false);
    expect(rateLimited("a", 3, 1000, 200)).toBe(true);
    expect(rateLimited("b", 3, 1000, 200)).toBe(false);
    expect(rateLimited("a", 3, 1000, 5000)).toBe(false);
  });

  test("keys on the first forwarded address and separates contact and nonprofit scopes", () => {
    const headers = new Headers({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" });
    const contactKey = clientKey(headers, "contact");
    const nonprofitKey = clientKey(headers, "nonprofit");
    expect(contactKey).toBe("contact:1.2.3.4");
    expect(nonprofitKey).toBe("nonprofit:1.2.3.4");
    expect(clientKey(new Headers(), "contact")).toBe("contact:unknown");

    for (let i = 0; i < 5; i++) {
      expect(rateLimited(contactKey, 5, 10 * 60_000, 1_000 + i)).toBe(false);
    }
    expect(rateLimited(contactKey, 5, 10 * 60_000, 2_000)).toBe(true);
    expect(rateLimited(nonprofitKey, 5, 10 * 60_000, 2_000)).toBe(false);
  });

  test("processes 20,000 distinct client keys within one window without ever exceeding MAX_KEYS", () => {
    const baseNow = 1_700_000_000_000;
    const windowMs = 10 * 60_000;
    let allowed = 0;
    let rejected = 0;
    let observedMaxSize = 0;

    for (let i = 0; i < 20_000; i++) {
      const limited = rateLimited(`contact:198.51.100.${i}`, 5, windowMs, baseNow + i);
      if (limited) rejected++;
      else allowed++;

      const size = getRateLimitCacheSize();
      if (size > observedMaxSize) observedMaxSize = size;
      expect(size).toBeLessThanOrEqual(MAX_KEYS);
    }

    expect(observedMaxSize).toBe(MAX_KEYS);
    expect(allowed).toBe(MAX_KEYS);
    expect(rejected).toBe(20_000 - MAX_KEYS);
    expect(getRateLimitCacheSize()).toBe(MAX_KEYS);
  });

  test("active rate-limit records cannot be displaced to bypass limits", () => {
    const baseNow = 1_700_000_000_000;
    const windowMs = 10 * 60_000;
    const attacker = "contact:attacker";

    for (let i = 0; i < 5; i++) {
      expect(rateLimited(attacker, 5, windowMs, baseNow + i)).toBe(false);
    }
    expect(rateLimited(attacker, 5, windowMs, baseNow + 10)).toBe(true);

    for (let i = 0; i < 15_000; i++) {
      rateLimited(`contact:flood-${i}`, 5, windowMs, baseNow + 20 + i);
      expect(getRateLimitCacheSize()).toBeLessThanOrEqual(MAX_KEYS);
    }

    expect(rateLimited(attacker, 5, windowMs, baseNow + 20_000)).toBe(true);
    expect(getRateLimitCacheSize()).toBe(MAX_KEYS);
  });

  test("existing clients remain accurately rate-limited when the cache is full", () => {
    const baseNow = 1_700_000_000_000;
    const windowMs = 10 * 60_000;
    const existing = "contact:existing-client";

    for (let i = 0; i < 3; i++) {
      expect(rateLimited(existing, 5, windowMs, baseNow + i)).toBe(false);
    }

    for (let i = 0; i < MAX_KEYS - 1; i++) {
      expect(rateLimited(`contact:filler-${i}`, 5, windowMs, baseNow + 10 + i)).toBe(false);
    }
    expect(getRateLimitCacheSize()).toBe(MAX_KEYS);

    // New untracked keys fail closed when all MAX_KEYS slots are active.
    expect(rateLimited("contact:untracked", 5, windowMs, baseNow + 6000)).toBe(true);
    expect(getRateLimitCacheSize()).toBe(MAX_KEYS);

    // Existing client still gets remaining 2 requests, then is blocked on the 6th.
    expect(rateLimited(existing, 5, windowMs, baseNow + 6001)).toBe(false);
    expect(rateLimited(existing, 5, windowMs, baseNow + 6002)).toBe(false);
    expect(rateLimited(existing, 5, windowMs, baseNow + 6003)).toBe(true);
    expect(getRateLimitCacheSize()).toBe(MAX_KEYS);
  });

  test("reclaims expired entries and keeps cleanup work strictly bounded under sustained traffic", () => {
    const baseNow = 1_700_000_000_000;
    const windowMs = 10 * 60_000;

    for (let i = 0; i < MAX_KEYS; i++) {
      expect(rateLimited(`contact:old-${i}`, 5, windowMs, baseNow)).toBe(false);
    }
    expect(getRateLimitCacheSize()).toBe(MAX_KEYS);

    // All 5,000 entries expire simultaneously; sustained traffic reclaims them incrementally
    // without ever exceeding CLEANUP_BUDGET work on a single request.
    const afterExpiry = baseNow + windowMs + 1;
    for (let i = 0; i < 500; i++) {
      expect(rateLimited(`contact:fresh-${i}`, 5, windowMs, afterExpiry + i)).toBe(false);
      expect(getRateLimitCacheSize()).toBeLessThanOrEqual(MAX_KEYS);
    }

    const stats = getRateLimitStats();
    expect(stats.maxCleanupSteps).toBeLessThanOrEqual(CLEANUP_BUDGET);
    expect(stats.maxCleanupSteps).toBeGreaterThan(0);

    resetRateLimits();
    expect(getRateLimitCacheSize()).toBe(0);
    expect(getRateLimitStats().maxCleanupSteps).toBe(0);
  });
});
