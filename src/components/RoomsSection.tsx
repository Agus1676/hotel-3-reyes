"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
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
    <section
      id="habitaciones"
      className="py-20 sm:py-28 bg-[#F7F5F0] border-b border-[#DCD6CB]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-[#DCD6CB] items-end">
          <div className="lg:col-span-7">
            <span className="block text-[11px] uppercase tracking-[0.22em] text-[#8C6D46] mb-3">
              01 / Alojamiento
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#161514] tracking-[-0.01em]">
              Habitaciones y Suites
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#66615B] leading-relaxed">
              Cada unidad cuenta con climatización individual, fibra óptica y
              desayuno de estación incluido en la estadía.
            </p>
          </div>
        </div>

        {/* Active Search Filter */}
        {bookingQuery && (
          <div className="mt-8 bg-[#ECE8DF] border border-[#CFC8BB] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-[#161514]">
              <span className="uppercase tracking-[0.14em] text-[11px] text-[#8C6D46] mr-3">
                Consulta
              </span>
              {bookingQuery.checkIn && bookingQuery.checkOut ? (
                <span>
                  {formatDateAR(bookingQuery.checkIn)} —{" "}
                  {formatDateAR(bookingQuery.checkOut)} ·{" "}
                </span>
              ) : null}
              <span>
                {bookingQuery.guests}{" "}
                {bookingQuery.guests === 1 ? "huésped" : "huéspedes"}
              </span>{" "}
              <span className="text-[#66615B]">
                ({filteredRooms.length}{" "}
                {filteredRooms.length === 1 ? "opción" : "opciones"})
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(settings.whatsappNumber, {
                  booking: bookingQuery,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 bg-[#161514] text-[#F7F5F0] text-[11px] uppercase tracking-[0.16em] inline-flex items-center justify-center"
              >
                Consultar por WhatsApp
              </a>
              <button
                type="button"
                onClick={onClearQuery}
                className="min-h-[44px] px-4 border border-[#CFC8BB] bg-[#F7F5F0] text-[#66615B] hover:text-[#161514] text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                Limpiar
              </button>
            </div>
          </div>
        )}

        {/* Asymmetric Editorial Room List */}
        {filteredRooms.length === 0 ? (
          <div className="mt-12 p-10 bg-[#ECE8DF] border border-[#CFC8BB] text-center">
            <p className="font-serif text-2xl text-[#161514]">
              No hay una sola unidad para {bookingQuery?.guests} huéspedes.
            </p>
            <p className="mt-2 text-sm text-[#66615B]">
              Escribinos por WhatsApp para coordinar habitaciones contiguas.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a
                href={buildWhatsAppUrl(settings.whatsappNumber, {
                  booking: bookingQuery ?? undefined,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-6 bg-[#161514] text-[#F7F5F0] text-[11px] uppercase tracking-[0.16em] inline-flex items-center"
              >
                Consultar por WhatsApp
              </a>
              <button
                type="button"
                onClick={onClearQuery}
                className="min-h-[44px] px-6 border border-[#161514]/30 text-[#161514] text-[11px] uppercase tracking-[0.16em] cursor-pointer"
              >
                Ver todas
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16">
            {filteredRooms.map((room, index) => {
              const showRate = settings.showRatesPublicly && room.showRate;
              const isWide = index % 3 === 0;
              const colSpanClass = isWide ? "md:col-span-7" : "md:col-span-5";
              const aspectClass = isWide
                ? "aspect-[16/10]"
                : "aspect-[4/4.3]";

              return (
                <article
                  key={room.id}
                  className={`${colSpanClass} group flex flex-col`}
                >
                  <Link
                    href={`/habitaciones/${room.slug}${queryString}`}
                    className={`relative block w-full overflow-hidden bg-[#ECE8DF] ${aspectClass}`}
                  >
                    <Image
                      src={room.featuredImage}
                      alt={room.name}
                      fill
                      sizes={
                        isWide
                          ? "(max-width: 768px) 100vw, 58vw"
                          : "(max-width: 768px) 100vw, 42vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </Link>

                  <div className="pt-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#66615B] pb-3 border-b border-[#DCD6CB]">
                      <span>
                        0{index + 1} · {room.category}
                      </span>
                      <span>
                        {room.areaSqm} m² · Máx. {room.capacity} pers.
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#161514]">
                        <Link
                          href={`/habitaciones/${room.slug}${queryString}`}
                          className="hover:text-[#8C6D46] transition-colors"
                        >
                          {room.name}
                        </Link>
                      </h3>
                      {showRate && (
                        <div className="text-right shrink-0">
                          <span className="text-base font-medium text-[#161514]">
                            {formatCurrency(room.ratePerNight, room.currency)}
                          </span>
                          <span className="block text-[11px] text-[#66615B]">
                            por noche
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="mt-3 text-sm text-[#66615B] leading-relaxed max-w-lg">
                      {room.shortDescription}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-[#66615B]">
                        {room.beds}
                      </span>
                      <Link
                        href={`/habitaciones/${room.slug}${queryString}`}
                        className="editorial-link text-[11px] uppercase tracking-[0.18em] font-medium text-[#161514] min-h-[44px] gap-2"
                      >
                        <span>Ver habitación</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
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
