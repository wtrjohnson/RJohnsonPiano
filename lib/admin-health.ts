import "server-only";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { env } from "@/lib/env";
import { messageFromError } from "@/lib/admin-error-log";

export type HealthStatus = "ok" | "warning" | "error";

export type HealthItem = {
  label: string;
  status: HealthStatus;
  summary: string;
  detail?: string;
};

export async function getAdminHealthItems(): Promise<HealthItem[]> {
  const database = await getDatabaseHealth();
  const resend = getResendHealth();
  const auth = getAuthHealth();
  const accessCode = getAccessCodeHealth();
  const siteUrl = getSiteUrlHealth();
  const emailTarget = getNotificationEmailHealth();

  return [database, resend, auth, accessCode, siteUrl, emailTarget];
}

async function getDatabaseHealth(): Promise<HealthItem> {
  if (!env.databaseUrl || !db) {
    return {
      label: "Database connection",
      status: "warning",
      summary: "Not connected",
      detail: "The site is using local seed data. Admin edits will not save until DATABASE_URL is configured."
    };
  }

  try {
    await db.select({ id: blogPosts.id }).from(blogPosts).where(eq(blogPosts.status, "published")).limit(1);
    return {
      label: "Database connection",
      status: "ok",
      summary: "Connected",
      detail: "The app can reach the configured database and query content tables."
    };
  } catch (error) {
    return {
      label: "Database connection",
      status: "error",
      summary: "Connection or schema problem",
      detail: messageFromError(error)
    };
  }
}

function getResendHealth(): HealthItem {
  if (!env.resendApiKey) {
    return {
      label: "Resend email",
      status: "warning",
      summary: "API key missing",
      detail: "Contact, newsletter, and magic-link emails will be skipped until RESEND_API_KEY is configured."
    };
  }

  return {
    label: "Resend email",
    status: "ok",
    summary: "Configured",
    detail: "RESEND_API_KEY is present. Live email delivery still depends on the Resend account/domain settings."
  };
}

function getAuthHealth(): HealthItem {
  const usingDefaultSecret = env.authSecret === "local-dev-secret-change-me";
  if (usingDefaultSecret) {
    return {
      label: "Admin auth secret",
      status: process.env.NODE_ENV === "production" ? "error" : "warning",
      summary: "Default local secret",
      detail: "Set AUTH_SECRET to a long random value before production."
    };
  }

  return {
    label: "Admin auth secret",
    status: "ok",
    summary: "Configured",
    detail: "AUTH_SECRET is set."
  };
}

function getAccessCodeHealth(): HealthItem {
  if (!env.adminAccessCode) {
    return {
      label: "Admin access code",
      status: "warning",
      summary: "Not configured",
      detail: "Set ADMIN_ACCESS_CODE if you want a backup login code for the admin sign-in form."
    };
  }

  if (env.adminAccessCode.length < 16) {
    return {
      label: "Admin access code",
      status: "warning",
      summary: "Configured but short",
      detail: "Use a long, private value for ADMIN_ACCESS_CODE."
    };
  }

  return {
    label: "Admin access code",
    status: "ok",
    summary: "Configured",
    detail: "The admin login form will accept the private access code as a backup sign-in method."
  };
}

function getSiteUrlHealth(): HealthItem {
  const isLocalhost = env.siteUrl.includes("localhost") || env.siteUrl.includes("127.0.0.1");

  return {
    label: "Public site URL",
    status: isLocalhost ? "warning" : "ok",
    summary: env.siteUrl,
    detail: isLocalhost
      ? "This is fine locally. Set NEXT_PUBLIC_SITE_URL to the production URL on Vercel so magic links point to the live site."
      : "NEXT_PUBLIC_SITE_URL is set to a non-local URL."
  };
}

function getNotificationEmailHealth(): HealthItem {
  const hasNotificationEmail = Boolean(env.notificationEmail);
  const hasTeacherEmail = Boolean(env.teacherEmail);
  const adminEmailCount = env.adminEmails.length;

  if (!hasNotificationEmail || !hasTeacherEmail) {
    return {
      label: "Admin email routing",
      status: "error",
      summary: "Missing email setting",
      detail: "Set TEACHER_EMAIL, ADMIN_EMAILS, and NOTIFICATION_EMAIL."
    };
  }

  return {
    label: "Admin email routing",
    status: "ok",
    summary: env.notificationEmail,
    detail: `${adminEmailCount} approved admin ${adminEmailCount === 1 ? "email" : "emails"} configured. Notification email is ${env.notificationEmail}.`
  };
}
