"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import type { ServiceItem } from "@/types/hotel";

interface ServicesSectionProps {
  services: ServiceItem[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex] ?? services[0];

  if (!activeService) return null;

  return (
    <section
      id="servicios"
      className="py-20 sm:py-28 bg-[#ECE8DF] border-b border-[#DCD6CB]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-[#CFC8BB] items-end">
          <div className="lg:col-span-7">
            <span className="block text-[11px] uppercase tracking-[0.22em] text-[#8C6D46] mb-3">
              02 / Servicios y Experiencia
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#161514] tracking-[-0.01em]">
              Lo esencial, bien hecho
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#66615B] leading-relaxed">
              Seleccioná cada servicio para ver los detalles de lo que incluimos
              durante tu estadía.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Editorial Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <figure>
              <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#DCD6CB]">
                <Image
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-opacity duration-500"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#66615B]">
                <span>
                  0{activeIndex + 1} — {activeService.title}
                </span>
                <span>{activeService.subtitle}</span>
              </figcaption>
            </figure>
          </div>

          {/* Hairline Index Accordion */}
          <div className="lg:col-span-7 border-t border-[#CFC8BB] divide-y divide-[#CFC8BB]">
            {services.map((service, index) => {
              const isOpen = index === activeIndex;
              return (
                <div key={service.id} className="py-6 sm:py-7">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-baseline justify-between gap-4 min-h-[44px] cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span className="text-xs font-medium tracking-[0.18em] text-[#8C6D46]">
                        0{index + 1}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-2xl sm:text-4xl font-normal transition-colors ${
                            isOpen
                              ? "text-[#161514]"
                              : "text-[#66615B] group-hover:text-[#161514]"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#66615B]">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="text-[#161514] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-5 pl-9 sm:pl-12 pr-2">
                      <p className="text-sm sm:text-base text-[#161514]/85 leading-relaxed max-w-xl">
                        {service.description}
                      </p>

                      {service.highlights.length > 0 && (
                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-[#CFC8BB] pt-4">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="text-xs text-[#66615B] flex items-start gap-2"
                            >
                              <span className="text-[#8C6D46]">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
