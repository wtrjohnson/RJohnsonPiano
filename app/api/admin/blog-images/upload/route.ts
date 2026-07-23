import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { getAdminEmail } from "@/lib/auth";
import { isApprovedAdminEmail } from "@/lib/env";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/gif", "image/webp"]);
const maxUploadBytes = 4 * 1024 * 1024;

export async function POST(request: Request) {
  const email = await getAdminEmail();
  if (!email || !isApprovedAdminEmail(email)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Vercel Blob is not configured yet." }, { status: 503 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Choose an image file to upload." }, { status: 400 });
  }

  if (!allowedTypes.has(file.type)) {
    return NextResponse.json({ error: "Use a PNG, JPG, GIF, or WebP image." }, { status: 400 });
  }

  if (file.size > maxUploadBytes) {
    return NextResponse.json({ error: "Please choose an image smaller than 4 MB." }, { status: 400 });
  }

  const blob = await put(`blog/${safeFileName(file.name)}`, file, {
    access: "public",
    addRandomSuffix: true,
    contentType: file.type
  });

  return NextResponse.json({
    image: {
      url: blob.url,
      pathname: blob.pathname
    }
  });
}

function safeFileName(value: string) {
  const cleaned = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return cleaned || "blog-image.jpg";
}
