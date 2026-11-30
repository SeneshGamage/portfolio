"use client";
import { useState } from "react";
export default function ContactForm() {
  const [state, setState] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error();
      e.target.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }
  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="name" aria-label="Name" required />
      <input name="email" type="email" placeholder="e-mail address" aria-label="Email" required />
      <input name="subject" placeholder="subject" aria-label="Subject" />
      <textarea name="message" placeholder="message" aria-label="Message" required maxLength={4000} />
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send"}</button>
      <p role="status" className="note">
        {state === "sent" && "Thanks! Your message is on its way."}
        {state === "error" && "Something went wrong. Please try again."}
      </p>
    </form>
  );
}
