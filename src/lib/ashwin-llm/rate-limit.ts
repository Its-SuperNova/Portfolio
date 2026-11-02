type RateLimiterOptions = {
  /** Requests allowed per window. */
  limit: number;
  windowMs: number;
  /** Upper bound on tracked keys so a flood of unique IPs can't grow memory without limit. */
  maxKeys?: number;
};

type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

/**
 * Fixed-window, in-memory limiter. State lives per server instance (and resets on cold starts),
 * so it's basic abuse protection rather than a global quota. Swap for a shared store such as
 * Upstash Redis if you need limits that hold across instances.
 */
export function createRateLimiter({ limit, windowMs, maxKeys = 10_000 }: RateLimiterOptions) {
  const windows = new Map<string, { count: number; resetAt: number }>();

  const prune = (now: number) => {
    for (const [key, entry] of windows) {
      if (entry.resetAt <= now) windows.delete(key);
    }
    // Still full of live entries: drop the oldest (Map preserves insertion order).
    while (windows.size >= maxKeys) {
      const oldest = windows.keys().next().value;
      if (oldest === undefined) break;
      windows.delete(oldest);
    }
  };

  return function check(key: string): RateLimitResult {
    const now = Date.now();
    let entry = windows.get(key);

    if (!entry || entry.resetAt <= now) {
      if (!entry && windows.size >= maxKeys) prune(now);
      entry = { count: 0, resetAt: now + windowMs };
      windows.set(key, entry);
    }

    entry.count += 1;
    const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    return { allowed: entry.count <= limit, retryAfterSeconds };
  };
}
