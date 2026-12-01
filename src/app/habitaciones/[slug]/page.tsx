import type { Metadata } from "next";
import { Suspense } from "react";
import { RoomDetailClient } from "@/components/RoomDetailClient";
import { SEED_ROOMS } from "@/lib/seed-data";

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
  const room = SEED_ROOMS.find((r) => r.slug === slug);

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

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F9F8F6]" />}>
      <RoomDetailClient
        slug={slug}
        initialCheckIn={sp.checkIn ?? ""}
        initialCheckOut={sp.checkOut ?? ""}
        initialGuests={Number.isFinite(guestsNum) && guestsNum > 0 ? guestsNum : 2}
      />
    </Suspense>
  );
}
