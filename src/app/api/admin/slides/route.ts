import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteSlideFromNeon, upsertSlideToNeon } from "@/lib/db-queries";
import type { BentoSlide } from "@/types/hotel";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const slide = (await request.json()) as BentoSlide;
  const saved = await upsertSlideToNeon(slide);
  return NextResponse.json({ ok: true, slide: saved });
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
  await deleteSlideFromNeon(id);
  return NextResponse.json({ ok: true });
}
