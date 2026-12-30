import { NextResponse } from "next/server";
import { deleteStat, listStats, upsertStat } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";
import { statSchema } from "@/lib/validation";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ stats: listStats() });
}

export async function POST(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const parsed = statSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest(
      parsed.error.issues[0]?.message || "Invalid stat data",
      parsed.error.flatten()
    );
  }

  const saved = upsertStat({
    ...parsed.data,
    id: parsed.data.id || "",
  });
  return NextResponse.json({ stat: saved });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return badRequest("Stat id required");
  deleteStat(id);
  return NextResponse.json({ ok: true });
}
