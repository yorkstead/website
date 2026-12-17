// Best-effort per-IP limiter for public form actions.
//
// Per-instance limitation:
//   State is stored in-memory per serverless instance, so it blunts bursts on
//   a single instance but is not a global distributed ceiling across instances
//   or across cold starts. Pair with a Vercel Firewall rate-limit rule on the
//   form routes for a hard global ceiling.
//
// Capacity-exhaustion behavior:
//   The cache enforces a hard cap of MAX_KEYS (5,000) tracked keys per instance
//   and never exceeds that size, even temporarily. Expired entries are reclaimed
//   in O(log K) via an indexed min-heap with a bounded per-request cleanup
//   budget (CLEANUP_BUDGET). Active rate-limit records are never evicted to make
//   room for new keys; if all 5,000 slots hold unexpired entries, new untracked
//   keys fail closed (rejected as rate-limited) until existing entries expire.

export const MAX_KEYS = 5000;
export const CLEANUP_BUDGET = 16;

type RateLimitEntry = {
  key: string;
  times: number[];
  expiresAt: number;
  heapIndex: number;
};

const hits = new Map<string, RateLimitEntry>();
const expiryHeap: RateLimitEntry[] = [];
let lastCleanupSteps = 0;
let maxCleanupSteps = 0;

function swapHeapNodes(i: number, j: number): void {
  const a = expiryHeap[i];
  const b = expiryHeap[j];
  expiryHeap[i] = b;
  expiryHeap[j] = a;
  b.heapIndex = i;
  a.heapIndex = j;
}

function siftUp(index: number): void {
  let idx = index;
  while (idx > 0) {
    const parent = (idx - 1) >> 1;
    if (expiryHeap[parent].expiresAt <= expiryHeap[idx].expiresAt) break;
    swapHeapNodes(idx, parent);
    idx = parent;
  }
}

function siftDown(index: number): void {
  let idx = index;
  const len = expiryHeap.length;
  while (true) {
    const left = idx * 2 + 1;
    const right = left + 1;
    let smallest = idx;
    if (left < len && expiryHeap[left].expiresAt < expiryHeap[smallest].expiresAt) smallest = left;
    if (right < len && expiryHeap[right].expiresAt < expiryHeap[smallest].expiresAt) smallest = right;
    if (smallest === idx) break;
    swapHeapNodes(idx, smallest);
    idx = smallest;
  }
}

function repositionHeapNode(entry: RateLimitEntry): void {
  siftUp(entry.heapIndex);
  siftDown(entry.heapIndex);
}

function popExpiredRoot(): void {
  const root = expiryHeap[0];
  const last = expiryHeap.pop();
  if (last && last !== root) {
    expiryHeap[0] = last;
    last.heapIndex = 0;
    siftDown(0);
  }
  hits.delete(root.key);
}

function reclaimExpired(now: number, maxSteps = CLEANUP_BUDGET): number {
  let steps = 0;
  while (steps < maxSteps && expiryHeap.length > 0 && expiryHeap[0].expiresAt <= now) {
    popExpiredRoot();
    steps++;
  }
  lastCleanupSteps = steps;
  if (steps > maxCleanupSteps) maxCleanupSteps = steps;
  return steps;
}

function latestTimestamp(times: number[], fallback: number): number {
  let max = fallback;
  for (let i = 0; i < times.length; i++) {
    if (times[i] > max) max = times[i];
  }
  return max;
}

export function rateLimited(key: string, limit = 5, windowMs = 10 * 60_000, now = Date.now()): boolean {
  reclaimExpired(now, CLEANUP_BUDGET);

  const existing = hits.get(key);
  if (existing) {
    const recent = existing.times.filter((time) => now - time < windowMs);
    if (recent.length >= limit) {
      existing.times = recent;
      if (recent.length > 0) {
        existing.expiresAt = latestTimestamp(recent, now) + windowMs;
        repositionHeapNode(existing);
      }
      return true;
    }
    recent.push(now);
    existing.times = recent;
    existing.expiresAt = latestTimestamp(recent, now) + windowMs;
    repositionHeapNode(existing);
    return false;
  }

  if (hits.size >= MAX_KEYS) {
    return true;
  }

  const entry: RateLimitEntry = {
    key,
    times: [now],
    expiresAt: now + windowMs,
    heapIndex: expiryHeap.length,
  };
  hits.set(key, entry);
  expiryHeap.push(entry);
  siftUp(entry.heapIndex);
  return false;
}

export function clientKey(headers: Headers, scope: string): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return `${scope}:${forwarded || headers.get("x-real-ip") || "unknown"}`;
}

export function resetRateLimits(): void {
  hits.clear();
  expiryHeap.length = 0;
  lastCleanupSteps = 0;
  maxCleanupSteps = 0;
}

export function getRateLimitCacheSize(): number {
  return hits.size;
}

export function getRateLimitStats(): {
  size: number;
  maxKeys: number;
  lastCleanupSteps: number;
  maxCleanupSteps: number;
} {
  return {
    size: hits.size,
    maxKeys: MAX_KEYS,
    lastCleanupSteps,
    maxCleanupSteps,
  };
}
