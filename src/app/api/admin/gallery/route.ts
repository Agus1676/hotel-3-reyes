import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteGalleryFromNeon, upsertGalleryToNeon } from "@/lib/db-queries";
import type { GalleryPhoto } from "@/types/hotel";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const photo = (await request.json()) as GalleryPhoto;
  const saved = await upsertGalleryToNeon(photo);
  return NextResponse.json({ ok: true, photo: saved });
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
  await deleteGalleryFromNeon(id);
  return NextResponse.json({ ok: true });
}
