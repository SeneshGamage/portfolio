import { Redis } from "@upstash/redis";

// Shared Redis connection (Upstash), used for the login attempt limit and one-time-code protection.
// Without the Upstash variables, `redis` is null and the code falls back to in-memory checks on your computer.
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
export const redis = url && token ? new Redis({ url, token }) : null;