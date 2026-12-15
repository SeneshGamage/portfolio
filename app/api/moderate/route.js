import { Receiver } from "@upstash/qstash";
import { runModeration } from "../../../lib/moderation";

export const maxDuration = 30;

export async function POST(req) {
  const body = await req.text();
  const receiver = new Receiver({
    currentSigningKey: process.env.QSTASH_CURRENT_SIGNING_KEY,
    nextSigningKey: process.env.QSTASH_NEXT_SIGNING_KEY,
  });
  try {
    const ok = await receiver.verify({ signature: req.headers.get("upstash-signature") || "", body });
    if (!ok) return new Response("Invalid signature", { status: 401 });
  } catch {
    return new Response("Invalid signature", { status: 401 });
  }
  try {
    const { id } = JSON.parse(body);
    return Response.json(await runModeration(String(id)));
  } catch (e) {
    console.error("Moderation failed:", e);
    return new Response("Moderation failed", { status: 500 }); // QStash retries; the comment stays pending
  }
}