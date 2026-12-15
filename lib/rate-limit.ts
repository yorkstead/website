// Best-effort per-IP limiter for public form actions. State is per serverless
// instance, so it blunts bursts but is not a global guarantee. Pair it with a
// Vercel Firewall rate-limit rule on the form routes for a hard ceiling.

const hits = new Map<string, number[]>();
const MAX_KEYS = 5000;

export function rateLimited(key: string, limit = 5, windowMs = 10 * 60_000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) {
    for (const [storedKey, times] of hits) {
      if (!times.some((time) => now - time < windowMs)) hits.delete(storedKey);
    }
  }
  return false;
}

export function clientKey(headers: Headers, scope: string): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return `${scope}:${forwarded || headers.get("x-real-ip") || "unknown"}`;
}

export function resetRateLimits() {
  hits.clear();
}
