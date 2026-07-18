import Link from "next/link";
import {
  CalendarDays,
  FileText,
  Newspaper,
  PencilLine,
  Quote,
  ReceiptText,
  ScrollText,
  Users
} from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAdminErrors, messageFromError, recordAdminError } from "@/lib/admin-error-log";
import { getAdminHealthItems, type HealthItem } from "@/lib/admin-health";
import {
  getAllEvents,
  getAllPosts,
  getAllResources,
  getAllTestimonials,
  getAllTuitionSettings,
  getLeads,
  getPolicies
} from "@/lib/content";
import { formatDateTime } from "@/lib/format";
import { pageContentDefinitions } from "@/lib/page-content";
import { DashboardPanel, MetricCard, StatusPill } from "@/components/admin/dashboard-widgets";

type CountItem = {
  label: string;
  count: number;
  href: string;
  detail: string;
  icon: typeof Newspaper;
};

type RecentItem = {
  label: string;
  title: string;
  detail: string;
  href: string;
};

export default async function AdminPage() {
  await requireAdmin();
  const [counts, healthItems, recent] = await Promise.all([getDashboardCounts(), getAdminHealthItems(), getRecentItems()]);
  const errors = getAdminErrors();
  const attentionItems = getAttentionItems(healthItems, errors);

  return (
    <section>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-studioBlue">Admin overview</p>
          <h1 className="mt-2 text-4xl font-black leading-tight tracking-[0.01em] text-black">Dashboard</h1>
          <p className="mt-3 max-w-3xl text-base font-semibold leading-7 text-black/58">
            Review site health, jump into common edits, and keep an eye on new family inquiries.
          </p>
        </div>
        <Link href="/" className="inline-flex w-fit items-center justify-center rounded-full bg-studioBlue px-5 py-3 text-sm font-black text-white transition hover:bg-black">
          View Site
        </Link>
      </div>

      <section className="mt-6 rounded-[28px] border border-black/8 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-base font-black">System status</h2>
            <p className="mt-1 text-sm font-semibold text-black/50">Hover or focus a pill for details.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {healthItems.map((item) => (
              <StatusPill key={item.label} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {counts.map((item) => (
          <MetricCard key={item.label} label={item.label} count={item.count} href={item.href} detail={item.detail} icon={item.icon} />
        ))}
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <DashboardPanel title="Needs Attention">
          {attentionItems.length ? (
            <div className="grid gap-3">
              {attentionItems.map((item) => (
                <article key={`${item.source}-${item.title}`} className="rounded-2xl border border-black/8 bg-[#fafbfc] p-4">
                  <p className={`text-xs font-black uppercase tracking-[0.12em] ${item.status === "error" ? "text-red-700" : "text-yellow-800"}`}>{item.source}</p>
                  <h3 className="mt-2 font-black">{item.title}</h3>
                  <p className="mt-1 text-sm font-semibold leading-6 text-black/58">{item.detail}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-green-50 p-4 text-green-800">
              <p className="font-black">Nothing needs attention right now.</p>
              <p className="mt-1 text-sm font-semibold opacity-80">Refresh the dashboard to rerun health checks.</p>
            </div>
          )}
        </DashboardPanel>

        <DashboardPanel title="Recent Content" action={<Link href="/admin/blog" className="text-sm font-black text-studioBlue">Manage all</Link>}>
          {recent.length ? (
            <div className="divide-y divide-black/8">
              {recent.map((item) => (
                <Link key={`${item.label}-${item.title}`} href={item.href} className="grid gap-1 py-4 transition hover:text-studioBlue">
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-black/40">{item.label}</p>
                  <h3 className="font-black">{item.title}</h3>
                  <p className="text-sm font-semibold text-black/54">{item.detail}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl bg-[#fafbfc] p-4 text-sm font-semibold text-black/58">No recent content to show yet.</p>
          )}
        </DashboardPanel>
      </div>
    </section>
  );
}

async function getDashboardCounts(): Promise<CountItem[]> {
  const countJobs = [
    ["Blog Posts", "/admin/blog", getAllPosts(), "Write and edit Medley Blog entries.", Newspaper],
    ["Events", "/admin/events", getAllEvents(), "Maintain studio calendar dates.", CalendarDays],
    ["Page Text", "/admin/pages", Promise.resolve(pageContentDefinitions), "Edit page headings and intro copy.", PencilLine],
    ["Policies", "/admin/policies", getPolicies(), "Update policy sections.", ScrollText],
    ["Tuition", "/admin/tuition", getAllTuitionSettings(), "Adjust term rates and fees.", ReceiptText],
    ["Resources", "/admin/resources", getAllResources(), "Manage theory links and materials.", FileText],
    ["Testimonials", "/admin/testimonials", getAllTestimonials(), "Review family and student quotes.", Quote],
    ["Leads", "/admin/leads", getLeads(), "Review contact form submissions.", Users]
  ] as const;

  const settled = await Promise.all(
    countJobs.map(async ([label, href, promise, detail, icon]) => {
      try {
        const rows = await promise;
        return { label, href, count: rows.length, detail, icon };
      } catch (error) {
        const message = messageFromError(error);
        recordAdminError({ source: `Dashboard count: ${label}`, message });
        return { label, href, count: 0, detail: "Could not load this count.", icon };
      }
    })
  );

  return settled;
}

async function getRecentItems(): Promise<RecentItem[]> {
  const [posts, events, leads] = await Promise.all([getAllPosts(), getAllEvents(), getLeads()]);
  const postItems = posts.slice(0, 3).map((post, index) => ({
    label: "Blog",
    title: post.title,
    detail: "updatedAt" in post && post.updatedAt ? `Updated ${formatDateTime(post.updatedAt)}` : post.status,
    href: "id" in post ? `/admin/blog?edit=${post.id}` : `/admin/blog?editIndex=${index}`
  }));
  const eventItems = events.slice(0, 3).map((event, index) => ({
    label: "Event",
    title: event.title,
    detail: formatDateTime(event.startAt),
    href: "id" in event ? `/admin/events?edit=${event.id}` : `/admin/events?editIndex=${index}`
  }));
  const leadItems = leads.slice(0, 3).map((lead) => ({
    label: "Lead",
    title: lead.studentName,
    detail: `${lead.status} · ${formatDateTime(lead.createdAt)}`,
    href: "/admin/leads"
  }));

  return [...leadItems, ...eventItems, ...postItems].slice(0, 8);
}

function getAttentionItems(healthItems: HealthItem[], errors: ReturnType<typeof getAdminErrors>) {
  const healthWarnings = healthItems
    .filter((item) => item.status !== "ok")
    .map((item) => ({
      source: item.label,
      title: item.summary,
      detail: item.detail ?? "Review this setting.",
      status: item.status
    }));
  const errorItems = errors.slice(0, 3).map((error) => ({
    source: error.source,
    title: error.message,
    detail: new Date(error.createdAt).toLocaleString(),
    status: "error" as const
  }));

  return [...healthWarnings, ...errorItems];
}
