"use client";

import { useState } from "react";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { RoomsSection } from "@/components/RoomsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { useHotelData } from "@/hooks/useHotelData";
import type { BookingQuery } from "@/types/hotel";

export function HomeClient() {
  const { data } = useHotelData();
  const [bookingQuery, setBookingQuery] = useState<BookingQuery | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar settings={data.settings} transparentOnTop />
      <main className="flex-1">
        <HeroSection
          settings={data.settings}
          onSearch={(query) => setBookingQuery(query)}
        />
        <RoomsSection
          rooms={data.rooms}
          settings={data.settings}
          bookingQuery={bookingQuery}
          onClearQuery={() => setBookingQuery(null)}
        />
        <ServicesSection services={data.services} />
        <GallerySection photos={data.gallery} />
        <LocationSection settings={data.settings} />
      </main>
      <Footer settings={data.settings} />
    </div>
  );
}
