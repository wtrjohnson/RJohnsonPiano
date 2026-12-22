"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  BarChart3,
  ChevronDown,
  FileText,
  Home,
  LayoutDashboard,
  Newspaper,
  Pin,
  PencilLine,
  Plus,
  Quote,
  ReceiptText,
  ScrollText,
  Settings,
  Users
} from "lucide-react";
import { signOut } from "@/app/actions/auth";

const primaryNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Page Text", href: "/admin/pages", icon: PencilLine },
  { label: "Blog", href: "/admin/blog", icon: Newspaper },
  { label: "Events", href: "/admin/events", icon: CalendarDays },
  { label: "Policies", href: "/admin/policies", icon: ScrollText },
  { label: "Tuition", href: "/admin/tuition", icon: ReceiptText },
  { label: "Resources", href: "/admin/resources", icon: FileText },
  { label: "Testimonials", href: "/admin/testimonials", icon: Quote },
  { label: "Leads", href: "/admin/leads", icon: Users }
];

const quickNew = [
  { label: "Blog Post", href: "/admin/blog?new=1", icon: Newspaper },
  { label: "Event", href: "/admin/events?new=1", icon: CalendarDays },
  { label: "Term Note", href: "/admin/events?newNote=1", icon: Pin },
  { label: "Policy", href: "/admin/policies?new=1", icon: ScrollText },
  { label: "Tuition Setting", href: "/admin/tuition?new=1", icon: ReceiptText },
  { label: "Resource", href: "/admin/resources?new=1", icon: FileText },
  { label: "Testimonial", href: "/admin/testimonials?new=1", icon: Quote }
];

const pageTitles = [
  ["/admin/pages", "Page Text"],
  ["/admin/analytics", "Analytics"],
  ["/admin/blog", "Blog"],
  ["/admin/events", "Events"],
  ["/admin/policies", "Policies"],
  ["/admin/tuition", "Tuition"],
  ["/admin/resources", "Resources"],
  ["/admin/testimonials", "Testimonials"],
  ["/admin/leads", "Leads"],
  ["/admin", "Dashboard"]
];

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const title = pageTitles.find(([href]) => pathname === href || (href !== "/admin" && pathname.startsWith(href)))?.[1] ?? "Admin";

  return (
    <section className="min-h-screen bg-[#f4f5f8] text-black">
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[252px] border-r border-black/8 bg-white px-4 py-5 lg:flex lg:flex-col">
        <SidebarContent pathname={pathname} email={email} />
      </aside>

      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-30 border-b border-black/8 bg-white/92 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.14em] text-studioBlue">Teacher admin</p>
              <h1 className="mt-1 text-2xl font-black leading-tight">{title}</h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-4 py-2 text-sm font-bold text-black transition hover:border-studioBlue hover:text-studioBlue">
                <Home size={16} />
                View Site
              </Link>
              <form action={signOut}>
                <button className="rounded-full border border-black/12 bg-white px-4 py-2 text-sm font-bold text-black transition hover:border-studioBlue hover:text-studioBlue">
                  Sign out
                </button>
              </form>
            </div>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            <AdminNewMenu compact />
            {primaryNav.map((item) => (
              <MobileNavItem key={item.href} item={item} pathname={pathname} />
            ))}
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </div>
    </section>
  );
}

function SidebarContent({ pathname, email }: { pathname: string; email: string }) {
  return (
    <>
      <Link href="/admin" className="flex items-center gap-3 px-2" aria-label="Piano Studio admin dashboard">
        <Image src="/RJLogo.png" alt="Piano Studio of Rene Johnson logo" width={46} height={46} className="h-[46px] w-[46px]" />
        <div>
          <p className="text-base font-black leading-tight">Piano Studio</p>
          <p className="text-xs font-semibold text-black/55">Admin dashboard</p>
        </div>
      </Link>

      <div className="mt-7">
        <AdminNewMenu />
      </div>

      <nav className="mt-6 grid gap-1" aria-label="Admin navigation">
        {primaryNav.map((item) => (
          <SidebarNavItem key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>

      <div className="mt-auto border-t border-black/10 pt-4">
        <p className="truncate px-3 text-xs font-semibold text-black/50">{email}</p>
        <Link href="/" className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold text-black/68 transition hover:bg-[#eef1f7] hover:text-black">
          <Home size={18} />
          View Site
        </Link>
        <form action={signOut}>
          <button className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold text-black/68 transition hover:bg-[#eef1f7] hover:text-black">
            <Settings size={18} />
            Sign out
          </button>
        </form>
      </div>
    </>
  );
}

function AdminNewMenu({ compact = false }: { compact?: boolean }) {
  return (
    <details className={`group relative ${compact ? "shrink-0" : ""}`}>
      <summary
        className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-full bg-studioBlue text-sm font-black text-white shadow-sm transition hover:bg-black ${
          compact ? "px-4 py-2" : "px-4 py-3"
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Plus size={18} />
          New
        </span>
        <ChevronDown size={16} className="transition group-open:rotate-180" />
      </summary>
      <div className={`z-50 mt-2 min-w-[220px] rounded-2xl border border-black/10 bg-white p-2 shadow-xl ${compact ? "absolute left-0 top-full" : "absolute left-0 right-0 top-full"}`}>
        {quickNew.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold text-black/70 transition hover:bg-[#eef1f7] hover:text-black">
              <Icon size={17} />
              New {item.label}
            </Link>
          );
        })}
      </div>
    </details>
  );
}

function SidebarNavItem({ item, pathname }: { item: (typeof primaryNav)[number]; pathname: string }) {
  const Icon = item.icon;
  const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
        active ? "bg-[#eef1f7] text-studioBlue" : "text-black/62 hover:bg-[#f4f5f8] hover:text-black"
      }`}
    >
      <Icon size={18} />
      {item.label}
    </Link>
  );
}

function MobileNavItem({ item, pathname }: { item: (typeof primaryNav)[number]; pathname: string }) {
  const Icon = item.icon;
  const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
  return (
    <Link
      href={item.href}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-sm font-bold ${
        active ? "border-studioBlue bg-studioBlue text-white" : "border-black/10 bg-white text-black/65"
      }`}
    >
      <Icon size={15} />
      {item.label}
    </Link>
  );
}
