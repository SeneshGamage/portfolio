import { approveReferral } from "../../../../lib/store";
export async function GET(req) {
  const q = new URL(req.url).searchParams;
  if (!process.env.ADMIN_TOKEN || q.get("token") !== process.env.ADMIN_TOKEN)
    return new Response("Not allowed", { status: 401 });
  const ok = await approveReferral(q.get("id"));
  if (!ok) return new Response("Referral not found", { status: 404 });
  return new Response("Approved. It will show on your site within a minute.");
}