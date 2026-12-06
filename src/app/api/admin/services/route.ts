import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteServiceFromNeon, upsertServiceToNeon } from "@/lib/db-queries";
import type { ServiceItem } from "@/types/hotel";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const service = (await request.json()) as ServiceItem;
  const saved = await upsertServiceToNeon(service);
  return NextResponse.json({ ok: true, service: saved });
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Falta id" }, { status: 400 });
  }
  await deleteServiceFromNeon(id);
  return NextResponse.json({ ok: true });
}
