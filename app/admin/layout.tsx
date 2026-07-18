import { AdminShell } from "@/components/admin/admin-shell";
import { getAdminEmail } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const email = await getAdminEmail();

  if (!email) {
    return (
      <section className="min-h-screen bg-[#f4f5f8] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-md">{children}</div>
      </section>
    );
  }

  return <AdminShell email={email}>{children}</AdminShell>;
}
