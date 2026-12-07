import { addReferral } from "../../../lib/store";
import { sendMail } from "../../../lib/mail";
export async function POST(req) {
  try {
    const b = await req.json();
    if (b.website) return Response.json({ ok: true }); // honeypot
    const f = (k, n) => String(b[k] || "").trim().slice(0, n);
    const item = {
      id: crypto.randomUUID(),
      name: f("name", 80),
      designation: f("designation", 80),
      company: f("company", 80),
      relationship: f("relationship", 60),
      comment: f("comment", 800),
      approved: false,
      at: new Date().toISOString(),
    };
    if (!item.name || !item.designation || !item.company || !item.comment)
      return Response.json({ error: "Please fill in all fields." }, { status: 400 });
    await addReferral(item);
    if (process.env.MAIL_USER) try {
      const link = `${process.env.SITE_URL}/api/referral/approve?id=${item.id}&token=${process.env.ADMIN_TOKEN}`;
      await sendMail({
        subject: `New recommendation from ${item.name}`,
        text: `${item.name}, ${item.designation} at ${item.company}${item.relationship ? ` (${item.relationship})` : ""}\n\n${item.comment}\n\nApprove it to show on your site:\n${link}`,
      });
    } catch {}
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: "Could not save. Please try again." }, { status: 500 });
  }
}