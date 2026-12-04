"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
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
      router.push("/referral/thanks");
    } catch {
      setState("error");
    }
  }
  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="name" aria-label="Name" required maxLength={80} />
      <input name="designation" placeholder="designation" aria-label="Designation" required maxLength={80} />
      <input name="company" placeholder="company / organization" aria-label="Company or organization" required maxLength={80} />
      <textarea name="comment" placeholder="comment" aria-label="Comment" required maxLength={800} />
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Submitting..." : "Submit"}</button>
      <p role="status" className="note">{state === "error" && "Something went wrong. Please try again."}</p>
    </form>
  );
}
