"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkLogin } from "../../lib/auth";
import { createSession, destroySession, requireAdmin } from "../../lib/session";
import { updateReferral, deleteReferral } from "../../lib/store";
import { runModeration } from "../../lib/moderation";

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

const refresh = () => { revalidatePath("/"); revalidatePath("/dashboard"); };

export async function approve(formData) {
  await requireAdmin();
  await updateReferral(String(formData.get("id")), { approved: true, rejected: false });
  refresh();
}
export async function unpublish(formData) {
  await requireAdmin();
  await updateReferral(String(formData.get("id")), { approved: false, rejected: false });
  refresh();
}
export async function reject(formData) {
  await requireAdmin();
  await updateReferral(String(formData.get("id")), { approved: false, rejected: true });
  refresh();
}
export async function remove(formData) {
  await requireAdmin();
  await deleteReferral(String(formData.get("id")));
  refresh();
}
export async function runCheckNow(formData) {
  await requireAdmin();
  try { await runModeration(String(formData.get("id")), { force: true }); } catch {}
  refresh();
}