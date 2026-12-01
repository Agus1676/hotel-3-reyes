"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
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
      <div className="min-h-screen flex flex-col bg-[#F7F5F0]">
        <Navbar settings={data.settings} />
        <main className="flex-1 py-24 px-5 sm:px-10 max-w-4xl mx-auto w-full text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D46]">
            Habitación no encontrada
          </p>
          <h1 className="mt-3 font-serif text-4xl text-[#161514]">
            No pudimos encontrar esta categoría
          </h1>
          <Link
            href="/#habitaciones"
            className="mt-8 inline-flex items-center gap-2 min-h-[44px] px-6 bg-[#161514] text-[#F7F5F0] text-[11px] uppercase tracking-[0.18em]"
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
    <div className="min-h-screen flex flex-col bg-[#F7F5F0]">
      <Navbar settings={data.settings} />

      <main className="flex-1 pt-8 sm:pt-12 pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <Link
            href="/#habitaciones"
            className="editorial-link text-[11px] uppercase tracking-[0.18em] text-[#66615B] hover:text-[#161514] min-h-[44px] gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Todas las habitaciones</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#ECE8DF]">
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
                      className={`relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                        idx === activeImageIndex
                          ? "border-[#161514]"
                          : "border-[#DCD6CB] opacity-65 hover:opacity-100"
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
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6D46]">
                {room.category}
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-[#161514] leading-[1.05]">
                {room.name}
              </h1>

              {showRate && (
                <div className="mt-5 pb-5 border-b border-[#DCD6CB] flex items-baseline gap-2">
                  <span className="text-2xl font-medium text-[#161514]">
                    {formatCurrency(room.ratePerNight, room.currency)}
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#66615B]">
                    / noche · desayuno incluido
                  </span>
                </div>
              )}

              <dl className="mt-5 divide-y divide-[#DCD6CB] border-b border-[#DCD6CB] text-xs">
                <div className="py-3 flex justify-between">
                  <dt className="uppercase tracking-[0.14em] text-[#66615B]">
                    Capacidad
                  </dt>
                  <dd className="text-[#161514]">
                    Hasta {room.capacity}{" "}
                    {room.capacity === 1 ? "huésped" : "huéspedes"}
                  </dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="uppercase tracking-[0.14em] text-[#66615B]">
                    Superficie
                  </dt>
                  <dd className="text-[#161514]">{room.areaSqm} m²</dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="uppercase tracking-[0.14em] text-[#66615B]">
                    Camas
                  </dt>
                  <dd className="text-[#161514]">{room.beds}</dd>
                </div>
              </dl>

              <p className="mt-6 text-base text-[#161514]/85 leading-relaxed">
                {room.description}
              </p>

              {initialCheckIn && initialCheckOut && (
                <div className="mt-6 p-4 bg-[#ECE8DF] border border-[#CFC8BB] text-sm text-[#161514]">
                  Fechas seleccionadas:{" "}
                  <span className="font-medium">
                    {formatDateAR(initialCheckIn)} —{" "}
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
                  className="w-full min-h-[48px] px-6 bg-[#161514] hover:bg-[#1B2A41] text-[#F7F5F0] text-[11px] uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-2.5 transition-colors"
                >
                  <span>Consultar disponibilidad por WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </a>
                <p className="mt-2.5 text-[11px] uppercase tracking-[0.14em] text-[#66615B] text-center">
                  Atención directa con recepción
                </p>
              </div>

              {/* Amenities */}
              <div className="mt-10 pt-8 border-t border-[#DCD6CB]">
                <h2 className="text-[11px] uppercase tracking-[0.18em] text-[#66615B] mb-4">
                  Comodidades incluidas
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {room.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-2 text-sm text-[#161514]"
                    >
                      <span className="text-[#8C6D46]">—</span>
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Other Rooms */}
          {otherRooms.length > 0 && (
            <div className="mt-20 pt-14 border-t border-[#DCD6CB]">
              <h2 className="font-serif text-3xl text-[#161514] mb-8">
                Otras categorías
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {otherRooms.map((other) => (
                  <Link
                    key={other.id}
                    href={`/habitaciones/${other.slug}`}
                    className="group flex flex-col sm:flex-row gap-5 bg-[#ECE8DF] border border-[#CFC8BB] p-4 hover:border-[#161514] transition-colors"
                  >
                    <div className="relative w-full sm:w-44 aspect-[4/3] shrink-0 overflow-hidden bg-[#DCD6CB]">
                      <Image
                        src={other.featuredImage}
                        alt={other.name}
                        fill
                        sizes="200px"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#8C6D46]">
                        {other.category}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl text-[#161514]">
                        {other.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#66615B]">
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
