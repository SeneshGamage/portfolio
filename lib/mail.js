import nodemailer from "nodemailer";
export async function sendMail({ subject, text, replyTo }) {
  const t = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
  });
  await t.sendMail({
    from: `Portfolio <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_TO || process.env.MAIL_USER,
    replyTo,
    subject,
    text,
  });
}
