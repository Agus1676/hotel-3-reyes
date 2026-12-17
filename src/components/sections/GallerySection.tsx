"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryPhoto } from "@/types/hotel";

interface GallerySectionProps {
  photos: GalleryPhoto[];
}

const FILTER_CATEGORIES = ["Todo", "Habitaciones", "Espacios"];

export function GallerySection({ photos }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("Todo");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visiblePhotos =
    selectedCategory === "Todo"
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev + 1) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <section id="galeria" className="py-16 sm:py-24 bg-[#F6F4F0]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B06E3B] font-semibold">
              Recorrido visual
            </span>
            <h2 className="mt-2 font-serif font-normal text-[#1D1F21] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
              Galería del Hotel
            </h2>
          </div>

          {/* Animated Filter Pills with Framer Motion layoutId */}
          <div className="inline-flex flex-wrap gap-1 sm:gap-1.5 bg-white border border-[#E3DFD7] p-1 sm:p-1.5 rounded-2xl sm:rounded-full self-start">
            {FILTER_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`relative min-h-[38px] px-3 sm:px-4 text-[11px] sm:text-xs uppercase tracking-[0.14em] rounded-full transition-colors cursor-pointer ${
                    active ? "text-white" : "text-[#5E5C58] hover:text-[#1D1F21]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-[#222426] rounded-full"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flush, Uniform Architectural Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {visiblePhotos.map((photo, idx) => (
            <motion.figure
              layout
              key={photo.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setLightboxIndex(idx)}
              className="group cursor-pointer bg-white border border-[#E3DFD7] rounded-2xl overflow-hidden hover:border-[#B06E3B]/60 transition-colors shadow-[0_6px_24px_rgba(15,33,40,0.04)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE8DF]">
                <Image
                  src={photo.url}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#222426]/65 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-4 h-4" strokeWidth={1.75} />
                </div>
              </div>
              <figcaption className="px-4 py-3.5 flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm text-[#1D1F21] font-medium truncate">
                  {photo.caption}
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#B06E3B] font-semibold shrink-0">
                  {photo.category}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal with Arrow Keys & Touch Swipe */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#222426]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            onClick={handleClose}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex items-center justify-between text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs uppercase tracking-[0.18em] text-white/75">
                {(lightboxIndex ?? 0) + 1} / {visiblePhotos.length} ·{" "}
                {activePhoto.category}
              </span>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Cerrar visor"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-[#B06E3B] cursor-pointer"
              >
                <X className="w-6 h-6" strokeWidth={1.75} />
              </button>
            </div>

            <div
              className="relative flex-1 my-4 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto anterior"
                className="absolute left-0 sm:left-2 z-10 min-w-[44px] min-h-[44px] rounded-full bg-[#222426]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#B06E3B] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
              </button>

              <div className="relative w-full max-w-5xl h-[68vh]">
                <Image
                  src={activePhoto.url}
                  alt={activePhoto.caption}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto siguiente"
                className="absolute right-0 sm:right-2 z-10 min-w-[44px] min-h-[44px] rounded-full bg-[#222426]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#B06E3B] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <p
              className="text-center text-sm text-white/90"
              onClick={(e) => e.stopPropagation()}
            >
              {activePhoto.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
