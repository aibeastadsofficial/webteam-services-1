import { NextResponse } from "next/server";
import { listPages, upsertPageContent } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ pages: listPages() });
}

export async function PUT(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  if (!body.slug || !body.title || !body.headline) {
    return badRequest("slug, title, and headline are required");
  }

  const updated = upsertPageContent({
    slug: String(body.slug),
    title: String(body.title),
    eyebrow: String(body.eyebrow || ""),
    headline: String(body.headline),
    subheadline: String(body.subheadline || ""),
    content:
      typeof body.content === "object" && body.content !== null
        ? body.content
        : {},
    seoTitle: String(body.seoTitle || body.title),
    seoDescription: String(body.seoDescription || body.subheadline || ""),
    updatedAt: new Date().toISOString(),
  });

  return NextResponse.json({ page: updated });
}
