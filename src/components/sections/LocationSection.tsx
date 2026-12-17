"use client";

import { ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { NECOCHEA_DISTANCES } from "@/data/hotelData";
import type { HotelSettings } from "@/types/hotel";

interface LocationSectionProps {
  settings: HotelSettings;
}

export function LocationSection({ settings }: LocationSectionProps) {
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${settings.hotelName}, ${settings.address}, ${settings.city}`
  )}`;

  const cleanMapUrl =
    settings.mapEmbedUrl && !settings.mapEmbedUrl.includes("openstreetmap.org")
      ? settings.mapEmbedUrl
      : `https://maps.google.com/maps?q=${encodeURIComponent(
          `${settings.address}, ${settings.city}, ${settings.country}`
        )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="ubicacion"
      className="py-16 sm:py-24 bg-white border-t border-[#E5DFD3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Aligned Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C67A52] font-semibold">
              Ubicación estratégica
            </span>
            <h2 className="mt-2 font-serif font-normal text-[#162024] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
              En el corazón de Villa Díaz Vélez
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5A656A] max-w-md leading-relaxed">
            {settings.address}, {settings.city}. A pasos de la peatonal y a
            250 mts del mar, rodeado de arboledas y paseos costeros.
          </p>
        </div>

        {/* Equal-Height 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Distances & Direct Actions */}
          <div className="lg:col-span-5 bg-[#F6F3EC] border border-[#E5DFD3] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#162024] font-semibold mb-4">
                <Navigation
                  className="w-4 h-4 text-[#C67A52]"
                  strokeWidth={1.75}
                />
                Distancias reales desde el hotel
              </div>

              <ul className="divide-y divide-[#E5DFD3]">
                {NECOCHEA_DISTANCES.map((item) => (
                  <li
                    key={item.place}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-[#162024] leading-snug">
                      {item.place}
                    </span>
                    <span className="shrink-0 text-[11px] font-medium text-[#5A656A] bg-white px-2.5 py-1 rounded-full border border-[#E5DFD3] whitespace-nowrap">
                      {item.distance} · {item.mode}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5DFD3] flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[44px] px-5 bg-[#0F2128] hover:bg-[#162024] text-white text-xs uppercase tracking-[0.14em] font-medium rounded-full inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#C67A52]" strokeWidth={1.75} />
                Abrir en Maps
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="min-h-[44px] px-5 bg-white border border-[#E5DFD3] hover:border-[#0F2128] text-[#162024] text-xs uppercase tracking-[0.14em] font-medium rounded-full inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C67A52]" strokeWidth={1.75} />
                {settings.phone}
              </a>
            </div>
          </div>

          {/* Right: Full-Height Embedded Google Map */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden border border-[#E5DFD3] bg-[#F6F3EC] shadow-[0_12px_40px_-15px_rgba(15,33,40,0.08)] min-h-[340px]">
            <div className="px-5 py-3.5 bg-white border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A656A]">
              <span className="font-medium text-[#162024] inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C67A52]" strokeWidth={1.75} />
                {settings.address} · {settings.city}
              </span>
              <span>
                Check-in {settings.checkInTime} · Check-out{" "}
                {settings.checkOutTime}
              </span>
            </div>
            <div className="relative flex-1 w-full min-h-[300px]">
              <iframe
                src={cleanMapUrl}
                title={`Mapa de ubicación de ${settings.hotelName} en Necochea`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
