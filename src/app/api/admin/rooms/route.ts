import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteRoomFromNeon, upsertRoomToNeon } from "@/lib/db-queries";
import type { Room } from "@/types/hotel";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const room = (await request.json()) as Room;
  const saved = await upsertRoomToNeon(room);
  return NextResponse.json({ ok: true, room: saved });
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
  await deleteRoomFromNeon(id);
  return NextResponse.json({ ok: true });
}
