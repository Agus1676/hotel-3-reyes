"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clock, MapPin, MessageCircle, Users, X } from "lucide-react";
import { buildWhatsAppUrl, formatDateAR } from "@/lib/format";
import type { BookingQuery, HotelSettings } from "@/types/hotel";

interface HeroSectionProps {
  settings: HotelSettings;
  onSearch?: (query: BookingQuery) => void;
}

export function HeroSection({ settings, onSearch }: HeroSectionProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const query: BookingQuery = { checkIn, checkOut, guests };
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, {
    booking: query,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
    setSummaryOpen(true);
  };

  const headlineLines = settings.heroTitle
    ? settings.heroTitle.split(/,\s*/).map((part, idx, arr) =>
        idx < arr.length - 1 ? `${part},` : part
      )
    : ["Descanso cerca del mar,", "con calma y calidez."];

  return (
    <section className="relative bg-[#F6F4F0] pb-16 sm:pb-20">
      <div className="relative min-h-[90svh] w-full flex flex-col justify-end overflow-hidden bg-[#222426]">
        {/* Full-Width Panoramic Diptych with soft feathered center blend */}
        <motion.div
          initial={{ opacity: 0.85, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0 grid grid-cols-1 md:grid-cols-2"
        >
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={settings.heroImage || "/images/hall/hall-recepcion.jpg"}
              alt={`${settings.hotelName} - Recepción`}
              fill
              priority
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          <div className="relative hidden md:block h-full w-full overflow-hidden">
            <Image
              src="/images/hall/hall-estar.jpg"
              alt={`${settings.hotelName} - Hall de estar`}
              fill
              priority
              unoptimized
              sizes="50vw"
              className="object-cover object-center"
            />
          </div>

          {/* Soft feathered center blend + subtle blur seam between both photos */}
          <div className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-36 lg:w-52 bg-gradient-to-r from-transparent via-[#1A1B1D]/70 to-transparent backdrop-blur-[2px]" />
          <div className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#B06E3B]/45 to-transparent" />

          {/* Subtle top & bottom edge vignettes only (middle stays bright & crisp) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#1A1B1D]/65 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#1A1B1D]/92 via-[#1A1B1D]/55 to-transparent" />
        </motion.div>

        {/* Hero Copy anchored cleanly at bottom */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pb-24 sm:pb-28 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="inline-flex flex-wrap items-center gap-x-3.5 gap-y-1.5 px-4 py-2 rounded-full bg-[#1A1B1D]/78 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-white mb-5 shadow-md"
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#B06E3B]" strokeWidth={2} />
              NECOCHEA · COSTA ATLÁNTICA
            </span>
            <span className="hidden sm:inline text-white/35">|</span>
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <Clock className="w-3.5 h-3.5 text-[#B06E3B]" strokeWidth={2} />
              Check-in {settings.checkInTime} · Check-out {settings.checkOutTime}
            </span>
          </motion.div>

          <h1 className="font-serif font-normal text-white tracking-[-0.02em] leading-[1.02] text-[clamp(2.5rem,5.4vw,4.75rem)] max-w-4xl drop-shadow-sm">
            {headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.2 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-4 text-sm sm:text-lg text-white/90 max-w-xl leading-relaxed drop-shadow-sm"
          >
            {settings.heroSubtitle}
          </motion.p>
        </div>
      </div>

      {/* Floating Capsule Reservation Bar overlapping bottom edge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto max-w-5xl px-4 sm:px-8 -mt-12 sm:-mt-14"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E3DFD7] rounded-2xl md:rounded-full shadow-[0_20px_50px_-15px_rgba(15,33,40,0.25)] p-4 sm:p-3 md:pl-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 md:gap-2 items-center"
        >
          <div className="md:col-span-3 flex flex-col px-2 md:border-r md:border-[#E3DFD7]">
            <label
              htmlFor="hero-checkin"
              className="text-[10px] uppercase tracking-[0.18em] text-[#5E5C58] font-medium flex items-center gap-1.5"
            >
              <Calendar className="w-3 h-3 text-[#B06E3B]" strokeWidth={1.75} />
              Check-in
            </label>
            <input
              id="hero-checkin"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full min-h-[40px] bg-transparent text-sm text-[#1D1F21] font-medium focus:outline-none"
            />
          </div>

          <div className="md:col-span-3 flex flex-col px-2 md:border-r md:border-[#E3DFD7]">
            <label
              htmlFor="hero-checkout"
              className="text-[10px] uppercase tracking-[0.18em] text-[#5E5C58] font-medium flex items-center gap-1.5"
            >
              <Calendar className="w-3 h-3 text-[#B06E3B]" strokeWidth={1.75} />
              Check-out
            </label>
            <input
              id="hero-checkout"
              type="date"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full min-h-[40px] bg-transparent text-sm text-[#1D1F21] font-medium focus:outline-none"
            />
          </div>

          <div className="md:col-span-3 flex flex-col px-2">
            <label
              htmlFor="hero-guests"
              className="text-[10px] uppercase tracking-[0.18em] text-[#5E5C58] font-medium flex items-center gap-1.5"
            >
              <Users className="w-3 h-3 text-[#B06E3B]" strokeWidth={1.75} />
              Huéspedes
            </label>
            <select
              id="hero-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full min-h-[40px] bg-transparent text-sm text-[#1D1F21] font-medium focus:outline-none cursor-pointer"
            >
              <option value={1}>1 huésped</option>
              <option value={2}>2 huéspedes</option>
              <option value={3}>3 huéspedes</option>
              <option value={4}>4 huéspedes</option>
              <option value={5}>5 huéspedes</option>
            </select>
          </div>

          <div className="sm:col-span-2 md:col-span-3">
            <button
              type="submit"
              className="w-full min-h-[48px] md:min-h-[52px] px-6 bg-[#B06E3B] hover:bg-[#965B2E] text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-xl md:rounded-full transition-colors cursor-pointer"
            >
              Consultar
            </button>
          </div>
        </form>
      </motion.div>

      {/* Clean Reservation Summary Modal */}
      <AnimatePresence>
        {summaryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#222426]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSummaryOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#E3DFD7] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#B06E3B] font-medium">
                    Reserva directa
                  </span>
                  <h3 className="mt-1 font-serif text-3xl text-[#1D1F21]">
                    Tu consulta en {settings.hotelName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSummaryOpen(false)}
                  aria-label="Cerrar resumen"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#5E5C58] hover:text-[#1D1F21] -mt-2 -mr-2 cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.75} />
                </button>
              </div>

              <dl className="mt-6 divide-y divide-[#E3DFD7] border-y border-[#E3DFD7] text-sm">
                <div className="py-3 flex justify-between">
                  <dt className="text-[#5E5C58]">Check-in</dt>
                  <dd className="font-medium text-[#1D1F21]">
                    {checkIn ? formatDateAR(checkIn) : "A confirmar"}
                  </dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-[#5E5C58]">Check-out</dt>
                  <dd className="font-medium text-[#1D1F21]">
                    {checkOut ? formatDateAR(checkOut) : "A confirmar"}
                  </dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-[#5E5C58]">Huéspedes</dt>
                  <dd className="font-medium text-[#1D1F21]">
                    {guests} {guests === 1 ? "persona" : "personas"}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] bg-[#B06E3B] hover:bg-[#965B2E] text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-full flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  Enviar consulta por WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSummaryOpen(false);
                    document
                      .getElementById("habitaciones")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full min-h-[44px] border border-[#E3DFD7] hover:border-[#222426] text-[#1D1F21] text-xs uppercase tracking-[0.16em] font-medium rounded-full transition-colors cursor-pointer"
                >
                  Ver habitaciones disponibles
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
