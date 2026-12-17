import type { Metadata } from "next";
import { Suspense } from "react";
import { RoomDetailClient } from "@/components/RoomDetailClient";
import { SEED_HOTEL_DATA } from "@/lib/seed-data";
import { isNeonConfigured } from "@/lib/db";
import { fetchHotelDataFromNeon } from "@/lib/db-queries";

export const dynamic = "force-dynamic";

interface RoomPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
}

export async function generateMetadata({
  params,
}: RoomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hotelData = isNeonConfigured()
    ? await fetchHotelDataFromNeon().catch(() => SEED_HOTEL_DATA)
    : SEED_HOTEL_DATA;
  const room = hotelData.rooms.find((r) => r.slug === slug);

  if (!room) {
    return {
      title: "Habitación",
    };
  }

  return {
    title: room.name,
    description: room.shortDescription,
    openGraph: {
      title: `${room.name} | HOTEL 3 REYES`,
      description: room.shortDescription,
      images: [{ url: room.featuredImage, alt: room.name }],
    },
  };
}

export default async function RoomPage({ params, searchParams }: RoomPageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const guestsNum = sp.guests ? Number(sp.guests) : 2;
  const initialData = isNeonConfigured()
    ? await fetchHotelDataFromNeon().catch(() => SEED_HOTEL_DATA)
    : SEED_HOTEL_DATA;

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F6F4F0]" />}>
      <RoomDetailClient
        slug={slug}
        initialCheckIn={sp.checkIn ?? ""}
        initialCheckOut={sp.checkOut ?? ""}
        initialGuests={Number.isFinite(guestsNum) && guestsNum > 0 ? guestsNum : 2}
        initialData={initialData}
      />
    </Suspense>
  );
}
