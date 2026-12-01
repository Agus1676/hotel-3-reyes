"use client";

import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";
import type { HotelSettings } from "@/types/hotel";

interface LocationSectionProps {
  settings: HotelSettings;
}

export function LocationSection({ settings }: LocationSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <section id="ubicacion" className="py-20 sm:py-28 bg-[#ECE8DF]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <span className="block text-[11px] uppercase tracking-[0.22em] text-[#8C6D46] mb-3">
              04 / Ubicación y Contacto
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#161514] tracking-[-0.01em]">
              Cómo llegar
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#66615B] leading-relaxed">
              Escribinos directamente para consultar tarifas corporativas,
              estadías prolongadas o pedidos especiales antes de tu llegada.
            </p>

            <dl className="mt-8 divide-y divide-[#CFC8BB] border-y border-[#CFC8BB]">
              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#66615B]">
                  Dirección
                </dt>
                <dd className="text-sm text-[#161514] text-right">
                  {settings.address}, {settings.city}
                </dd>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#66615B]">
                  Horarios
                </dt>
                <dd className="text-sm text-[#161514] text-right">
                  In {settings.checkInTime} · Out {settings.checkOutTime}
                </dd>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#66615B]">
                  Teléfono
                </dt>
                <dd className="text-sm text-[#161514] text-right">
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="editorial-link"
                  >
                    {settings.phone}
                  </a>
                </dd>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#66615B]">
                  Email
                </dt>
                <dd className="text-sm text-[#161514] text-right">
                  <a
                    href={`mailto:${settings.email}`}
                    className="editorial-link"
                  >
                    {settings.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-7 bg-[#161514] hover:bg-[#1B2A41] text-[#F7F5F0] text-[11px] uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-2.5 transition-colors"
              >
                <span>Escribir por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border border-[#CFC8BB] bg-[#DCD6CB]">
              <iframe
                src={settings.mapEmbedUrl}
                title={`Mapa de ubicación de ${settings.hotelName}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale-[35%] contrast-[0.95]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
