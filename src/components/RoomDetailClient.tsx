"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  Check,
  Maximize2,
  MessageCircle,
  Users,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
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
      <div className="min-h-screen flex flex-col">
        <Navbar settings={data.settings} />
        <main className="flex-1 pt-32 pb-20 px-5 sm:px-8 max-w-4xl mx-auto w-full text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            Habitación no encontrada
          </p>
          <h1 className="mt-3 font-serif text-4xl text-[#1A1918]">
            No pudimos encontrar esta categoría
          </h1>
          <Link
            href="/#habitaciones"
            className="mt-8 inline-flex items-center gap-2 min-h-[44px] px-6 bg-[#1B2A41] text-[#F9F8F6] text-xs uppercase tracking-[0.16em] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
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
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-28 sm:pt-32 pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/#habitaciones"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5C5852] hover:text-[#1A1918] min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Todas las habitaciones
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm bg-[#EFECE6]">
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
                      className={`relative aspect-[4/3] overflow-hidden rounded-sm border transition-all cursor-pointer ${
                        idx === activeImageIndex
                          ? "border-[#1B2A41] ring-1 ring-[#1B2A41]"
                          : "border-[#E2DDD5] opacity-75 hover:opacity-100"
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

            {/* Info Column */}
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#8C6D46]">
                {room.category}
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-[#1A1918]">
                {room.name}
              </h1>

              {showRate && (
                <div className="mt-5 pb-5 border-b border-[#E2DDD5] flex items-baseline gap-2">
                  <span className="text-2xl font-medium text-[#1A1918]">
                    {formatCurrency(room.ratePerNight, room.currency)}
                  </span>
                  <span className="text-sm text-[#5C5852]">
                    / noche · desayuno incluido
                  </span>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#5C5852]">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#8C6D46]" strokeWidth={1.5} />
                  Hasta {room.capacity}{" "}
                  {room.capacity === 1 ? "huésped" : "huéspedes"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2
                    className="w-4 h-4 text-[#8C6D46]"
                    strokeWidth={1.5}
                  />
                  {room.areaSqm} m²
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble
                    className="w-4 h-4 text-[#8C6D46]"
                    strokeWidth={1.5}
                  />
                  {room.beds}
                </span>
              </div>

              <p className="mt-6 text-base text-[#1A1918]/90 leading-relaxed">
                {room.description}
              </p>

              {initialCheckIn && initialCheckOut && (
                <div className="mt-6 p-4 bg-[#EFECE6] border border-[#E2DDD5] rounded-sm text-sm text-[#1A1918]">
                  Fechas seleccionadas:{" "}
                  <span className="font-medium">
                    {formatDateAR(initialCheckIn)} al{" "}
                    {formatDateAR(initialCheckOut)}
                  </span>{" "}
                  ({initialGuests}{" "}
                  {initialGuests === 1 ? "huésped" : "huéspedes"})
                </div>
              )}

              <div className="mt-8">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-6 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.16em] font-medium rounded-sm inline-flex items-center justify-center gap-2.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  Consultar disponibilidad por WhatsApp
                </a>
                <p className="mt-2.5 text-xs text-[#5C5852] text-center">
                  Respuesta directa con recepción · Sin comisiones de
                  intermediarios
                </p>
              </div>

              {/* Amenities */}
              <div className="mt-10 pt-8 border-t border-[#E2DDD5]">
                <h2 className="text-xs uppercase tracking-[0.18em] text-[#5C5852] mb-4">
                  Comodidades incluidas
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {room.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-2 text-sm text-[#1A1918]"
                    >
                      <Check
                        className="w-4 h-4 text-[#8C6D46] shrink-0 mt-0.5"
                        strokeWidth={1.5}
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
            <div className="mt-20 pt-14 border-t border-[#E2DDD5]">
              <h2 className="font-serif text-3xl text-[#1A1918] mb-8">
                Otras categorías disponibles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {otherRooms.map((other) => (
                  <Link
                    key={other.id}
                    href={`/habitaciones/${other.slug}`}
                    className="group flex flex-col sm:flex-row gap-5 bg-[#EFECE6] border border-[#E2DDD5] p-4 rounded-sm hover:border-[#8C6D46] transition-colors"
                  >
                    <div className="relative w-full sm:w-44 aspect-[4/3] shrink-0 overflow-hidden rounded-sm bg-[#E2DDD5]">
                      <Image
                        src={other.featuredImage}
                        alt={other.name}
                        fill
                        sizes="200px"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#8C6D46]">
                        {other.category}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl text-[#1A1918]">
                        {other.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#5C5852]">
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
