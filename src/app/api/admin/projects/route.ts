import { NextResponse } from "next/server";
import { deleteProject, listProjects, upsertProject } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";
import { projectSchema } from "@/lib/validation";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ projects: listProjects() });
}

export async function POST(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest(
      parsed.error.issues[0]?.message || "Invalid project data",
      parsed.error.flatten()
    );
  }

  const saved = upsertProject({
    ...parsed.data,
    id: parsed.data.id || "",
  });
  return NextResponse.json({ project: saved });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return badRequest("Project id required");
  deleteProject(id);
  return NextResponse.json({ ok: true });
}
