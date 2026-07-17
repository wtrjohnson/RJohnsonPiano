import { verifyAdminLink } from "@/app/actions/auth";

export default async function VerifyLoginPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  return (
    <form action={verifyAdminLink} className="mx-auto max-w-md rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Complete sign in</h1>
      <input type="hidden" name="email" value={params.email ?? ""} />
      <input type="hidden" name="token" value={params.token ?? ""} />
      <p className="mt-2 text-sm leading-6 text-ink/68">Click below to open the teacher dashboard.</p>
      <button className="mt-5 w-full rounded-md bg-moss px-4 py-2 font-semibold text-white">Sign in</button>
    </form>
  );
}
