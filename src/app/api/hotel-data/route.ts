import { NextResponse } from "next/server";
import { SEED_HOTEL_DATA } from "@/data/hotelData";
import { isNeonConfigured } from "@/lib/db";
import { fetchHotelDataFromNeon } from "@/lib/db-queries";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isNeonConfigured()) {
    return NextResponse.json({ mode: "local", data: SEED_HOTEL_DATA });
  }

  try {
    const data = await fetchHotelDataFromNeon();
    return NextResponse.json({ mode: "neon", data });
  } catch (error) {
    console.error("Error consultando Neon Postgres:", error);
    return NextResponse.json(
      { mode: "local", data: SEED_HOTEL_DATA, warning: "Fallback local activo" },
      { status: 200 }
    );
  }
}
