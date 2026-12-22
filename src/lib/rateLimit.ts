const WINDOW_MS = 60_000;
/** Above this many tracked clients, idle entries are dropped so memory stays bounded. */
const MAX_TRACKED_CLIENTS = 5_000;

/** Request timestamps per client inside the current window. */
const hits = new Map<string, number[]>();

const pruneIdleClients = (now: number) => {
  for (const [clientId, timestamps] of hits) {
    if (timestamps.every((timestamp) => now - timestamp >= WINDOW_MS)) hits.delete(clientId);
  }
};

export type RateLimitResult = { allowed: true } | { allowed: false; retryAfterSeconds: number };

/**
 * Sliding-window limiter kept in memory. Enough to protect a demo's API key from abuse;
 * on serverless each instance keeps its own counters, so use a shared store (e.g. Redis)
 * if you need a strict global limit.
 */
export const checkRateLimit = (clientId: string, limit: number, now = Date.now()): RateLimitResult => {
  if (hits.size > MAX_TRACKED_CLIENTS) pruneIdleClients(now);
  const recent = (hits.get(clientId) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);

  if (recent.length >= limit) {
    hits.set(clientId, recent);
    const retryAfterMs = WINDOW_MS - (now - recent[0]);
    return { allowed: false, retryAfterSeconds: Math.ceil(retryAfterMs / 1000) };
  }

  recent.push(now);
  hits.set(clientId, recent);
  return { allowed: true };
};

/** Best-effort client id from proxy headers. */
export const getClientId = (headers: Headers) =>
  headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip') || 'anonymous';
