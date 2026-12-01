"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/types/hotel";

interface GallerySectionProps {
  photos: GalleryPhoto[];
}

export function GallerySection({ photos }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    "Todas",
    ...Array.from(new Set(photos.map((p) => p.category))),
  ];

  const visiblePhotos =
    selectedCategory === "Todas"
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

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <section id="galeria" className="py-20 sm:py-28 bg-[#F9F8F6]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2DDD5]">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#8C6D46] mb-3">
              Recorrido visual
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1918] tracking-tight">
              Galería Fotográfica
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[44px] px-4 text-xs uppercase tracking-[0.14em] rounded-sm transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1B2A41] text-[#F9F8F6]"
                      : "bg-[#EFECE6] text-[#5C5852] hover:text-[#1A1918]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Columns */}
        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visiblePhotos.map((photo, idx) => {
            const aspectClass =
              photo.aspect === "portrait"
                ? "aspect-[3/4]"
                : photo.aspect === "square"
                ? "aspect-square"
                : "aspect-[4/3]";

            return (
              <figure
                key={photo.id}
                className="break-inside-avoid group cursor-pointer"
                onClick={() => setLightboxIndex(idx)}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-sm bg-[#EFECE6] ${aspectClass}`}
                >
                  <Image
                    src={photo.url}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 text-xs text-[#5C5852]">
                  <span>{photo.caption}</span>
                  <span className="uppercase tracking-[0.14em] text-[10px] text-[#8C6D46] shrink-0">
                    {photo.category}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#1A1918]/95 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={handleClose}
        >
          <div
            className="flex items-center justify-between text-[#F9F8F6]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs uppercase tracking-[0.18em] text-[#EFECE6]/75">
              {(lightboxIndex ?? 0) + 1} / {visiblePhotos.length} ·{" "}
              {activePhoto.category}
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cerrar visor"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F9F8F6] hover:text-[#EFECE6] cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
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
              className="absolute left-0 sm:left-2 z-10 min-w-[44px] min-h-[44px] bg-[#1A1918]/70 text-[#F9F8F6] rounded-sm flex items-center justify-center hover:bg-[#1A1918] cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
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
              className="absolute right-0 sm:right-2 z-10 min-w-[44px] min-h-[44px] bg-[#1A1918]/70 text-[#F9F8F6] rounded-sm flex items-center justify-center hover:bg-[#1A1918] cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          <p
            className="text-center text-sm text-[#EFECE6] font-light"
            onClick={(e) => e.stopPropagation()}
          >
            {activePhoto.caption}
          </p>
        </div>
      )}
    </section>
  );
}
