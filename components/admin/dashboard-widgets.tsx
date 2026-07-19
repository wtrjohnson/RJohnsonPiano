import Link from "next/link";
import { AlertTriangle, Check, CircleAlert, type LucideIcon } from "lucide-react";
import type { HealthItem, HealthStatus } from "@/lib/admin-health";

const statusStyles: Record<HealthStatus, string> = {
  ok: "bg-green-100 text-green-800 ring-green-200",
  warning: "bg-yellow-100 text-yellow-900 ring-yellow-200",
  error: "bg-red-100 text-red-800 ring-red-200"
};

export function StatusPill({ item }: { item: HealthItem }) {
  const Icon = item.status === "ok" ? Check : item.status === "warning" ? AlertTriangle : CircleAlert;

  return (
    <div className="group relative">
      <button
        type="button"
        className={`inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs font-black ring-1 transition focus:outline-none focus:ring-2 ${statusStyles[item.status]}`}
        aria-label={`${item.label}: ${item.summary}. ${item.detail ?? ""}`}
      >
        <Icon size={14} />
        <span>{shortStatusLabel(item.label)}</span>
      </button>
      <div className="pointer-events-none absolute left-0 top-full z-20 mt-2 hidden w-72 rounded-2xl border border-black/10 bg-white p-4 text-left shadow-xl group-hover:block group-focus-within:block">
        <p className="text-xs font-black uppercase tracking-[0.12em] text-black/45">{item.label}</p>
        <p className="mt-2 text-sm font-black text-black">{item.summary}</p>
        {item.detail ? <p className="mt-2 text-sm font-semibold leading-6 text-black/62">{item.detail}</p> : null}
      </div>
    </div>
  );
}

export function MetricCard({
  label,
  count,
  href,
  detail,
  icon: Icon
}: {
  label: string;
  count: number | string;
  href: string;
  detail?: string;
  icon: LucideIcon;
}) {
  return (
    <Link href={href} className="rounded-3xl border border-black/8 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-studioBlue/40 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-3xl font-black leading-none">{count}</p>
          <h2 className="mt-3 text-sm font-black uppercase tracking-[0.08em] text-black/52">{label}</h2>
        </div>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef1f7] text-studioBlue">
          <Icon size={20} />
        </span>
      </div>
      <p className="mt-5 text-sm font-semibold text-black/50">{detail ?? "Manage content"}</p>
    </Link>
  );
}

export function DashboardPanel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-[28px] border border-black/8 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-xl font-black leading-tight">{title}</h2>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function shortStatusLabel(label: string) {
  return label
    .replace("Database connection", "Database")
    .replace("Resend email", "Resend")
    .replace("Analytics", "Analytics")
    .replace("Admin auth secret", "Auth")
    .replace("Admin access code", "Access")
    .replace("Public site URL", "Site URL")
    .replace("Admin email routing", "Email");
}
