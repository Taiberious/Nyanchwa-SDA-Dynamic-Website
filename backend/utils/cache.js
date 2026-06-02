// Lightweight caching utility with Redis support and In-Memory fallback
import { createRequire } from "module";

const memoryCache = new Map();

// Helper to clean up expired cache keys to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [key, item] of memoryCache.entries()) {
    if (now > item.expiry) {
      memoryCache.delete(key);
    }
  }
}, 60000).unref(); // runs every minute, unref so it doesn't keep node running

let redisClient = null;
let isRedisReady = false;

// Setup Redis if REDIS_URL is provided
const initRedis = async () => {
  if (process.env.REDIS_URL) {
    try {
      const { createClient } = await import("redis");
      redisClient = createClient({ url: process.env.REDIS_URL });
      redisClient.on("error", (err) => {
        console.error("❌ Redis Error:", err.message);
        isRedisReady = false;
      });
      await redisClient.connect();
      console.log("✅ Redis connected successfully for caching");
      isRedisReady = true;
    } catch (err) {
      console.warn("⚠️ Failed to initialize Redis client. Using in-memory fallback:", err.message);
      isRedisReady = false;
    }
  }
};

initRedis();

export const cacheGet = async (key) => {
  if (isRedisReady && redisClient) {
    try {
      const data = await redisClient.get(key);
      return data ? JSON.parse(data) : null;
    } catch (err) {
      console.error("Redis cacheGet error:", err);
    }
  }
  
  // Memory cache fallback
  const cached = memoryCache.get(key);
  if (!cached) return null;
  if (Date.now() > cached.expiry) {
    memoryCache.delete(key);
    return null;
  }
  return cached.value;
};

export const cacheSet = async (key, value, ttlSeconds = 60) => {
  if (isRedisReady && redisClient) {
    try {
      await redisClient.set(key, JSON.stringify(value), {
        EX: ttlSeconds,
      });
      return;
    } catch (err) {
      console.error("Redis cacheSet error:", err);
    }
  }
  
  // Memory cache fallback
  memoryCache.set(key, {
    value,
    expiry: Date.now() + ttlSeconds * 1000,
  });
};

export const cacheDelete = async (key) => {
  if (isRedisReady && redisClient) {
    try {
      await redisClient.del(key);
    } catch (err) {
      console.error("Redis cacheDelete error:", err);
    }
  }
  memoryCache.delete(key);
};

// Express caching middleware
export const cacheMiddleware = (ttlSeconds = 60) => {
  return async (req, res, next) => {
    // Only cache GET requests
    if (req.method !== "GET") {
      return next();
    }

    // Generate unique cache key based on URL path and query parameters
    const key = `cache:${req.originalUrl || req.url}`;

    try {
      const cachedResponse = await cacheGet(key);
      if (cachedResponse) {
        res.setHeader("X-Cache", "HIT");
        res.setHeader("Content-Type", "application/json");
        return res.send(cachedResponse);
      }

      // Intercept res.json to cache the response before sending it
      res.setHeader("X-Cache", "MISS");
      const originalJson = res.json;
      res.json = function (body) {
        // Cache the body (do not wait for cache set to finish to avoid latency)
        cacheSet(key, body, ttlSeconds).catch((err) => {
          console.error("Error setting cache:", err);
        });
        
        return originalJson.call(this, body);
      };

      next();
    } catch (err) {
      console.error("Cache middleware error:", err);
      next();
    }
  };
};
