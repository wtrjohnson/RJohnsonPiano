import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { and, eq, gt, isNull } from "drizzle-orm";
import { db } from "@/db";
import { adminSessions, magicLinks } from "@/db/schema";
import { env, isApprovedAdminEmail } from "@/lib/env";

const cookieName = "rj_admin_session";

export function hashToken(token: string) {
  return createHash("sha256").update(`${token}:${env.authSecret}`).digest("hex");
}

export function createToken() {
  return randomBytes(32).toString("hex");
}

export async function createMagicLink(email: string) {
  if (!db) {
    return `${env.siteUrl}/admin?dev_email=${encodeURIComponent(email)}`;
  }
  const token = createToken();
  await db.insert(magicLinks).values({
    email,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + 1000 * 60 * 20)
  });
  return `${env.siteUrl}/admin/login/verify?token=${token}&email=${encodeURIComponent(email)}`;
}

export async function verifyMagicLink(email: string, token: string) {
  if (!isApprovedAdminEmail(email)) return false;
  if (!db) return true;
  const [link] = await db
    .select()
    .from(magicLinks)
    .where(
      and(
        eq(magicLinks.email, email),
        eq(magicLinks.tokenHash, hashToken(token)),
        gt(magicLinks.expiresAt, new Date()),
        isNull(magicLinks.usedAt)
      )
    )
    .limit(1);
  if (!link) return false;
  await db.update(magicLinks).set({ usedAt: new Date() }).where(eq(magicLinks.id, link.id));
  return true;
}

export async function createAdminSession(email: string) {
  const token = createToken();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14);
  if (db) {
    await db.insert(adminSessions).values({
      email,
      tokenHash: hashToken(token),
      expiresAt
    });
  }
  const cookieStore = await cookies();
  cookieStore.set(cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt
  });
}

export async function getAdminEmail() {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieName)?.value;
  if (!token) return null;
  if (!db && token === "dev") return env.teacherEmail;
  if (!db) return null;
  const [session] = await db
    .select()
    .from(adminSessions)
    .where(and(eq(adminSessions.tokenHash, hashToken(token)), gt(adminSessions.expiresAt, new Date())))
    .limit(1);
  return session?.email ?? null;
}

export async function requireAdmin() {
  const email = await getAdminEmail();
  if (!email || !isApprovedAdminEmail(email)) {
    redirect("/admin/login");
  }
  return email;
}

export async function signOutAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieName)?.value;
  if (db && token) {
    await db.delete(adminSessions).where(eq(adminSessions.tokenHash, hashToken(token)));
  }
  cookieStore.delete(cookieName);
}

export async function createDevSession() {
  const cookieStore = await cookies();
  cookieStore.set(cookieName, "dev", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    expires: new Date(Date.now() + 1000 * 60 * 60 * 8)
  });
}
