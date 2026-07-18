import Link from "next/link";
import { signOut } from "@/app/actions/auth";
import { getAdminEmail } from "@/lib/auth";

const nav = [
  ["Dashboard", "/admin"],
  ["Page Text", "/admin/pages"],
  ["Blog", "/admin/blog"],
  ["Events", "/admin/events"],
  ["Policies", "/admin/policies"],
  ["Tuition", "/admin/tuition"],
  ["Resources", "/admin/resources"],
  ["Testimonials", "/admin/testimonials"],
  ["Leads", "/admin/leads"]
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const email = await getAdminEmail();
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-ink/10 bg-white p-4">
          <nav className="flex flex-wrap gap-2 text-sm">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-md px-3 py-2 font-medium text-ink/75 hover:bg-mist">
                {label}
              </Link>
            ))}
          </nav>
          {email ? (
            <form action={signOut}>
              <button className="rounded-md border border-ink/15 px-3 py-2 text-sm font-semibold">Sign out</button>
            </form>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
