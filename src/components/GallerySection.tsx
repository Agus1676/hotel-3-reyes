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
    <section
      id="galeria"
      className="py-20 sm:py-28 bg-[#F7F5F0] border-b border-[#DCD6CB]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DCD6CB]">
          <div>
            <span className="block text-[11px] uppercase tracking-[0.22em] text-[#8C6D46] mb-3">
              03 / Recorrido Visual
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#161514] tracking-[-0.01em]">
              Galería Fotográfica
            </h2>
          </div>

          <div className="flex flex-wrap gap-6">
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
                  className={`min-h-[44px] text-[11px] uppercase tracking-[0.18em] border-b transition-colors cursor-pointer ${
                    active
                      ? "border-[#161514] text-[#161514] font-medium"
                      : "border-transparent text-[#66615B] hover:text-[#161514]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Contact Sheet */}
        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-8">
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
                  className={`relative w-full overflow-hidden bg-[#ECE8DF] ${aspectClass}`}
                >
                  <Image
                    src={photo.url}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-xs text-[#66615B]">
                  <span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#8C6D46] mr-2">
                      Fig. {String(idx + 1).padStart(2, "0")}
                    </span>
                    {photo.caption}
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
          className="fixed inset-0 z-50 bg-[#161514]/95 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={handleClose}
        >
          <div
            className="flex items-center justify-between text-[#F7F5F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#ECE8DF]/75">
              {(lightboxIndex ?? 0) + 1} / {visiblePhotos.length} —{" "}
              {activePhoto.category}
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cerrar visor"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F7F5F0] hover:text-[#ECE8DF] cursor-pointer"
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
              className="absolute left-0 sm:left-2 z-10 min-w-[44px] min-h-[44px] bg-[#161514]/80 text-[#F7F5F0] flex items-center justify-center hover:bg-[#161514] cursor-pointer"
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
              className="absolute right-0 sm:right-2 z-10 min-w-[44px] min-h-[44px] bg-[#161514]/80 text-[#F7F5F0] flex items-center justify-center hover:bg-[#161514] cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          <p
            className="text-center text-sm text-[#ECE8DF] font-light"
            onClick={(e) => e.stopPropagation()}
          >
            {activePhoto.caption}
          </p>
        </div>
      )}
    </section>
  );
}
