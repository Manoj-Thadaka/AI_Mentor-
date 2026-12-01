import type { NextFunction, Request, Response } from "express";
import { tooManyRequests } from "../errors";

/**
 * Redis is the durable limiter in production (NFR-07); this in-memory fallback keeps
 * local scaffolds runnable without infrastructure. Replace with a Redis rolling-window
 * counter before release. Cache hits, retries and scoring are not counted.
 */
const MAX_COUNTED_REQUESTS = 30;
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

export function aiRateLimit(req: Request, res: Response, next: NextFunction): void {
  const learnerId = req.claims?.sub ?? req.ip ?? "anonymous";
  const now = Date.now();
  const recent = (hits.get(learnerId) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_COUNTED_REQUESTS) {
    const retryAfter = Math.ceil((recent[0] + WINDOW_MS - now) / 1000);
    res.setHeader("Retry-After", String(retryAfter));
    next(
      tooManyRequests("Try again in a moment. Your AI request limit has been reached.", [
        { retryAfterSeconds: retryAfter },
      ]),
    );
    return;
  }

  recent.push(now);
  hits.set(learnerId, recent);
  next();
}

export function resetRateLimits(): void {
  hits.clear();
}
