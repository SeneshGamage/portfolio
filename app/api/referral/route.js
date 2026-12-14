import { addReferral, redis } from "../../../lib/store";
import { sendMail } from "../../../lib/mail";
import { scheduleCheck } from "../../../lib/schedule";

export async function POST(req) {
  try {
    const b = await req.json();
    if (b.website) return Response.json({ ok: true }); // honeypot

    const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
    if (redis) {
      const key = `rl:rec:${ip}`;
      const n = await redis.incr(key);
      if (n === 1) await redis.expire(key, 3600);
      if (n > 5) return Response.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
    }

    const f = (k, n) => String(b[k] || "").trim().slice(0, n);
    const delayMin = Math.max(0, Number(process.env.MODERATION_DELAY_MINUTES ?? 60));
    const item = {
      id: crypto.randomUUID(),
      name: f("name", 80),
      designation: f("designation", 80),
      company: f("company", 80),
      relationship: f("relationship", 60),
      comment: f("comment", 800),
      approved: false,
      at: new Date().toISOString(),
      decideAt: Date.now() + delayMin * 60000,
    };
    if (!item.name || !item.designation || !item.company || !item.comment)
      return Response.json({ error: "Please fill in all fields." }, { status: 400 });

    await addReferral(item);
    await scheduleCheck(item.id, delayMin * 60);

    if (process.env.MAIL_USER) try {
      const link = `${process.env.SITE_URL}/api/referral/approve?id=${item.id}&token=${process.env.ADMIN_TOKEN}`;
      const when = new Date(item.decideAt).toLocaleString("en-GB", { timeZone: "Asia/Colombo" });
      await sendMail({
        subject: `New recommendation from ${item.name}`,
        text: `${item.name}, ${item.designation} at ${item.company}${item.relationship ? ` (${item.relationship})` : ""}\n\n${item.comment}\n\nIf you do nothing, the automatic check decides at ${when} (Sri Lanka time).\nDecide now: ${process.env.SITE_URL}/dashboard\nQuick approve: ${link}`,
      });
    } catch {}
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: "Could not save. Please try again." }, { status: 500 });
  }
}