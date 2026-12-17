"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";
import type { HotelSettings } from "@/types/hotel";

interface NavbarProps {
  settings: HotelSettings;
  transparentOnTop?: boolean;
}

const NAV_LINKS = [
  { href: "/#experiencia", label: "Experiencia" },
  { href: "/#habitaciones", label: "Habitaciones" },
  { href: "/#galeria", label: "Galería" },
  { href: "/#ubicacion", label: "Ubicación" },
];

export function Navbar({ settings, transparentOnTop = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = transparentOnTop && !scrolled && !mobileOpen;
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent text-white border-b border-white/10"
          : "bg-[#222426]/90 backdrop-blur-md text-white border-b border-white/10 shadow-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        <Link
          href="/"
          onClick={(e) => {
            setMobileOpen(false);
            if (window.location.pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="font-serif text-base sm:text-2xl tracking-[0.16em] sm:tracking-[0.18em] font-medium uppercase min-h-[44px] flex items-center shrink-0"
        >
          {settings.hotelName}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  const id = item.href.replace("/#", "");
                  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="text-xs uppercase tracking-[0.16em] text-white/85 hover:text-white transition-colors min-h-[44px] flex items-center"
            >
              {item.label}
            </Link>
          ))}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-5 min-h-[42px] bg-[#B06E3B] hover:bg-[#965B2E] text-white text-xs uppercase tracking-[0.16em] font-medium rounded-full transition-colors"
          >
            Reservar
          </a>
        </nav>

        {/* Mobile Actions: Direct Reservar + Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 min-h-[40px] bg-[#B06E3B] hover:bg-[#965B2E] text-white text-[11px] uppercase tracking-[0.14em] font-medium rounded-full transition-colors"
          >
            Reservar
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-white -mr-1"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#222426] border-t border-white/10"
          >
            <nav className="px-5 py-5 flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (window.location.pathname === "/") {
                      e.preventDefault();
                      const id = item.href.replace("/#", "");
                      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="py-3.5 text-sm uppercase tracking-[0.16em] text-white/90 hover:text-white min-h-[44px] flex items-center"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
