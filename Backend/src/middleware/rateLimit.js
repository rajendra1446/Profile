const buckets = new Map();

export function createRateLimiter({ windowMs = 60_000, max = 10, message = "Too many requests. Please try again later." } = {}) {
  return (req, res, next) => {
    const key = `${req.baseUrl}${req.path}:${req.ip || "local"}`;
    const now = Date.now();
    const record = buckets.get(key);

    if (!record || now > record.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (record.count >= max) {
      const retryAfter = Math.ceil((record.resetAt - now) / 1000);
      res.setHeader("Retry-After", String(retryAfter));
      return res.status(429).json({
        success: false,
        message,
        retryAfterSeconds: retryAfter,
      });
    }

    record.count += 1;
    return next();
  };
}

