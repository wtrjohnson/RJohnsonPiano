import Link from "next/link";
import { BarChart3, ExternalLink } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAnalyticsDashboardData } from "@/lib/analytics-report";
import { DashboardPanel } from "@/components/admin/dashboard-widgets";

export const runtime = "nodejs";

export default async function AdminAnalyticsPage() {
  await requireAdmin();
  const analytics = await getAnalyticsDashboardData();

  return (
    <section>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-studioBlue">Analytics</p>
          <h1 className="mt-2 text-4xl font-black leading-tight tracking-[0.01em] text-black">Site Traffic</h1>
          <p className="mt-3 max-w-3xl text-base font-semibold leading-7 text-black/58">
            Review recent visitor activity from Google Analytics.
          </p>
        </div>
        <Link
          href="https://analytics.google.com/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-studioBlue px-5 py-3 text-sm font-black text-white transition hover:bg-black"
        >
          Open GA
          <ExternalLink size={16} />
        </Link>
      </div>

      {analytics.status === "setup" ? <SetupState missing={analytics.missing} /> : null}
      {analytics.status === "error" ? <ErrorState message={analytics.message} /> : null}

      {analytics.status === "ready" ? (
        <>
          <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {analytics.metrics.map((metric) => (
              <article key={metric.label} className="rounded-3xl border border-black/8 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-3xl font-black leading-none">{metric.value}</p>
                    <h2 className="mt-3 text-sm font-black uppercase tracking-[0.08em] text-black/52">{metric.label}</h2>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef1f7] text-studioBlue">
                    <BarChart3 size={20} />
                  </span>
                </div>
                <p className="mt-5 text-sm font-semibold text-black/50">{metric.detail}</p>
              </article>
            ))}
          </section>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <DashboardPanel title="Daily Activity">
              <DailyChart points={analytics.daily} />
            </DashboardPanel>

            <DashboardPanel title="Traffic Sources">
              <TrafficList rows={analytics.traffic} />
            </DashboardPanel>
          </div>

          <div className="mt-6">
            <DashboardPanel title="Top Pages">
              <TopPages rows={analytics.topPages} />
            </DashboardPanel>
          </div>
        </>
      ) : null}
    </section>
  );
}

function SetupState({ missing }: { missing: string[] }) {
  return (
    <section className="mt-6 rounded-[28px] border border-yellow-200 bg-yellow-50 p-5 text-yellow-950 shadow-sm">
      <h2 className="text-xl font-black">Analytics reporting needs one more connection</h2>
      <p className="mt-2 max-w-3xl text-sm font-semibold leading-6">
        The tracking tag can collect data with <code className="font-mono font-black">NEXT_PUBLIC_GA_MEASUREMENT_ID</code>, but the admin dashboard needs read-only access to the GA4 Data API.
      </p>
      <div className="mt-4 rounded-2xl bg-white/70 p-4">
        <p className="text-xs font-black uppercase tracking-[0.12em] text-yellow-800">Missing env vars</p>
        <p className="mt-2 font-mono text-sm font-bold">{missing.join(", ")}</p>
      </div>
    </section>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <section className="mt-6 rounded-[28px] border border-red-200 bg-red-50 p-5 text-red-950 shadow-sm">
      <h2 className="text-xl font-black">Could not load analytics</h2>
      <p className="mt-2 max-w-3xl text-sm font-semibold leading-6">{message}</p>
    </section>
  );
}

function DailyChart({ points }: { points: Array<{ date: string; activeUsers: number; views: number }> }) {
  if (!points.length) {
    return <p className="rounded-2xl bg-[#fafbfc] p-4 text-sm font-semibold text-black/58">No analytics rows returned for the last 28 days yet.</p>;
  }

  const maxViews = Math.max(...points.map((point) => point.views), 1);
  return (
    <div>
      <div className="flex h-64 items-end gap-2 border-b border-black/10 pb-3">
        {points.map((point) => (
          <div key={point.date} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2">
            <div className="flex h-48 w-full items-end rounded-t-xl bg-[#eef1f7]">
              <div
                className="w-full rounded-t-xl bg-studioBlue"
                style={{ height: `${Math.max((point.views / maxViews) * 100, point.views > 0 ? 6 : 0)}%` }}
                aria-label={`${point.date}: ${point.views} page views, ${point.activeUsers} active users`}
                title={`${point.date}: ${point.views} views, ${point.activeUsers} users`}
              />
            </div>
            <span className="hidden text-[11px] font-black text-black/42 sm:block">{point.date}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold text-black/50">Bars show page views for each day. Hover a bar for active users.</p>
    </div>
  );
}

function TopPages({ rows }: { rows: Array<{ title: string; path: string; views: number; activeUsers: number }> }) {
  if (!rows.length) {
    return <p className="rounded-2xl bg-[#fafbfc] p-4 text-sm font-semibold text-black/58">No top pages returned yet.</p>;
  }

  const maxViews = Math.max(...rows.map((row) => row.views), 1);
  return (
    <div className="grid gap-3">
      {rows.map((row) => (
        <article key={`${row.path}-${row.title}`} className="rounded-2xl border border-black/8 bg-[#fafbfc] p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-black">{row.title}</h3>
              <p className="mt-1 text-sm font-semibold text-black/50">{row.path}</p>
            </div>
            <p className="text-sm font-black text-black">{row.views.toLocaleString()} views</p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/8">
            <div className="h-full rounded-full bg-studioBlue" style={{ width: `${Math.max((row.views / maxViews) * 100, 4)}%` }} />
          </div>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.08em] text-black/42">{row.activeUsers.toLocaleString()} active users</p>
        </article>
      ))}
    </div>
  );
}

function TrafficList({ rows }: { rows: Array<{ channel: string; sessions: number; activeUsers: number }> }) {
  if (!rows.length) {
    return <p className="rounded-2xl bg-[#fafbfc] p-4 text-sm font-semibold text-black/58">No traffic channels returned yet.</p>;
  }

  const maxSessions = Math.max(...rows.map((row) => row.sessions), 1);
  return (
    <div className="grid gap-3">
      {rows.map((row) => (
        <article key={row.channel} className="rounded-2xl bg-[#fafbfc] p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-black">{row.channel}</h3>
            <p className="text-sm font-black">{row.sessions.toLocaleString()}</p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/8">
            <div className="h-full rounded-full bg-studioBlue" style={{ width: `${Math.max((row.sessions / maxSessions) * 100, 4)}%` }} />
          </div>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.08em] text-black/42">{row.activeUsers.toLocaleString()} active users</p>
        </article>
      ))}
    </div>
  );
}
