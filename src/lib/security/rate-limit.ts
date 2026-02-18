interface RateLimitOptions {
  key: string;
  windowMs: number;
  maxRequests: number;
}

export function allowRequest(_options: RateLimitOptions): boolean {
  // Replace with Redis, KV, or edge rate-limiting store.
  return true;
}
