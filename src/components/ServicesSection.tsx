"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import type { ServiceItem } from "@/types/hotel";

interface ServicesSectionProps {
  services: ServiceItem[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="servicios" className="py-20 sm:py-28 bg-[#EFECE6]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D8D1C6]">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8C6D46] mb-3">
              Servicios y Experiencia
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1918] tracking-tight">
              Lo esencial, bien hecho
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5C5852] max-w-md leading-relaxed">
            Creemos en la hospitalidad cotidiana: buen desayuno, silencio para
            dormir, conexión estable y gente real para asistirte.
          </p>
        </div>

        <div className="mt-14 space-y-20 sm:space-y-24">
          {services.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#E2DDD5]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8C6D46] mb-2">
                    0{index + 1} · {service.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1918]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-[#5C5852] leading-relaxed">
                    {service.description}
                  </p>

                  {service.highlights.length > 0 && (
                    <ul className="mt-6 pt-5 border-t border-[#D8D1C6] space-y-2.5">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#1A1918]"
                        >
                          <Check
                            className="w-4 h-4 text-[#8C6D46] shrink-0 mt-0.5"
                            strokeWidth={1.5}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
