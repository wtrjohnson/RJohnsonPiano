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
  const resend = await getResendHealth();
  const auth = getAuthHealth();
  const accessCode = getAccessCodeHealth();
  const siteUrl = getSiteUrlHealth();
  const emailTarget = getNotificationEmailHealth();
  const analytics = getAnalyticsHealth();

  return [database, resend, analytics, auth, accessCode, siteUrl, emailTarget];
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

type ResendLogSummary = {
  id: string;
  created_at: string;
  endpoint: string;
  method: string;
  response_status: number;
};

type ResendLogDetail = ResendLogSummary & {
  response_body?: unknown;
};

async function getResendHealth(): Promise<HealthItem> {
  if (!env.resendApiKey) {
    return {
      label: "Resend email",
      status: "warning",
      summary: "API key missing",
      detail: "Contact, newsletter, and magic-link emails will be skipped until RESEND_API_KEY is configured."
    };
  }

  try {
    const logs = await listResendLogs();
    const unresolvedErrors = findUnresolvedResendErrors(logs);

    if (unresolvedErrors.length) {
      const details = await Promise.all(
        unresolvedErrors.slice(0, 3).map(async (log) => ({
          summary: log,
          detail: await getResendLog(log.id)
        }))
      );
      const detailText = details
        .map(({ summary, detail }) => {
          const status = detail?.response_status ?? summary.response_status;
          const endpoint = detail?.endpoint ?? summary.endpoint;
          const response = readableResponseBody(detail?.response_body);
          return `${status ?? "Error"} ${endpoint ?? "Resend API"}${response ? `: ${response}` : ""}`;
        })
        .join(" ");

      return {
        label: "Resend email",
        status: "error",
        summary: `${unresolvedErrors.length} unresolved ${unresolvedErrors.length === 1 ? "API error" : "API errors"}`,
        detail: detailText || "Recent Resend logs include 4xx or 5xx responses without a newer successful request for the same endpoint."
      };
    }

    return {
      label: "Resend email",
      status: "ok",
      summary: "Configured and healthy",
      detail: logs.length
        ? `Checked ${logs.length} recent Resend API ${logs.length === 1 ? "log" : "logs"} and found no unresolved errors.`
        : "RESEND_API_KEY is present. Resend returned no recent API logs to review."
    };
  } catch (error) {
    return {
      label: "Resend email",
      status: "warning",
      summary: "Configured, logs unavailable",
      detail: `RESEND_API_KEY is present, but the dashboard could not read Resend logs: ${messageFromError(error)}`
    };
  }
}

async function listResendLogs(): Promise<ResendLogSummary[]> {
  const response = await fetch("https://api.resend.com/logs?limit=50", {
    headers: {
      Authorization: `Bearer ${env.resendApiKey}`,
      "User-Agent": "rj-piano-admin-health/1.0"
    },
    cache: "no-store"
  });
  const json = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(readableResponseBody(json) || `Resend logs request failed with status ${response.status}.`);
  }

  const data = Array.isArray(json?.data) ? json.data : [];
  return data.filter(isResendLogSummary);
}

async function getResendLog(id: string): Promise<ResendLogDetail | null> {
  const response = await fetch(`https://api.resend.com/logs/${id}`, {
    headers: {
      Authorization: `Bearer ${env.resendApiKey}`,
      "User-Agent": "rj-piano-admin-health/1.0"
    },
    cache: "no-store"
  });
  const json = await response.json().catch(() => null);

  if (!response.ok || !isResendLogDetail(json)) {
    return null;
  }

  return json;
}

function findUnresolvedResendErrors(logs: ResendLogSummary[]) {
  const latestSuccessByRequest = new Map<string, number>();

  for (const log of logs) {
    const createdAt = Date.parse(log.created_at);
    if (!Number.isFinite(createdAt) || log.response_status < 200 || log.response_status >= 300) {
      continue;
    }
    const key = resendRequestKey(log);
    const previous = latestSuccessByRequest.get(key) ?? 0;
    latestSuccessByRequest.set(key, Math.max(previous, createdAt));
  }

  return logs.filter((log) => {
    if (log.response_status < 400) {
      return false;
    }
    const createdAt = Date.parse(log.created_at);
    const latestSuccess = latestSuccessByRequest.get(resendRequestKey(log));
    return !latestSuccess || !Number.isFinite(createdAt) || latestSuccess < createdAt;
  });
}

function resendRequestKey(log: Pick<ResendLogSummary, "method" | "endpoint">) {
  return `${log.method.toUpperCase()} ${log.endpoint}`;
}

function isResendLogSummary(value: any): value is ResendLogSummary {
  return (
    value &&
    typeof value.id === "string" &&
    typeof value.created_at === "string" &&
    typeof value.endpoint === "string" &&
    typeof value.method === "string" &&
    typeof value.response_status === "number"
  );
}

function isResendLogDetail(value: any): value is ResendLogDetail {
  return isResendLogSummary(value);
}

function readableResponseBody(value: unknown) {
  if (!value) {
    return "";
  }
  if (typeof value === "string") {
    return value.slice(0, 180);
  }
  if (typeof value === "object" && "message" in value && typeof value.message === "string") {
    return value.message.slice(0, 180);
  }
  try {
    return JSON.stringify(value).slice(0, 180);
  } catch {
    return "";
  }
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
  const hasContactRecipients = env.contactFormRecipients.length > 0;
  const hasTeacherEmail = Boolean(env.teacherEmail);
  const adminEmailCount = env.adminEmails.length;

  if (!hasNotificationEmail || !hasContactRecipients || !hasTeacherEmail) {
    return {
      label: "Admin email routing",
      status: "error",
      summary: "Missing email setting",
      detail: "Set TEACHER_EMAIL, ADMIN_EMAILS, NOTIFICATION_EMAIL, and CONTACT_FORM_RECIPIENTS."
    };
  }

  return {
    label: "Admin email routing",
    status: "ok",
    summary: env.contactFormRecipients.join(", "),
    detail: `${adminEmailCount} approved admin ${adminEmailCount === 1 ? "email" : "emails"} configured. Contact forms forward to ${env.contactFormRecipients.join(", ")}.`
  };
}

function getAnalyticsHealth(): HealthItem {
  if (!env.gaMeasurementId) {
    return {
      label: "Analytics",
      status: "warning",
      summary: "Tracking ID missing",
      detail: "Set NEXT_PUBLIC_GA_MEASUREMENT_ID to the Google Analytics measurement ID currently used by rjohnsonpiano.com."
    };
  }

  const hasReportingAccess = Boolean(env.gaPropertyId && env.googleClientEmail && env.googlePrivateKey);
  if (!hasReportingAccess) {
    return {
      label: "Analytics",
      status: "warning",
      summary: "Tracking configured",
      detail: "Google Analytics pageview tracking is enabled. Add GA_PROPERTY_ID, GOOGLE_CLIENT_EMAIL, and GOOGLE_PRIVATE_KEY to show reports in admin."
    };
  }

  return {
    label: "Analytics",
    status: "ok",
    summary: "Tracking and reports configured",
    detail: `Tracking is enabled with ${env.gaMeasurementId}, and admin reports can use GA4 property ${env.gaPropertyId}.`
  };
}
