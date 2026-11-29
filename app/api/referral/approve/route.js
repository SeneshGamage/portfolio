import { redis } from "../../../../lib/redis";
export async function GET(req) {
  const q = new URL(req.url).searchParams;
  if (!process.env.ADMIN_TOKEN || q.get("token") !== process.env.ADMIN_TOKEN)
    return new Response("Not allowed", { status: 401 });
  const list = await redis.lrange("referrals", 0, -1);
  const i = list.findIndex((r) => r.id === q.get("id"));
  if (i < 0) return new Response("Referral not found", { status: 404 });
  await redis.lset("referrals", i, { ...list[i], approved: true });
  return new Response("Approved. It will show on your site within a minute.");
}
