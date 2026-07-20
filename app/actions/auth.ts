"use server";

import { redirect } from "next/navigation";
import { createAdminSession, createDevSession, createMagicLink, signOutAdmin, verifyMagicLink } from "@/lib/auth";
import { env, hasDatabase, isApprovedAdminEmail } from "@/lib/env";
import { sendEmail } from "@/lib/email";
import { assertRateLimit } from "@/lib/rate-limit";

export async function requestAdminLink(formData: FormData) {
  try {
    await assertRateLimit({ action: "admin-login", limit: 5, windowMs: 1000 * 60 * 10 });
  } catch {
    redirect("/admin/login?error=rate");
  }
  const login = String(formData.get("email") ?? "").trim();
  if (env.adminAccessCode && login === env.adminAccessCode) {
    await createAdminSession(env.adminEmails[0] ?? env.teacherEmail);
    redirect("/admin");
  }

  const email = login.toLowerCase();
  if (!isApprovedAdminEmail(email)) {
    redirect("/admin/login?sent=1");
  }
  const url = await createMagicLink(email);
  await sendEmail({
    to: email,
    subject: "Your Piano Studio admin sign-in link",
    html: `<p>Use this link to sign in to the Piano Studio admin:</p><p><a href="${url}">${url}</a></p><p>This link expires in 20 minutes.</p>`
  });
  redirect(hasDatabase() ? "/admin/login?sent=1" : url);
}

export async function verifyAdminLink(formData: FormData) {
  try {
    await assertRateLimit({ action: "admin-verify", limit: 10, windowMs: 1000 * 60 * 10 });
  } catch {
    redirect("/admin/login?error=rate");
  }
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const token = String(formData.get("token") ?? "");
  if (await verifyMagicLink(email, token)) {
    await createAdminSession(email);
    redirect("/admin");
  }
  redirect("/admin/login?error=1");
}

export async function devSignIn() {
  if (hasDatabase()) redirect("/admin/login");
  await createDevSession();
  redirect("/admin");
}

export async function signOut() {
  await signOutAdmin();
  redirect("/");
}
