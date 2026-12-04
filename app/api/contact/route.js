import { sendMail } from "../../../lib/mail";
export async function POST(req) {
  try {
    const { name, email, subject, message, website } = await req.json();
    if (website) return Response.json({ ok: true }); // honeypot
    if (!name || !email || !message || message.length > 4000)
      return Response.json({ error: "Please fill in all fields." }, { status: 400 });
    await sendMail({
      subject: `[Portfolio] ${String(subject || "New message").slice(0, 120)}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      replyTo: email,
    });
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: "Could not send. Please try again." }, { status: 500 });
  }
}
