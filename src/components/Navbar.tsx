"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, CalendarCheck, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";
import type { HotelSettings } from "@/types/hotel";

interface NavbarProps {
  settings: HotelSettings;
  transparentOnTop?: boolean;
}

const NAV_LINKS = [
  { href: "/#habitaciones", label: "Habitaciones" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#galeria", label: "Galería" },
  { href: "/#ubicacion", label: "Ubicación" },
];

export function Navbar({ settings, transparentOnTop = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = transparentOnTop && !scrolled && !mobileOpen;
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isTransparent
            ? "bg-transparent text-[#F9F8F6] border-b border-white/15"
            : "bg-[#F9F8F6]/95 backdrop-blur-sm text-[#1A1918] border-b border-[#E2DDD5]"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-18 flex items-center justify-between">
          <Link
            href="/"
            className="font-serif text-xl sm:text-2xl tracking-[0.18em] font-medium uppercase min-h-[44px] flex items-center"
          >
            {settings.hotelName}
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-colors min-h-[44px] flex items-center ${
                  isTransparent
                    ? "text-[#F9F8F6]/90 hover:text-white"
                    : "text-[#5C5852] hover:text-[#1A1918]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center px-5 min-h-[44px] text-xs uppercase tracking-[0.16em] font-medium rounded-sm transition-colors ${
                isTransparent
                  ? "border border-[#F9F8F6]/70 text-[#F9F8F6] hover:bg-[#F9F8F6] hover:text-[#1A1918]"
                  : "bg-[#1B2A41] text-[#F9F8F6] hover:bg-[#142033]"
              }`}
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
              <X className="w-6 h-6" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#F9F8F6] text-[#1A1918] border-t border-[#E2DDD5] px-5 py-6">
            <nav className="flex flex-col divide-y divide-[#E2DDD5]">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-base font-medium tracking-wide min-h-[44px] flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#8C6D46] uppercase tracking-widest">
                    Ir
                  </span>
                </Link>
              ))}
            </nav>
            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[48px] bg-[#1B2A41] text-[#F9F8F6] flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] font-medium rounded-sm"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F9F8F6]/95 backdrop-blur-sm border-t border-[#E2DDD5] px-4 py-2.5 flex items-center gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[44px] border border-[#1B2A41] text-[#1B2A41] flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] font-medium rounded-sm"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          WhatsApp
        </a>
        <Link
          href="/#consulta"
          className="flex-1 min-h-[44px] bg-[#1B2A41] text-[#F9F8F6] flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] font-medium rounded-sm"
        >
          <CalendarCheck className="w-4 h-4" strokeWidth={1.5} />
          Reservar
        </Link>
      </div>
    </>
  );
}
