import { Client } from "@upstash/qstash";

// Asks QStash to call /api/moderate after the delay. Returns false if QStash is not set up (for example on localhost).
export async function scheduleCheck(id, delaySeconds) {
  if (!process.env.QSTASH_TOKEN || !process.env.SITE_URL) return false;
  try {
    await new Client({ token: process.env.QSTASH_TOKEN }).publishJSON({
      url: `${process.env.SITE_URL}/api/moderate`,
      body: { id },
      delay: delaySeconds,
      retries: 3,
    });
    return true;
  } catch {
    return false;
  }
}