import { requestAdminLink, devSignIn } from "@/app/actions/auth";
import { hasDatabase } from "@/lib/env";

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-md rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Teacher admin sign in</h1>
      <p className="mt-2 text-sm leading-6 text-ink/68">Enter the approved teacher email address to receive a magic link.</p>
      {params.sent ? <p className="mt-4 rounded-md bg-mist px-3 py-2 text-sm text-moss">If the email is approved, a sign-in link has been sent.</p> : null}
      {params.error ? (
        <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {params.error === "rate" ? "Too many attempts. Please wait a few minutes and try again." : "That link is invalid or expired."}
        </p>
      ) : null}
      <form action={requestAdminLink} className="mt-5 grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          Email or access code
          <input name="email" type="text" required className="rounded-md border border-ink/15 px-3 py-2" />
        </label>
        <button className="rounded-md bg-moss px-4 py-2 font-semibold text-white">Send magic link</button>
      </form>
      {!hasDatabase() ? (
        <form action={devSignIn} className="mt-4">
          <button className="w-full rounded-md border border-ink/15 px-4 py-2 text-sm font-semibold">Local dev sign in</button>
        </form>
      ) : null}
    </div>
  );
}
