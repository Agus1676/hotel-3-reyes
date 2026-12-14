"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { AMENITIES_CAROUSEL } from "@/data/hotelData";

export function AmenitiesCarouselSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, AMENITIES_CAROUSEL.length - 1));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.children.length === 0) return;
    const firstCard = el.children[0] as HTMLElement;
    const stepWidth = firstCard.offsetWidth + 20;
    if (stepWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / stepWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), AMENITIES_CAROUSEL.length - 1));
  };

  return (
    <section
      id="amenidades"
      className="py-16 sm:py-24 bg-[#0F2128] text-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Desktop Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C67A52] font-semibold">
              Temporada & Espacios
            </span>
            <h2 className="mt-2 font-serif font-normal text-white text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
              Balneario privado, piscina y más
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Anterior"
              className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-[#C67A52] hover:border-[#C67A52] disabled:opacity-35 disabled:hover:bg-white/5 disabled:hover:border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= AMENITIES_CAROUSEL.length - 1}
              aria-label="Siguiente"
              className="min-w-[44px] min-h-[44px] rounded-full border border-white/20 bg-white/5 hover:bg-[#C67A52] hover:border-[#C67A52] disabled:opacity-35 disabled:hover:bg-white/5 disabled:hover:border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Carousel */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
        >
          {AMENITIES_CAROUSEL.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="snap-start shrink-0 w-[86vw] sm:w-[480px] lg:w-[560px] bg-white/5 border border-white/12 rounded-2xl overflow-hidden flex flex-col group hover:border-[#C67A52]/60 transition-colors"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#162024]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 86vw, 560px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0F2128]/80 backdrop-blur-sm border border-white/15 text-[10px] uppercase tracking-[0.18em] text-white">
                  {item.tag}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#C67A52] font-semibold">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-white/10 space-y-2">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2 text-xs text-white/85"
                    >
                      <Check
                        className="w-3.5 h-3.5 text-[#C67A52] shrink-0"
                        strokeWidth={2}
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Progress Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {AMENITIES_CAROUSEL.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Ver ${item.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-8 bg-[#C67A52]"
                  : "w-2 bg-white/25 hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
