// Rate limiting with in-memory sliding window and Redis-ready interface

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

// In-memory token store for serverless/local fallback
const memoryStore = new Map<string, RateLimitRecord>();

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

/**
 * Enforces rate limiting per IP hash
 * Default: 20 requests per minute per IP for resolve endpoint
 */
export async function checkRateLimit(
  identifier: string,
  limit = 20,
  windowMs = 60 * 1000
): Promise<RateLimitResult> {
  const now = Date.now();
  const key = `ratelimit:${identifier}`;

  // Check in-memory store
  const existing = memoryStore.get(key);

  if (!existing || now > existing.resetAt) {
    const record: RateLimitRecord = {
      count: 1,
      resetAt: now + windowMs,
    };
    memoryStore.set(key, record);

    // Periodically clean up expired keys
    if (memoryStore.size > 10000) {
      for (const [k, v] of memoryStore.entries()) {
        if (now > v.resetAt) memoryStore.delete(k);
      }
    }

    return {
      success: true,
      limit,
      remaining: limit - 1,
      reset: Math.ceil((now + windowMs) / 1000),
    };
  }

  if (existing.count >= limit) {
    return {
      success: false,
      limit,
      remaining: 0,
      reset: Math.ceil(existing.resetAt / 1000),
    };
  }

  existing.count += 1;
  return {
    success: true,
    limit,
    remaining: limit - existing.count,
    reset: Math.ceil(existing.resetAt / 1000),
  };
}

