import { NextResponse } from "next/server";
import { deleteService, listServices, upsertService } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";
import { serviceSchema } from "@/lib/validation";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ services: listServices() });
}

export async function POST(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest(
      parsed.error.issues[0]?.message || "Invalid service data",
      parsed.error.flatten()
    );
  }

  const saved = upsertService({
    ...parsed.data,
    id: parsed.data.id || "",
  });
  return NextResponse.json({ service: saved });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return badRequest("Service id required");
  deleteService(id);
  return NextResponse.json({ ok: true });
}
