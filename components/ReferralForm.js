"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const RELATIONS = ["Worked together", "Studied together", "Was my lecturer or teacher", "Was my manager", "Client", "Other"];

export default function ReferralForm() {
  const router = useRouter();
  const [state, setState] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const r = await fetch("/api/referral", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error();
      router.push("/recommend/thanks");
    } catch {
      setState("error");
    }
  }
  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="your name" aria-label="Your name" required maxLength={80} />
      <input name="designation" placeholder="your role / designation" aria-label="Your role" required maxLength={80} />
      <input name="company" placeholder="company / organization" aria-label="Company or organization" required maxLength={80} />
      <select name="relationship" aria-label="How do you know me?" defaultValue="">
        <option value="">how do you know me? (optional)</option>
        {RELATIONS.map((r) => <option key={r} value={r}>{r}</option>)}
      </select>
      <textarea name="comment" placeholder="your recommendation" aria-label="Your recommendation" required maxLength={800} />
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Submitting..." : "Submit"}</button>
      <p role="status" className="note">{state === "error" && "Something went wrong. Please try again."}</p>
    </form>
  );
}