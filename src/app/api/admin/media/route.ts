import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { addMediaAsset, deleteMediaAsset, listMedia } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const ALLOWED_EXT = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".svg",
  ".mp4",
  ".webm",
]);

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ media: listMedia() });
}

export async function POST(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    const formData = await req.formData();
    const file = formData.get("file");
    const title = String(formData.get("title") || "Uploaded Asset").slice(0, 120);
    const category = String(formData.get("category") || "General").slice(0, 60);
    const altText = String(formData.get("altText") || title).slice(0, 200);

    if (!(file instanceof File)) {
      return badRequest("File is required");
    }
    if (file.size > 15 * 1024 * 1024) {
      return badRequest("File exceeds 15MB limit");
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) {
      return badRequest("Unsupported file extension");
    }

    if (process.env.VERCEL === "1") {
      return badRequest(
        "Direct filesystem uploads are disabled on serverless deployments. Please register an external image/video URL or connect Vercel Blob storage."
      );
    }

    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }

    const filename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);

    const type = ext === ".mp4" || ext === ".webm" ? "video" : "image";
    const asset = addMediaAsset({
      title,
      url: `/uploads/${filename}`,
      type,
      category,
      altText,
    });
    return NextResponse.json({ asset }, { status: 201 });
  }

  const body = await req.json();
  if (!body.url || !body.title) {
    return badRequest("title and url are required");
  }
  const asset = addMediaAsset({
    title: String(body.title).slice(0, 120),
    url: String(body.url).slice(0, 500),
    type: body.type === "video" ? "video" : "image",
    category: String(body.category || "General").slice(0, 60),
    altText: String(body.altText || body.title).slice(0, 200),
  });
  return NextResponse.json({ asset }, { status: 201 });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return badRequest("Media id required");
  deleteMediaAsset(id);
  return NextResponse.json({ ok: true });
}
