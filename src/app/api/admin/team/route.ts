import { NextResponse } from "next/server";
import { deleteTeamMember, listTeam, upsertTeamMember } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ team: listTeam() });
}

export async function POST(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  if (!body.name || !body.role) {
    return badRequest("name and role are required");
  }

  const saved = upsertTeamMember({
    id: typeof body.id === "string" ? body.id : "",
    name: String(body.name).slice(0, 100),
    role: String(body.role).slice(0, 120),
    bio: String(body.bio || "").slice(0, 500),
    imageUrl: String(body.imageUrl || "/images/portrait-1.svg"),
    specialty: String(body.specialty || "").slice(0, 120),
    sortOrder: Number(body.sortOrder || 0),
  });

  return NextResponse.json({ member: saved });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return badRequest("Member id required");
  deleteTeamMember(id);
  return NextResponse.json({ ok: true });
}
