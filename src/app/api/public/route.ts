import { NextResponse } from "next/server";
import { getAgencySnapshot } from "@/lib/db";

export async function GET() {
  const snapshot = getAgencySnapshot();
  return NextResponse.json(snapshot);
}
