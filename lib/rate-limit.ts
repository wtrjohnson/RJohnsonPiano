import "server-only";

import { headers } from "next/headers";

type Bucket = {
  count: number;
  resetAt: number;
};

declare global {
  var rjRateLimitBuckets: Map<string, Bucket> | undefined;
}

export async function assertRateLimit({
  action,
  limit,
  windowMs
}: {
  action: string;
  limit: number;
  windowMs: number;
}) {
  const key = `${action}:${await clientKey()}`;
  const now = Date.now();
  const buckets = globalThis.rjRateLimitBuckets ?? new Map<string, Bucket>();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    globalThis.rjRateLimitBuckets = buckets;
    return;
  }

  bucket.count += 1;
  buckets.set(key, bucket);
  globalThis.rjRateLimitBuckets = buckets;

  if (bucket.count > limit) {
    throw new Error("Too many attempts. Please wait a few minutes and try again.");
  }
}

async function clientKey() {
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = headerStore.get("x-real-ip")?.trim();
  return forwardedFor || realIp || "unknown";
}
