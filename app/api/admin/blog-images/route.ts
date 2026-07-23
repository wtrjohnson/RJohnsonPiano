import { list } from "@vercel/blob";
import { NextResponse } from "next/server";
import { getAdminEmail } from "@/lib/auth";
import { isApprovedAdminEmail } from "@/lib/env";

export async function GET() {
  const email = await getAdminEmail();
  if (!email || !isApprovedAdminEmail(email)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Vercel Blob is not configured yet." }, { status: 503 });
  }

  const result = await list({ prefix: "blog/", limit: 100 });
  return NextResponse.json({
    images: result.blobs.map((blob) => ({
      url: blob.url,
      pathname: blob.pathname,
      uploadedAt: blob.uploadedAt
    }))
  });
}
