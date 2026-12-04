"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Check,
  Maximize2,
  MessageCircle,
  Users,
  X,
} from "lucide-react";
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

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const safeActiveIndex =
    activeIndex < filteredRooms.length ? activeIndex : 0;

  const queryString =
    bookingQuery && (bookingQuery.checkIn || bookingQuery.checkOut)
      ? `?checkIn=${encodeURIComponent(bookingQuery.checkIn)}&checkOut=${encodeURIComponent(
          bookingQuery.checkOut
        )}&guests=${bookingQuery.guests}`
      : bookingQuery
      ? `?guests=${bookingQuery.guests}`
      : "";

  const handleMobileScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (width === 0) return;
    const idx = Math.round(el.scrollLeft / (width * 0.85));
    setMobileIndex(Math.min(Math.max(idx, 0), filteredRooms.length - 1));
  };

  return (
    <section
      id="habitaciones"
      className="py-16 sm:py-24 bg-white border-y border-[#E5DFD3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C67A52] font-semibold">
              Descanso a medida
            </span>
            <h2 className="mt-2 font-serif font-normal text-[#162024] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
              Habitaciones y Suites
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5A656A] max-w-md leading-relaxed">
            Elegí la categoría que mejor se adapta a tu viaje. Todas incluyen
            desayuno artesanal y Wi-Fi de fibra óptica.
          </p>
        </div>

        {/* Active Filter Banner */}
        {bookingQuery && (
          <div className="mb-8 bg-[#F6F3EC] border border-[#E5DFD3] rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-[#162024]">
              <span className="font-semibold text-[#C67A52] mr-2">
                Filtro activo:
              </span>
              {bookingQuery.checkIn && bookingQuery.checkOut && (
                <span>
                  {formatDateAR(bookingQuery.checkIn)} al{" "}
                  {formatDateAR(bookingQuery.checkOut)} ·{" "}
                </span>
              )}
              <span>
                {bookingQuery.guests}{" "}
                {bookingQuery.guests === 1 ? "huésped" : "huéspedes"}
              </span>
            </div>
            <button
              type="button"
              onClick={onClearQuery}
              className="min-h-[40px] px-4 bg-white border border-[#E5DFD3] hover:border-[#0F2128] text-xs uppercase tracking-[0.12em] text-[#162024] rounded-full inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              Ver todas
            </button>
          </div>
        )}

        {filteredRooms.length === 0 ? (
          <div className="p-10 bg-[#F6F3EC] border border-[#E5DFD3] rounded-2xl text-center">
            <p className="font-serif text-2xl text-[#162024]">
              No tenemos una única habitación para {bookingQuery?.guests}{" "}
              huéspedes.
            </p>
            <p className="mt-2 text-sm text-[#5A656A]">
              Escribinos por WhatsApp y te armamos habitaciones contiguas.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={buildWhatsAppUrl(settings.whatsappNumber, {
                  booking: bookingQuery ?? undefined,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-6 bg-[#C67A52] hover:bg-[#B06640] text-white text-xs uppercase tracking-[0.14em] rounded-full inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                Consultar por WhatsApp
              </a>
              <button
                type="button"
                onClick={onClearQuery}
                className="min-h-[44px] px-6 border border-[#E5DFD3] bg-white text-[#162024] text-xs uppercase tracking-[0.14em] rounded-full cursor-pointer"
              >
                Mostrar todas
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* DESKTOP: Horizontal Expandable Accordion */}
            <div className="hidden md:flex gap-4 h-[540px]">
              {filteredRooms.map((room, index) => {
                const isExpanded = index === safeActiveIndex;
                const showRate = settings.showRatesPublicly && room.showRate;
                const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, {
                  roomName: room.name,
                  booking: bookingQuery ?? undefined,
                });

                return (
                  <motion.article
                    key={room.id}
                    layout
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative overflow-hidden rounded-2xl border border-[#E5DFD3] cursor-pointer bg-[#0F2128] ${
                      isExpanded ? "flex-[2.4]" : "flex-[1]"
                    }`}
                  >
                    <Image
                      src={room.featuredImage}
                      alt={room.name}
                      fill
                      sizes="(max-width: 1280px) 50vw, 45vw"
                      className={`object-cover transition-transform duration-700 ${
                        isExpanded ? "scale-100" : "scale-105 brightness-75"
                      }`}
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isExpanded
                          ? "bg-gradient-to-t from-[#0F2128]/95 via-[#0F2128]/45 to-transparent"
                          : "bg-gradient-to-t from-[#0F2128]/90 via-[#0F2128]/40 to-[#0F2128]/20"
                      }`}
                    />

                    {/* Content */}
                    <div className="relative z-10 h-full p-7 flex flex-col justify-between text-white">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[10px] uppercase tracking-[0.16em]">
                          {room.category}
                        </span>
                        {isExpanded && showRate && (
                          <span className="text-sm font-medium bg-[#0F2128]/70 backdrop-blur-sm px-3.5 py-1 rounded-full border border-white/15">
                            {formatCurrency(room.ratePerNight, room.currency)}{" "}
                            <span className="text-white/70 text-xs">/ noche</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-serif text-3xl lg:text-4xl font-normal leading-tight">
                          {room.name}
                        </h3>

                        {isExpanded ? (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: 0.1 }}
                            className="mt-3"
                          >
                            <p className="text-sm text-white/85 leading-relaxed max-w-lg">
                              {room.shortDescription}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/85">
                              <span className="inline-flex items-center gap-1.5">
                                <Users className="w-3.5 h-3.5 text-[#C67A52]" />
                                Hasta {room.capacity} pers.
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <Maximize2 className="w-3.5 h-3.5 text-[#C67A52]" />
                                {room.areaSqm} m²
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <BedDouble className="w-3.5 h-3.5 text-[#C67A52]" />
                                {room.beds}
                              </span>
                            </div>

                            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-white/80">
                              {room.amenities.slice(0, 4).map((amenity) => (
                                <li
                                  key={amenity}
                                  className="flex items-center gap-1.5 truncate"
                                >
                                  <Check className="w-3.5 h-3.5 text-[#C67A52] shrink-0" />
                                  <span className="truncate">{amenity}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-6 flex items-center gap-3">
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="min-h-[44px] px-5 bg-[#C67A52] hover:bg-[#B06640] text-white text-xs uppercase tracking-[0.14em] font-medium rounded-full inline-flex items-center gap-2 transition-colors"
                              >
                                <MessageCircle className="w-4 h-4" />
                                Consultar tarifa
                              </a>
                              <Link
                                href={`/habitaciones/${room.slug}${queryString}`}
                                onClick={(e) => e.stopPropagation()}
                                className="min-h-[44px] px-5 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-xs uppercase tracking-[0.14em] rounded-full inline-flex items-center gap-1.5 transition-colors"
                              >
                                Ver detalles
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </motion.div>
                        ) : (
                          <p className="mt-2 text-xs text-white/75">
                            {room.areaSqm} m² · {room.beds}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* MOBILE: Snap Horizontal Carousel */}
            <div className="md:hidden">
              <div
                ref={carouselRef}
                onScroll={handleMobileScroll}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5"
              >
                {filteredRooms.map((room) => {
                  const showRate = settings.showRatesPublicly && room.showRate;
                  const whatsappUrl = buildWhatsAppUrl(
                    settings.whatsappNumber,
                    {
                      roomName: room.name,
                      booking: bookingQuery ?? undefined,
                    }
                  );

                  return (
                    <article
                      key={room.id}
                      className="snap-center shrink-0 w-[86vw] bg-[#F6F3EC] border border-[#E5DFD3] rounded-2xl overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[4/3] w-full bg-[#E5DFD3]">
                        <Image
                          src={room.featuredImage}
                          alt={room.name}
                          fill
                          sizes="86vw"
                          className="object-cover"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0F2128]/80 backdrop-blur-sm text-white text-[10px] uppercase tracking-[0.16em]">
                          {room.category}
                        </span>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-serif text-2xl text-[#162024]">
                              {room.name}
                            </h3>
                            {showRate && (
                              <span className="text-sm font-semibold text-[#162024] shrink-0">
                                {formatCurrency(
                                  room.ratePerNight,
                                  room.currency
                                )}
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-sm text-[#5A656A] leading-relaxed">
                            {room.shortDescription}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#5A656A]">
                            <span className="inline-flex items-center gap-1">
                              <Users className="w-3.5 h-3.5 text-[#C67A52]" />
                              {room.capacity} pers.
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-[#C67A52]" />
                              {room.areaSqm} m²
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <BedDouble className="w-3.5 h-3.5 text-[#C67A52]" />
                              {room.beds}
                            </span>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-col gap-2.5">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full min-h-[44px] bg-[#C67A52] hover:bg-[#B06640] text-white text-xs uppercase tracking-[0.14em] font-medium rounded-full flex items-center justify-center gap-2"
                          >
                            <MessageCircle className="w-4 h-4" />
                            Consultar tarifa
                          </a>
                          <Link
                            href={`/habitaciones/${room.slug}${queryString}`}
                            className="w-full min-h-[44px] bg-white border border-[#E5DFD3] text-[#162024] text-xs uppercase tracking-[0.14em] font-medium rounded-full flex items-center justify-center gap-1.5"
                          >
                            Ver detalles
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Mobile Carousel Progress Dots */}
              <div className="mt-4 flex items-center justify-center gap-2">
                {filteredRooms.map((room, idx) => (
                  <span
                    key={room.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === mobileIndex
                        ? "w-7 bg-[#C67A52]"
                        : "w-2 bg-[#E5DFD3]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
