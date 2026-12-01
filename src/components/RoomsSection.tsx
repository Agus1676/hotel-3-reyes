"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Maximize2, Users, X } from "lucide-react";
import { buildWhatsAppUrl, formatCurrency, formatDateAR } from "@/lib/format";
import type { BookingQuery, HotelSettings, Room } from "@/types/hotel";

interface RoomsSectionProps {
  rooms: Room[];
  settings: HotelSettings;
  bookingQuery: BookingQuery | null;
  onClearQuery: () => void;
}

export function RoomsSection({
  rooms,
  settings,
  bookingQuery,
  onClearQuery,
}: RoomsSectionProps) {
  const activeRooms = rooms.filter((r) => r.available);
  const filteredRooms = bookingQuery
    ? activeRooms.filter((r) => r.capacity >= bookingQuery.guests)
    : activeRooms;

  const queryString =
    bookingQuery && (bookingQuery.checkIn || bookingQuery.checkOut)
      ? `?checkIn=${encodeURIComponent(bookingQuery.checkIn)}&checkOut=${encodeURIComponent(
          bookingQuery.checkOut
        )}&guests=${bookingQuery.guests}`
      : bookingQuery
      ? `?guests=${bookingQuery.guests}`
      : "";

  return (
    <section id="habitaciones" className="py-20 sm:py-28 bg-[#F9F8F6]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2DDD5]">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8C6D46] mb-3">
              Alojamiento
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1918] tracking-tight">
              Habitaciones y Suites
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5C5852] max-w-md leading-relaxed">
            Cuatro categorías diseñadas con materiales nobles, luz natural y
            aislación acústica para garantizar un descanso real.
          </p>
        </div>

        {/* Filter Status Banner */}
        {bookingQuery && (
          <div className="mt-8 bg-[#EFECE6] border border-[#E2DDD5] rounded-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-[#1A1918]">
              <span className="font-medium">Consulta activa:</span>{" "}
              {bookingQuery.checkIn && bookingQuery.checkOut ? (
                <span>
                  {formatDateAR(bookingQuery.checkIn)} al{" "}
                  {formatDateAR(bookingQuery.checkOut)} ·{" "}
                </span>
              ) : null}
              <span>
                {bookingQuery.guests}{" "}
                {bookingQuery.guests === 1 ? "huésped" : "huéspedes"}
              </span>{" "}
              <span className="text-[#5C5852]">
                ({filteredRooms.length}{" "}
                {filteredRooms.length === 1
                  ? "opción disponible"
                  : "opciones disponibles"}
                )
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(settings.whatsappNumber, {
                  booking: bookingQuery,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 bg-[#1B2A41] text-[#F9F8F6] text-xs uppercase tracking-[0.14em] rounded-sm inline-flex items-center justify-center"
              >
                Consultar por WhatsApp
              </a>
              <button
                type="button"
                onClick={onClearQuery}
                className="min-h-[44px] px-3 border border-[#E2DDD5] bg-white text-[#5C5852] hover:text-[#1A1918] text-xs uppercase tracking-[0.12em] rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                Ver todas
              </button>
            </div>
          </div>
        )}

        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <div className="mt-12 p-10 bg-[#EFECE6] border border-[#E2DDD5] rounded-sm text-center">
            <p className="font-serif text-2xl text-[#1A1918]">
              No encontramos habitaciones con capacidad para {bookingQuery?.guests}{" "}
              huéspedes en una sola unidad.
            </p>
            <p className="mt-2 text-sm text-[#5C5852]">
              Escribinos por WhatsApp para coordinar habitaciones comunicadas o
              una propuesta a medida.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a
                href={buildWhatsAppUrl(settings.whatsappNumber, {
                  booking: bookingQuery ?? undefined,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-6 bg-[#1B2A41] text-[#F9F8F6] text-xs uppercase tracking-[0.15em] rounded-sm inline-flex items-center"
              >
                Consultar por WhatsApp
              </a>
              <button
                type="button"
                onClick={onClearQuery}
                className="min-h-[44px] px-6 border border-[#1A1918]/30 text-[#1A1918] text-xs uppercase tracking-[0.15em] rounded-sm cursor-pointer"
              >
                Mostrar todas las habitaciones
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {filteredRooms.map((room, index) => {
              const showRate = settings.showRatesPublicly && room.showRate;
              return (
                <article
                  key={room.id}
                  className={`group flex flex-col ${
                    index % 2 === 1 ? "md:mt-10" : ""
                  }`}
                >
                  <Link
                    href={`/habitaciones/${room.slug}${queryString}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#EFECE6]"
                  >
                    <Image
                      src={room.featuredImage}
                      alt={room.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-4 left-4 bg-[#F9F8F6]/92 text-[#1A1918] px-3 py-1 text-[11px] uppercase tracking-[0.18em] rounded-sm">
                      {room.category}
                    </span>
                  </Link>

                  <div className="pt-5 flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1918]">
                        <Link
                          href={`/habitaciones/${room.slug}${queryString}`}
                          className="hover:text-[#8C6D46] transition-colors"
                        >
                          {room.name}
                        </Link>
                      </h3>
                      {showRate && (
                        <div className="text-right shrink-0">
                          <span className="text-base sm:text-lg font-medium text-[#1A1918]">
                            {formatCurrency(room.ratePerNight, room.currency)}
                          </span>
                          <span className="block text-[11px] text-[#5C5852]">
                            por noche
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="mt-3 text-sm sm:text-base text-[#5C5852] leading-relaxed">
                      {room.shortDescription}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E2DDD5] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5C5852]">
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

                    <div className="mt-6">
                      <Link
                        href={`/habitaciones/${room.slug}${queryString}`}
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[#1B2A41] text-[#1B2A41] hover:bg-[#1B2A41] hover:text-[#F9F8F6] text-xs uppercase tracking-[0.16em] font-medium rounded-sm transition-colors"
                      >
                        Ver detalles
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
