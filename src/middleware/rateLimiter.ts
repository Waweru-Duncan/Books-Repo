import { rateLimiter } from "hono-rate-limiter";

export const limiter = rateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 100, // Limit each IP to 100 requests per `window` (here, per 1 hour).
  standardHeaders: "draft-6", // draft-6: `RateLimit-*` headers; draft-7: combined `RateLimit` header
  keyGenerator: (c) => c.req.header("x-forwarded-for") || c.req.header("x-real-ip") || "anonymous", // Method to generate custom identifiers for clients.
  // store: ... , // Redis, MemoryStore, etc. 
  message: {
    error: "Too many requests, please try again later.",
    status: 429
  },
  skip: (c) => {
    // Skip rate limiting for certain paths or conditions
    const path = c.req.path;
    return path === "/health" || path === "/";
  }
});