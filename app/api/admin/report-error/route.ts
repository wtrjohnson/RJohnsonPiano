import { NextResponse } from "next/server";
import { recordAdminError } from "@/lib/admin-error-log";
import { getAdminEmail } from "@/lib/auth";

export async function POST(request: Request) {
  const email = await getAdminEmail();
  if (!email) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const body = await request.json().catch(() => null);

  recordAdminError({
    source: typeof body?.source === "string" ? body.source : "Admin error boundary",
    message: typeof body?.message === "string" ? body.message : "Unknown admin error",
    digest: typeof body?.digest === "string" ? body.digest : undefined,
    stack: typeof body?.stack === "string" ? body.stack.slice(0, 2000) : undefined
  });

  return NextResponse.json({ ok: true });
}
