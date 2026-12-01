"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, CalendarCheck, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";
import type { HotelSettings } from "@/types/hotel";

interface NavbarProps {
  settings: HotelSettings;
}

const NAV_LINKS = [
  { href: "/#habitaciones", label: "Habitaciones" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#galeria", label: "Galería" },
  { href: "/#ubicacion", label: "Ubicación" },
];

export function Navbar({ settings }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-sm text-[#161514] border-b border-[#DCD6CB]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10 h-16 sm:h-20 flex items-center justify-between">
          <Link
            href="/"
            className="font-serif text-xl sm:text-2xl tracking-[0.2em] font-medium uppercase min-h-[44px] flex items-center"
          >
            {settings.hotelName}
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link text-[12px] uppercase tracking-[0.16em] text-[#66615B] hover:text-[#161514] transition-colors min-h-[44px]"
              >
                {item.label}
              </Link>
            ))}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 min-h-[44px] bg-[#161514] text-[#F7F5F0] hover:bg-[#1B2A41] text-[11px] uppercase tracking-[0.18em] font-medium transition-colors"
            >
              Reservar
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#F7F5F0] text-[#161514] border-t border-[#DCD6CB] px-5 py-6">
            <nav className="flex flex-col divide-y divide-[#DCD6CB]">
              {NAV_LINKS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 text-sm uppercase tracking-[0.16em] min-h-[44px] flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-[11px] text-[#8C6D46]">0{idx + 1}</span>
                </Link>
              ))}
            </nav>
            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[48px] bg-[#161514] text-[#F7F5F0] flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.18em] font-medium"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-sm border-t border-[#DCD6CB] px-4 py-2.5 flex items-center gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[44px] border border-[#161514] text-[#161514] flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.16em] font-medium"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          WhatsApp
        </a>
        <Link
          href="/#consulta"
          className="flex-1 min-h-[44px] bg-[#161514] text-[#F7F5F0] flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.16em] font-medium"
        >
          <CalendarCheck className="w-4 h-4" strokeWidth={1.5} />
          Reservar
        </Link>
      </div>
    </>
  );
}
