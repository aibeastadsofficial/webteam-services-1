import { NextResponse } from "next/server";
import {
  deleteTestimonial,
  listTestimonials,
  upsertTestimonial,
} from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";
import { testimonialSchema } from "@/lib/validation";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ testimonials: listTestimonials() });
}

export async function POST(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest(
      parsed.error.issues[0]?.message || "Invalid testimonial data",
      parsed.error.flatten()
    );
  }

  const saved = upsertTestimonial({
    ...parsed.data,
    id: parsed.data.id || "",
  });
  return NextResponse.json({ testimonial: saved });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return badRequest("Testimonial id required");
  deleteTestimonial(id);
  return NextResponse.json({ ok: true });
}
