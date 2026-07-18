import Link from "next/link";
import { AlertTriangle, CheckCircle2, CircleAlert } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAdminErrors, messageFromError, recordAdminError } from "@/lib/admin-error-log";
import { getAdminHealthItems, type HealthItem, type HealthStatus } from "@/lib/admin-health";
import { getAllEvents, getAllPosts, getLeads, getPolicies, getResources } from "@/lib/content";
import { pageContentDefinitions } from "@/lib/page-content";

type CountItem = {
  label: string;
  count: number;
  href: string;
  status: "ok" | "error";
  detail?: string;
};

const healthStyles: Record<HealthStatus, string> = {
  ok: "border-green-700 bg-green-50 text-green-800",
  warning: "border-yellow-700 bg-yellow-50 text-yellow-900",
  error: "border-red-700 bg-red-50 text-red-800"
};

export default async function AdminPage() {
  await requireAdmin();
  const [counts, healthItems] = await Promise.all([getDashboardCounts(), getAdminHealthItems()]);
  const errors = getAdminErrors();

  return (
    <section className="bg-white">
      <div className="border-b-2 border-black pb-8">
        <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin overview</p>
        <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Teacher Dashboard</h1>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {counts.map((item) => (
          <Link key={item.label} href={item.href} className="border-2 border-black bg-white p-5 transition hover:bg-studioBlue hover:text-white">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-3xl font-black">{item.status === "ok" ? item.count : "!"}</p>
                <p className="mt-2 text-sm font-black uppercase tracking-[0.08em]">{item.label}</p>
              </div>
              {item.status === "ok" ? <CheckCircle2 size={20} /> : <CircleAlert size={20} />}
            </div>
            {item.detail ? <p className="mt-3 text-sm font-semibold leading-6 opacity-75">{item.detail}</p> : null}
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">System status</p>
            <h2 className="mt-2 text-3xl font-black leading-tight">Launch readiness checks</h2>
          </div>
          <p className="text-sm font-semibold text-black/58">Refresh this page to rerun checks.</p>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {healthItems.map((item) => (
            <HealthCard key={item.label} item={item} />
          ))}
        </div>
      </section>

      <section className="mt-10 border-t-2 border-black pt-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Error log</p>
            <h2 className="mt-2 text-3xl font-black leading-tight">Recent admin errors</h2>
          </div>
          <p className="text-sm font-semibold text-black/58">Stores the latest 20 errors while this server process is running.</p>
        </div>

        {errors.length ? (
          <div className="mt-5 divide-y-2 divide-black/12 border-2 border-black bg-white">
            {errors.map((error) => (
              <article key={error.id} className="p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.12em] text-red-700">{error.source}</p>
                    <h3 className="mt-2 text-xl font-black">{error.message}</h3>
                  </div>
                  <time className="text-sm font-semibold text-black/55">{new Date(error.createdAt).toLocaleString()}</time>
                </div>
                {error.digest ? <p className="mt-3 text-sm font-semibold text-black/60">Digest: {error.digest}</p> : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 border-2 border-black bg-white p-5">
            <p className="text-xl font-black">No admin errors captured.</p>
            <p className="mt-2 font-medium leading-7 text-black/68">If an admin route crashes, it will report here after the error boundary loads.</p>
          </div>
        )}
      </section>
    </section>
  );
}

function HealthCard({ item }: { item: HealthItem }) {
  const Icon = item.status === "ok" ? CheckCircle2 : item.status === "warning" ? AlertTriangle : CircleAlert;

  return (
    <article className={`border-2 p-5 ${healthStyles[item.status]}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.12em]">{item.label}</p>
          <h3 className="mt-2 text-2xl font-black leading-tight">{item.summary}</h3>
        </div>
        <Icon size={24} />
      </div>
      {item.detail ? <p className="mt-4 text-sm font-semibold leading-6 opacity-80">{item.detail}</p> : null}
    </article>
  );
}

async function getDashboardCounts(): Promise<CountItem[]> {
  const countJobs = [
    ["Blog posts", "/admin/blog", getAllPosts()],
    ["Events", "/admin/events", getAllEvents()],
    ["Policies", "/admin/policies", getPolicies()],
    ["Resources", "/admin/resources", getResources()],
    ["Leads", "/admin/leads", getLeads()],
    ["Page text", "/admin/pages", Promise.resolve(pageContentDefinitions)]
  ] as const;

  const settled = await Promise.all(
    countJobs.map(async ([label, href, promise]) => {
      try {
        const rows = await promise;
        return { label, href, count: rows.length, status: "ok" as const };
      } catch (error) {
        const message = messageFromError(error);
        recordAdminError({ source: `Dashboard count: ${label}`, message });
        return {
          label,
          href,
          count: 0,
          status: "error" as const,
          detail: message
        };
      }
    })
  );

  return settled;
}
