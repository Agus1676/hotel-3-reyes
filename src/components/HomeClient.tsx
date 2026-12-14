"use client";

import { useState } from "react";
import { AmenitiesCarouselSection } from "@/components/sections/AmenitiesCarouselSection";
import { ExperienceBentoSection } from "@/components/sections/ExperienceBentoSection";
import { Footer } from "@/components/sections/Footer";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { Navbar } from "@/components/sections/Navbar";
import { RoomsSection } from "@/components/sections/RoomsSection";
import { useHotelData } from "@/hooks/useHotelData";
import type { BookingQuery } from "@/types/hotel";

export function HomeClient() {
  const { data } = useHotelData();
  const [bookingQuery, setBookingQuery] = useState<BookingQuery | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC]">
      <Navbar settings={data.settings} transparentOnTop />
      <main className="flex-1">
        <HeroSection
          settings={data.settings}
          onSearch={(query) => setBookingQuery(query)}
        />
        <ExperienceBentoSection />
        <AmenitiesCarouselSection />
        <RoomsSection
          rooms={data.rooms}
          settings={data.settings}
          bookingQuery={bookingQuery}
          onClearQuery={() => setBookingQuery(null)}
        />
        <GallerySection photos={data.gallery} />
        <LocationSection settings={data.settings} />
      </main>
      <Footer settings={data.settings} />
    </div>
  );
}
