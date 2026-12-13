"use client";
import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action}>
      <input name="email" type="email" placeholder="email" autoComplete="username" required />
      <input name="password" type="password" placeholder="password" autoComplete="current-password" required />
      <input name="code" inputMode="numeric" maxLength={7} placeholder="6-digit authenticator code" autoComplete="one-time-code" required />
      <button type="submit" disabled={pending}>{pending ? "Checking..." : "Sign in"}</button>
      <p role="alert" className="note">{state?.error}</p>
    </form>
  );
}