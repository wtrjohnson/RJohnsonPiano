import "server-only";

import { createSign } from "node:crypto";
import { env } from "@/lib/env";
import { messageFromError } from "@/lib/admin-error-log";

type AnalyticsMetric = {
  label: string;
  value: string;
  detail: string;
};

type DailyAnalyticsPoint = {
  date: string;
  activeUsers: number;
  views: number;
};

type PageAnalyticsRow = {
  title: string;
  path: string;
  views: number;
  activeUsers: number;
};

type TrafficAnalyticsRow = {
  channel: string;
  sessions: number;
  activeUsers: number;
};

export type AnalyticsDashboardData =
  | {
      status: "setup";
      missing: string[];
    }
  | {
      status: "error";
      message: string;
    }
  | {
      status: "ready";
      metrics: AnalyticsMetric[];
      daily: DailyAnalyticsPoint[];
      topPages: PageAnalyticsRow[];
      traffic: TrafficAnalyticsRow[];
    };

type RunReportResponse = {
  rows?: Array<{
    dimensionValues?: Array<{ value?: string }>;
    metricValues?: Array<{ value?: string }>;
  }>;
  totals?: Array<{
    metricValues?: Array<{ value?: string }>;
  }>;
};

const analyticsScope = "https://www.googleapis.com/auth/analytics.readonly";

export async function getAnalyticsDashboardData(): Promise<AnalyticsDashboardData> {
  const missing = getMissingAnalyticsEnv();
  if (missing.length) {
    return { status: "setup", missing };
  }

  try {
    const token = await getGoogleAccessToken();
    const [summary, daily, topPages, traffic] = await Promise.all([
      runAnalyticsReport(token, {
        dateRanges: [{ startDate: "28daysAgo", endDate: "today" }],
        metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }, { name: "eventCount" }]
      }),
      runAnalyticsReport(token, {
        dateRanges: [{ startDate: "28daysAgo", endDate: "today" }],
        dimensions: [{ name: "date" }],
        metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }],
        orderBys: [{ dimension: { dimensionName: "date" } }]
      }),
      runAnalyticsReport(token, {
        dateRanges: [{ startDate: "28daysAgo", endDate: "today" }],
        dimensions: [{ name: "pageTitle" }, { name: "pagePath" }],
        metrics: [{ name: "screenPageViews" }, { name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        limit: 8
      }),
      runAnalyticsReport(token, {
        dateRanges: [{ startDate: "28daysAgo", endDate: "today" }],
        dimensions: [{ name: "sessionDefaultChannelGroup" }],
        metrics: [{ name: "sessions" }, { name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
        limit: 8
      })
    ]);

    return {
      status: "ready",
      metrics: summaryMetrics(summary),
      daily: dailyRows(daily),
      topPages: pageRows(topPages),
      traffic: trafficRows(traffic)
    };
  } catch (error) {
    return {
      status: "error",
      message: messageFromError(error)
    };
  }
}

function getMissingAnalyticsEnv() {
  const missing: string[] = [];
  if (!env.gaMeasurementId) {
    missing.push("NEXT_PUBLIC_GA_MEASUREMENT_ID");
  }
  if (!env.gaPropertyId) {
    missing.push("GA_PROPERTY_ID");
  }
  if (!env.googleClientEmail) {
    missing.push("GOOGLE_CLIENT_EMAIL");
  }
  if (!env.googlePrivateKey) {
    missing.push("GOOGLE_PRIVATE_KEY");
  }
  return missing;
}

async function getGoogleAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const assertion = signJwt(
    {
      alg: "RS256",
      typ: "JWT"
    },
    {
      iss: env.googleClientEmail,
      scope: analyticsScope,
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now
    }
  );

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    }),
    cache: "no-store"
  });
  const json = await response.json().catch(() => null);

  if (!response.ok || typeof json?.access_token !== "string") {
    throw new Error(readGoogleError(json) || `Google token request failed with status ${response.status}.`);
  }

  return json.access_token as string;
}

function signJwt(header: Record<string, unknown>, payload: Record<string, unknown>) {
  if (!env.googlePrivateKey) {
    throw new Error("GOOGLE_PRIVATE_KEY is required for Analytics reports.");
  }

  const unsigned = `${base64Url(JSON.stringify(header))}.${base64Url(JSON.stringify(payload))}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  let signature: Buffer;
  try {
    signature = signer.sign(env.googlePrivateKey);
  } catch (error) {
    if (error instanceof Error && error.message.includes("DECODER routines")) {
      throw new Error("GOOGLE_PRIVATE_KEY is not a valid service-account private key. Paste the private_key value from the JSON key, including the BEGIN/END PRIVATE KEY lines.");
    }
    throw error;
  }
  return `${unsigned}.${base64Url(signature)}`;
}

function base64Url(value: string | Buffer) {
  const buffer = typeof value === "string" ? Buffer.from(value) : value;
  return buffer.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function runAnalyticsReport(token: string, body: Record<string, unknown>): Promise<RunReportResponse> {
  const response = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${env.gaPropertyId}:runReport`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json"
    },
    body: JSON.stringify(body),
    cache: "no-store"
  });
  const json = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(readGoogleError(json) || `Google Analytics report failed with status ${response.status}.`);
  }

  return json ?? {};
}

function summaryMetrics(report: RunReportResponse): AnalyticsMetric[] {
  const totals = report.totals?.[0]?.metricValues ?? report.rows?.[0]?.metricValues ?? [];
  const [activeUsers, sessions, views, events] = totals.map((metric) => Number(metric.value ?? 0));
  return [
    { label: "Active Users", value: formatNumber(activeUsers), detail: "Last 28 days" },
    { label: "Sessions", value: formatNumber(sessions), detail: "Visits in GA4" },
    { label: "Page Views", value: formatNumber(views), detail: "Screens + pages" },
    { label: "Events", value: formatNumber(events), detail: "Tracked interactions" }
  ];
}

function dailyRows(report: RunReportResponse): DailyAnalyticsPoint[] {
  return (report.rows ?? []).map((row) => ({
    date: formatGaDate(row.dimensionValues?.[0]?.value ?? ""),
    activeUsers: Number(row.metricValues?.[0]?.value ?? 0),
    views: Number(row.metricValues?.[1]?.value ?? 0)
  }));
}

function pageRows(report: RunReportResponse): PageAnalyticsRow[] {
  return (report.rows ?? []).map((row) => ({
    title: row.dimensionValues?.[0]?.value || "Untitled page",
    path: row.dimensionValues?.[1]?.value || "/",
    views: Number(row.metricValues?.[0]?.value ?? 0),
    activeUsers: Number(row.metricValues?.[1]?.value ?? 0)
  }));
}

function trafficRows(report: RunReportResponse): TrafficAnalyticsRow[] {
  return (report.rows ?? []).map((row) => ({
    channel: row.dimensionValues?.[0]?.value || "Unassigned",
    sessions: Number(row.metricValues?.[0]?.value ?? 0),
    activeUsers: Number(row.metricValues?.[1]?.value ?? 0)
  }));
}

function formatGaDate(value: string) {
  if (value.length !== 8) {
    return value;
  }
  const date = new Date(`${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}T00:00:00`);
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(date);
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en").format(value || 0);
}

function readGoogleError(value: unknown) {
  if (!value || typeof value !== "object") {
    return "";
  }
  if ("error_description" in value && typeof value.error_description === "string") {
    return value.error_description;
  }
  if ("error" in value && value.error && typeof value.error === "object" && "message" in value.error && typeof value.error.message === "string") {
    return value.error.message;
  }
  return "";
}
