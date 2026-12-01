"use client";

import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";
import type { HotelSettings } from "@/types/hotel";

interface LocationSectionProps {
  settings: HotelSettings;
}

export function LocationSection({ settings }: LocationSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <section id="ubicacion" className="py-20 sm:py-28 bg-[#EFECE6]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8C6D46] mb-3">
              Ubicación y Contacto
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1918] tracking-tight">
              Cómo llegar
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5C5852] leading-relaxed">
              Escribinos directamente para consultar tarifas corporativas,
              estadías prolongadas o pedidos especiales antes de tu llegada.
            </p>

            <dl className="mt-8 divide-y divide-[#D8D1C6] border-y border-[#D8D1C6]">
              <div className="py-4 flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#8C6D46] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#5C5852]">
                    Dirección
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base text-[#1A1918]">
                    {settings.address}, {settings.city}, {settings.country}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#8C6D46] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#5C5852]">
                    Horarios
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base text-[#1A1918]">
                    Check-in {settings.checkInTime} · Check-out{" "}
                    {settings.checkOutTime}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#8C6D46] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#5C5852]">
                    Teléfono
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base text-[#1A1918]">
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="hover:text-[#8C6D46] transition-colors"
                    >
                      {settings.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-[#8C6D46] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#5C5852]">
                    Email
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base text-[#1A1918]">
                    <a
                      href={`mailto:${settings.email}`}
                      className="hover:text-[#8C6D46] transition-colors"
                    >
                      {settings.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-7 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.16em] font-medium rounded-sm inline-flex items-center justify-center gap-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-sm border border-[#D8D1C6] bg-[#E2DDD5]">
              <iframe
                src={settings.mapEmbedUrl}
                title={`Mapa de ubicación de ${settings.hotelName}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale-[20%] contrast-[0.95]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
