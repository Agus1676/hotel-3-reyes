"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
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
      className="bg-[#F7F5F0] pt-8 sm:pt-12 pb-16 sm:pb-24 border-b border-[#DCD6CB]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Top Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-6 sm:pb-8 border-b border-[#DCD6CB] text-[11px] uppercase tracking-[0.2em] text-[#66615B]">
          <span>
            {settings.address} · {settings.city}
          </span>
          <span>
            Check-in {settings.checkInTime} — Check-out {settings.checkOutTime}
          </span>
        </div>

        {/* Architectural Split Hero */}
        <div className="pt-8 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h1 className="font-serif text-[2.75rem] sm:text-6xl xl:text-[4.75rem] leading-[0.98] font-normal text-[#161514] tracking-[-0.02em]">
                {settings.heroTitle}
              </h1>
              <p className="mt-6 sm:mt-8 text-base sm:text-lg text-[#66615B] max-w-md leading-relaxed font-light">
                {settings.heroSubtitle}
              </p>
            </div>

            {/* Minimal Hairline Booking Strip */}
            <form
              onSubmit={handleConsult}
              className="mt-10 sm:mt-14 border-t border-b border-[#161514]/25 divide-y sm:divide-y-0 sm:divide-x divide-[#DCD6CB] grid grid-cols-1 sm:grid-cols-12 bg-[#F7F5F0]"
            >
              <div className="sm:col-span-3 py-3 sm:pr-4 flex flex-col">
                <label
                  htmlFor="hero-checkin"
                  className="text-[10px] uppercase tracking-[0.18em] text-[#66615B]"
                >
                  Ingreso
                </label>
                <input
                  id="hero-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-1 min-h-[36px] bg-transparent text-sm text-[#161514] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3 py-3 sm:px-4 flex flex-col">
                <label
                  htmlFor="hero-checkout"
                  className="text-[10px] uppercase tracking-[0.18em] text-[#66615B]"
                >
                  Egreso
                </label>
                <input
                  id="hero-checkout"
                  type="date"
                  value={checkOut}
                  min={checkIn || undefined}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="mt-1 min-h-[36px] bg-transparent text-sm text-[#161514] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 py-3 sm:px-4 flex flex-col">
                <label
                  htmlFor="hero-guests"
                  className="text-[10px] uppercase tracking-[0.18em] text-[#66615B]"
                >
                  Huéspedes
                </label>
                <select
                  id="hero-guests"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="mt-1 min-h-[36px] bg-transparent text-sm text-[#161514] focus:outline-none"
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                </select>
              </div>

              <button
                type="submit"
                className="sm:col-span-4 min-h-[54px] sm:min-h-full px-5 bg-[#161514] hover:bg-[#1B2A41] text-[#F7F5F0] text-[11px] uppercase tracking-[0.18em] font-medium flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Disponibilidad</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </form>
          </div>

          <div className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] w-full overflow-hidden bg-[#ECE8DF]">
                <Image
                  src={settings.heroImage}
                  alt={`${settings.hotelName} - Fachada y recepción`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#66615B]">
                <span>Fig. 00 — {settings.hotelName}</span>
                <span>Reserva directa sin intermediarios</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
