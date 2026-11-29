import Redis from "ioredis";

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6380";

declare global {
  // eslint-disable-next-line no-var
  var redisGlobal: Redis | undefined;
}

export const redis =
  globalThis.redisGlobal ??
  new Redis(REDIS_URL, {
    maxRetriesPerRequest: 3,
    enableReadyCheck: false,
    retryStrategy(times) {
      const delay = Math.min(times * 50, 2000);
      return delay;
    },
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.redisGlobal = redis;
}
