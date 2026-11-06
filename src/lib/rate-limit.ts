// Rate limiting with Upstash Redis and automatic in-memory sliding window fallback

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, RateLimitRecord>();

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

/**
 * Enforces rate limiting per IP hash using Upstash Redis REST API or in-memory fallback
 */
export async function checkRateLimit(
  identifier: string,
  limit = 20,
  windowMs = 60 * 1000
): Promise<RateLimitResult> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const key = `ratelimit:${identifier}`;
  const windowSecs = Math.ceil(windowMs / 1000);

  // 1. Try Upstash Redis if configured
  if (redisUrl && redisToken) {
    try {
      // Atomic pipeline: INCR key, then EXPIRE key if first request
      const response = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, windowSecs],
        ]),
        signal: AbortSignal.timeout(2500),
      });

      if (response.ok) {
        const data = await response.json();
        const currentCount = data[0]?.result ?? 1;

        return {
          success: currentCount <= limit,
          limit,
          remaining: Math.max(0, limit - currentCount),
          reset: Math.ceil((Date.now() + windowMs) / 1000),
        };
      }
    } catch {
      // Fallback silently to in-memory store if Redis is unreachable
    }
  }

  // 2. In-memory sliding window fallback
  const now = Date.now();
  const existing = memoryStore.get(key);

  if (!existing || now > existing.resetAt) {
    const record: RateLimitRecord = {
      count: 1,
      resetAt: now + windowMs,
    };
    memoryStore.set(key, record);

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
