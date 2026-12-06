import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { saveSettingsToNeon } from "@/lib/db-queries";
import type { HotelSettings } from "@/types/hotel";

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const settings = (await request.json()) as HotelSettings;
  const saved = await saveSettingsToNeon(settings);
  return NextResponse.json({ ok: true, settings: saved });
}
