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
    <section className="relative bg-[#F6F3EC] pb-16 sm:pb-20">
      <div className="relative min-h-[92svh] w-full flex flex-col justify-end overflow-hidden bg-[#0F2128]">
        {/* Animated Background Image (clip-path + subtle scale) */}
        <motion.div
          initial={{ clipPath: "inset(4% 0% 0% 0%)", scale: 1.06 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={settings.heroImage}
            alt={`${settings.hotelName} - ${settings.city}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2128]/90 via-[#0F2128]/45 to-[#0F2128]/25" />
        </motion.div>

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pb-24 sm:pb-28 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white/85 mb-5"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C67A52]" strokeWidth={1.75} />
              NECOCHEA · COSTA ATLÁNTICA
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="inline-flex items-center gap-1.5 text-white/75">
              <Clock className="w-3.5 h-3.5 text-[#C67A52]" strokeWidth={1.75} />
              Check-in {settings.checkInTime} · Check-out {settings.checkOutTime}
            </span>
          </motion.div>

          <h1 className="font-serif font-normal text-white tracking-[-0.02em] leading-[1.02] text-[clamp(2.5rem,5.5vw,4.75rem)] max-w-4xl">
            {headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.25 + i * 0.14,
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-5 text-sm sm:text-lg text-white/85 max-w-xl leading-relaxed"
          >
            {settings.heroSubtitle}
          </motion.p>
        </div>
      </div>

      {/* Floating Capsule Reservation Bar overlapping bottom edge of Hero */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto max-w-5xl px-4 sm:px-8 -mt-12 sm:-mt-14"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E5DFD3] rounded-2xl md:rounded-full shadow-[0_20px_50px_-15px_rgba(15,33,40,0.22)] p-4 sm:p-3 md:pl-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 md:gap-2 items-center"
        >
          <div className="md:col-span-3 flex flex-col px-2 md:border-r md:border-[#E5DFD3]">
            <label
              htmlFor="hero-checkin"
              className="text-[10px] uppercase tracking-[0.18em] text-[#5A656A] font-medium flex items-center gap-1.5"
            >
              <Calendar className="w-3 h-3 text-[#C67A52]" strokeWidth={1.75} />
              Check-in
            </label>
            <input
              id="hero-checkin"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full min-h-[40px] bg-transparent text-sm text-[#162024] font-medium focus:outline-none"
            />
          </div>

          <div className="md:col-span-3 flex flex-col px-2 md:border-r md:border-[#E5DFD3]">
            <label
              htmlFor="hero-checkout"
              className="text-[10px] uppercase tracking-[0.18em] text-[#5A656A] font-medium flex items-center gap-1.5"
            >
              <Calendar className="w-3 h-3 text-[#C67A52]" strokeWidth={1.75} />
              Check-out
            </label>
            <input
              id="hero-checkout"
              type="date"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full min-h-[40px] bg-transparent text-sm text-[#162024] font-medium focus:outline-none"
            />
          </div>

          <div className="md:col-span-3 flex flex-col px-2">
            <label
              htmlFor="hero-guests"
              className="text-[10px] uppercase tracking-[0.18em] text-[#5A656A] font-medium flex items-center gap-1.5"
            >
              <Users className="w-3 h-3 text-[#C67A52]" strokeWidth={1.75} />
              Huéspedes
            </label>
            <select
              id="hero-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full min-h-[40px] bg-transparent text-sm text-[#162024] font-medium focus:outline-none cursor-pointer"
            >
              <option value={1}>1 huésped</option>
              <option value={2}>2 huéspedes</option>
              <option value={3}>3 huéspedes</option>
              <option value={4}>4 huéspedes</option>
            </select>
          </div>

          <div className="sm:col-span-2 md:col-span-3">
            <button
              type="submit"
              className="w-full min-h-[48px] md:min-h-[52px] px-6 bg-[#C67A52] hover:bg-[#B06640] text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-xl md:rounded-full transition-colors cursor-pointer"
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
            className="fixed inset-0 z-50 bg-[#0F2128]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSummaryOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#E5DFD3] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C67A52] font-medium">
                    Reserva directa
                  </span>
                  <h3 className="mt-1 font-serif text-3xl text-[#162024]">
                    Tu consulta en {settings.hotelName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSummaryOpen(false)}
                  aria-label="Cerrar resumen"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#5A656A] hover:text-[#162024] -mt-2 -mr-2 cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.75} />
                </button>
              </div>

              <dl className="mt-6 divide-y divide-[#E5DFD3] border-y border-[#E5DFD3] text-sm">
                <div className="py-3 flex justify-between">
                  <dt className="text-[#5A656A]">Check-in</dt>
                  <dd className="font-medium text-[#162024]">
                    {checkIn ? formatDateAR(checkIn) : "A confirmar"}
                  </dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-[#5A656A]">Check-out</dt>
                  <dd className="font-medium text-[#162024]">
                    {checkOut ? formatDateAR(checkOut) : "A confirmar"}
                  </dd>
                </div>
                <div className="py-3 flex justify-between">
                  <dt className="text-[#5A656A]">Huéspedes</dt>
                  <dd className="font-medium text-[#162024]">
                    {guests} {guests === 1 ? "persona" : "personas"}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] bg-[#C67A52] hover:bg-[#B06640] text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-full flex items-center justify-center gap-2 transition-colors"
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
                  className="w-full min-h-[44px] border border-[#E5DFD3] hover:border-[#0F2128] text-[#162024] text-xs uppercase tracking-[0.16em] font-medium rounded-full transition-colors cursor-pointer"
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
