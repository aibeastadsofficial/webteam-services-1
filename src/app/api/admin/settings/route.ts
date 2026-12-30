import { NextResponse } from "next/server";
import { getSiteSettings, updateSiteSettings } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";
import { settingsSchema } from "@/lib/validation";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ settings: getSiteSettings() });
}

export async function PUT(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest(
      parsed.error.issues[0]?.message || "Invalid settings payload",
      parsed.error.flatten()
    );
  }

  const updated = updateSiteSettings(parsed.data);
  return NextResponse.json({ settings: updated });
}
