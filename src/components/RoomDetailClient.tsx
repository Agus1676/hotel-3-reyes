"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BedDouble, Check, Maximize2, MessageCircle, Users } from "lucide-react";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { useHotelData } from "@/hooks/useHotelData";
import { buildWhatsAppUrl, formatCurrency, formatDateAR } from "@/lib/format";

interface RoomDetailClientProps {
  slug: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

export function RoomDetailClient({
  slug,
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 2,
}: RoomDetailClientProps) {
  const { data } = useHotelData();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const room = data.rooms.find((r) => r.slug === slug);

  if (!room) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F6F3EC]">
        <Navbar settings={data.settings} />
        <main className="flex-1 pt-28 pb-20 px-5 sm:px-8 max-w-4xl mx-auto w-full text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C67A52] font-semibold">
            Habitación no encontrada
          </p>
          <h1 className="mt-3 font-serif text-4xl text-[#162024]">
            No pudimos encontrar esta categoría
          </h1>
          <Link
            href="/#habitaciones"
            className="mt-8 inline-flex items-center gap-2 min-h-[44px] px-6 bg-[#0F2128] text-white text-xs uppercase tracking-[0.16em] rounded-full"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            Volver a habitaciones
          </Link>
        </main>
        <Footer settings={data.settings} />
      </div>
    );
  }

  const images =
    room.galleryImages.length > 0 ? room.galleryImages : [room.featuredImage];
  const currentImage = images[activeImageIndex] ?? room.featuredImage;
  const showRate = data.settings.showRatesPublicly && room.showRate;

  const whatsappUrl = buildWhatsAppUrl(data.settings.whatsappNumber, {
    roomName: room.name,
    booking:
      initialCheckIn && initialCheckOut
        ? {
            checkIn: initialCheckIn,
            checkOut: initialCheckOut,
            guests: initialGuests,
          }
        : undefined,
  });

  const otherRooms = data.rooms
    .filter((r) => r.slug !== room.slug && r.available)
    .slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC]">
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-24 sm:pt-28 pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/#habitaciones"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5A656A] hover:text-[#162024] min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            Todas las habitaciones
          </Link>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-white border border-[#E5DFD3]">
                <Image
                  src={currentImage}
                  alt={room.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              {images.length > 1 && (
                <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition-all cursor-pointer ${
                        idx === activeImageIndex
                          ? "border-[#C67A52] ring-2 ring-[#C67A52]/30"
                          : "border-[#E5DFD3] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={imgUrl}
                        alt={`${room.name} - vista ${idx + 1}`}
                        fill
                        sizes="200px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Card Column */}
            <div className="lg:col-span-5 bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-[0_12px_36px_-15px_rgba(15,33,40,0.08)]">
              <span className="inline-block px-3 py-1 rounded-full bg-[#F6F3EC] text-[11px] uppercase tracking-[0.18em] text-[#C67A52] font-semibold">
                {room.category}
              </span>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#162024] leading-[1.05]">
                {room.name}
              </h1>

              {showRate && (
                <div className="mt-5 pb-5 border-b border-[#E5DFD3] flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-[#162024]">
                    {formatCurrency(room.ratePerNight, room.currency)}
                  </span>
                  <span className="text-xs uppercase tracking-[0.12em] text-[#5A656A]">
                    / noche · desayuno incluido
                  </span>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#5A656A]">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#C67A52]" />
                  Hasta {room.capacity} pers.
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4 text-[#C67A52]" />
                  {room.areaSqm} m²
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="w-4 h-4 text-[#C67A52]" />
                  {room.beds}
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#162024]/85 leading-relaxed">
                {room.description}
              </p>

              {initialCheckIn && initialCheckOut && (
                <div className="mt-5 p-4 bg-[#F6F3EC] border border-[#E5DFD3] rounded-xl text-sm text-[#162024]">
                  Fechas:{" "}
                  <span className="font-semibold">
                    {formatDateAR(initialCheckIn)} al{" "}
                    {formatDateAR(initialCheckOut)}
                  </span>{" "}
                  ({initialGuests}{" "}
                  {initialGuests === 1 ? "huésped" : "huéspedes"})
                </div>
              )}

              <div className="mt-7">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-6 bg-[#C67A52] hover:bg-[#B06640] text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-full inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Consultar disponibilidad
                </a>
                <p className="mt-2.5 text-[11px] text-[#5A656A] text-center">
                  Reserva directa con recepción en Necochea
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5DFD3]">
                <h2 className="text-[11px] uppercase tracking-[0.18em] text-[#5A656A] font-semibold mb-4">
                  Comodidades incluidas
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-2 text-sm text-[#162024]"
                    >
                      <Check
                        className="w-4 h-4 text-[#C67A52] shrink-0 mt-0.5"
                        strokeWidth={2}
                      />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Other Rooms */}
          {otherRooms.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[#E5DFD3]">
              <h2 className="font-serif text-3xl text-[#162024] mb-7">
                Otras categorías
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {otherRooms.map((other) => (
                  <Link
                    key={other.id}
                    href={`/habitaciones/${other.slug}`}
                    className="group flex flex-col sm:flex-row gap-5 bg-white border border-[#E5DFD3] rounded-2xl p-4 hover:border-[#C67A52] transition-colors"
                  >
                    <div className="relative w-full sm:w-44 aspect-[4/3] shrink-0 overflow-hidden rounded-xl bg-[#F6F3EC]">
                      <Image
                        src={other.featuredImage}
                        alt={other.name}
                        fill
                        sizes="200px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#C67A52] font-semibold">
                        {other.category}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl text-[#162024]">
                        {other.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#5A656A]">
                        {other.areaSqm} m² · Hasta {other.capacity} huéspedes
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer settings={data.settings} />
    </div>
  );
}
