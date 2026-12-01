"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, Users } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";
import type { BookingQuery, HotelSettings } from "@/types/hotel";

interface HeroSectionProps {
  settings: HotelSettings;
  onSearch?: (query: BookingQuery) => void;
}

export function HeroSection({ settings, onSearch }: HeroSectionProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const handleConsult = (e: React.FormEvent) => {
    e.preventDefault();
    const query: BookingQuery = { checkIn, checkOut, guests };
    if (onSearch) {
      onSearch(query);
      const el = document.getElementById("habitaciones");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    const url = buildWhatsAppUrl(settings.whatsappNumber, { booking: query });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="consulta"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex flex-col justify-end pb-12 sm:pb-16 pt-28"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={settings.heroImage}
          alt={`${settings.hotelName} - Vista principal`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1918]/85 via-[#1A1918]/45 to-[#1A1918]/35" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-[#EFECE6]/85 mb-4">
            {settings.city}, {settings.country}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.06] font-normal text-[#F9F8F6] tracking-tight">
            {settings.heroTitle}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#EFECE6]/90 max-w-xl leading-relaxed font-light">
            {settings.heroSubtitle}
          </p>
        </div>

        {/* Horizontal Quick Inquiry Bar */}
        <form
          onSubmit={handleConsult}
          className="bg-[#F9F8F6] border border-[#E2DDD5] rounded-sm p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="hero-checkin"
              className="text-[11px] uppercase tracking-[0.16em] text-[#5C5852] flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#8C6D46]" strokeWidth={1.5} />
              Fecha de ingreso
            </label>
            <input
              id="hero-checkin"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm text-[#1A1918] focus:outline-none focus:border-[#1B2A41]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="hero-checkout"
              className="text-[11px] uppercase tracking-[0.16em] text-[#5C5852] flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#8C6D46]" strokeWidth={1.5} />
              Fecha de egreso
            </label>
            <input
              id="hero-checkout"
              type="date"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm text-[#1A1918] focus:outline-none focus:border-[#1B2A41]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="hero-guests"
              className="text-[11px] uppercase tracking-[0.16em] text-[#5C5852] flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5 text-[#8C6D46]" strokeWidth={1.5} />
              Huéspedes
            </label>
            <select
              id="hero-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm text-[#1A1918] focus:outline-none focus:border-[#1B2A41]"
            >
              <option value={1}>1 huésped</option>
              <option value={2}>2 huéspedes</option>
              <option value={3}>3 huéspedes</option>
              <option value={4}>4 huéspedes</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] px-5 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.16em] font-medium rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Consultar disponibilidad
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </form>
      </div>
    </section>
  );
}
