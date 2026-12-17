"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BENTO_CAROUSEL_SLIDES, BENTO_EXPERIENCE } from "@/data/hotelData";
import type { BentoSlide, ServiceItem } from "@/types/hotel";

interface ExperienceBentoSectionProps {
  services?: ServiceItem[];
  slides?: BentoSlide[];
}

export function ExperienceBentoSection({
  services,
  slides,
}: ExperienceBentoSectionProps) {
  const carouselSlides =
    slides && slides.length > 0 ? slides : BENTO_CAROUSEL_SLIDES;
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = slideIndex < carouselSlides.length ? slideIndex : 0;

  useEffect(() => {
    if (paused || carouselSlides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % carouselSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, carouselSlides.length]);

  const activeSlide = carouselSlides[safeIndex] ?? carouselSlides[0];

  const handlePrev = () => {
    setSlideIndex(
      (prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length
    );
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % carouselSlides.length);
  };

  // Sync Bento cards with live Neon Postgres services when available
  const bentoCards = BENTO_EXPERIENCE.map((fallback, idx) => {
    const matchByOrder = services?.[idx];
    if (!matchByOrder) return fallback;
    return {
      ...fallback,
      tag: matchByOrder.subtitle || fallback.tag,
      title: matchByOrder.title || fallback.title,
      description: matchByOrder.description || fallback.description,
      image: matchByOrder.image || fallback.image,
    };
  });

  return (
    <section id="experiencia" className="py-16 sm:py-24 bg-[#F6F4F0]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12"
        >
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B06E3B] font-semibold">
              La experiencia
            </span>
            <h2 className="mt-2 font-serif font-normal text-[#1D1F21] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
              Hospitalidad costera sin artificios
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5E5C58] max-w-md leading-relaxed">
            Pensado para disfrutar Necochea todo el año: balneario privado,
            piscina y ubicación privilegiada a pasos de la peatonal.
          </p>
        </motion.div>

        {/* Flush Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[235px] gap-4 sm:gap-5">
          {/* Featured Auto-Playing Carousel Card (md:col-span-7 md:row-span-2) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="md:col-span-7 md:row-span-2 min-h-[340px] md:min-h-0 relative overflow-hidden rounded-2xl bg-[#222426] border border-[#E3DFD7] hover:border-[#B06E3B]/60 transition-colors shadow-[0_8px_30px_rgba(15,33,40,0.06)]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222426]/92 via-[#222426]/40 to-[#222426]/15" />
              </motion.div>
            </AnimatePresence>

            {/* Top Controls & Progress */}
            <div className="relative z-10 p-5 sm:p-7 flex items-center justify-between gap-3">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[10px] uppercase tracking-[0.18em] text-white">
                {activeSlide.tag}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Anterior"
                  className="w-9 h-9 rounded-full bg-[#222426]/65 hover:bg-[#B06E3B] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Siguiente"
                  className="w-9 h-9 rounded-full bg-[#222426]/65 hover:bg-[#B06E3B] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Bottom Content & Slide Dots */}
            <div className="relative z-10 h-[calc(100%-76px)] p-6 sm:p-7 pt-0 flex flex-col justify-end text-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="font-serif text-2xl sm:text-4xl font-normal leading-tight">
                    {activeSlide.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/85 max-w-lg leading-relaxed">
                    {activeSlide.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 flex items-center gap-2">
                {carouselSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={s.title}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === safeIndex
                        ? "w-8 bg-[#B06E3B]"
                        : "w-2 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.article>

          {/* Remaining 3 Bento Cards synced with Neon Postgres */}
          {bentoCards.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (idx + 1) * 0.08 }}
              className={`${item.spanClass} group relative overflow-hidden rounded-2xl bg-white border border-[#E3DFD7] hover:border-[#B06E3B]/60 transition-all duration-300 shadow-[0_8px_30px_rgba(15,33,40,0.04)]`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222426]/90 via-[#222426]/40 to-transparent" />

              <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-end text-white">
                <span className="inline-block self-start px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[10px] uppercase tracking-[0.18em] text-white/95 mb-2.5">
                  {item.tag}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/85 max-w-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
