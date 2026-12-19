"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkLogin } from "../../lib/auth";
import { createSession, destroySession } from "../../lib/session";

export async function login(_prev, formData) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "local").split(",")[0].trim();
  const res = await checkLogin({
    email: String(formData.get("email") || ""),
    password: String(formData.get("password") || ""),
    code: String(formData.get("code") || ""),
    ip,
  });
  if (!res.ok) return { error: res.error };
  await createSession();
  redirect("/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/dashboard/login");
}