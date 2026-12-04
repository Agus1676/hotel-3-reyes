"use client";

import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { NECOCHEA_DISTANCES } from "@/data/hotelData";
import type { HotelSettings } from "@/types/hotel";

interface LocationSectionProps {
  settings: HotelSettings;
}

export function LocationSection({ settings }: LocationSectionProps) {
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${settings.hotelName} ${settings.address} ${settings.city}`
  )}`;

  return (
    <section
      id="ubicacion"
      className="py-16 sm:py-24 bg-white border-t border-[#E5DFD3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Address & Real Necochea Distances */}
          <div className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C67A52] font-semibold">
              Ubicación estratégica
            </span>
            <h2 className="mt-2 font-serif font-normal text-[#162024] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
              En el corazón de Villa Díaz Vélez
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5A656A] leading-relaxed">
              {settings.address}, {settings.city}. Un entorno tranquilo rodeado
              de arboledas, a pasos del mar y de los principales paseos de
              Necochea.
            </p>

            <div className="mt-7 bg-[#F6F3EC] border border-[#E5DFD3] rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#162024] font-semibold mb-4">
                <Navigation className="w-4 h-4 text-[#C67A52]" strokeWidth={1.75} />
                Distancias reales desde el hotel
              </div>

              <ul className="divide-y divide-[#E5DFD3]">
                {NECOCHEA_DISTANCES.map((item) => (
                  <li
                    key={item.place}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-[#162024]">{item.place}</span>
                    <span className="shrink-0 text-xs font-medium text-[#5A656A] bg-white px-2.5 py-1 rounded-full border border-[#E5DFD3]">
                      {item.distance} · {item.mode}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[46px] px-6 bg-[#0F2128] hover:bg-[#162024] text-white text-xs uppercase tracking-[0.16em] font-medium rounded-full inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#C67A52]" strokeWidth={1.75} />
                Abrir en Google Maps
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Right: Styled Embedded Map Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-[#E5DFD3] bg-[#F6F3EC] shadow-[0_12px_40px_-15px_rgba(15,33,40,0.12)]">
              <div className="px-5 py-3.5 bg-white border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A656A]">
                <span className="font-medium text-[#162024]">
                  {settings.address} · {settings.city}
                </span>
                <span>
                  Check-in {settings.checkInTime} · Check-out{" "}
                  {settings.checkOutTime}
                </span>
              </div>
              <div className="aspect-[4/3] sm:aspect-[16/11] w-full">
                <iframe
                  src={settings.mapEmbedUrl}
                  title={`Mapa de ubicación de ${settings.hotelName} en Necochea`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
