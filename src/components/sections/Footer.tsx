import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";
import type { HotelSettings } from "@/types/hotel";

interface FooterProps {
  settings: HotelSettings;
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.18-4.96-4.37-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.51-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}

export function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <>
      <footer className="bg-[#222426] text-white border-t border-white/10 pb-20 md:pb-8 pt-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10 items-start">
            {/* Brand + Address */}
            <div className="md:col-span-5 space-y-3">
              <p className="font-serif text-2xl tracking-[0.2em] uppercase text-white">
                {settings.hotelName}
              </p>
              <p className="text-xs text-white/70 max-w-sm leading-relaxed">
                {settings.tagline}
              </p>
              <div className="pt-1 flex flex-col gap-1.5 text-xs text-white/75">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#B06E3B]" />
                  {settings.address} · {settings.city}, {settings.country}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#B06E3B]" />
                  Check-in {settings.checkInTime} · Check-out{" "}
                  {settings.checkOutTime}
                </span>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#B06E3B] font-semibold mb-3">
                Navegación
              </p>
              <nav className="grid grid-cols-2 md:grid-cols-1 gap-y-2 gap-x-4 text-xs uppercase tracking-[0.14em] text-white/80">
                <Link
                  href="/#experiencia"
                  className="hover:text-white transition-colors"
                >
                  Experiencia
                </Link>
                <Link
                  href="/#habitaciones"
                  className="hover:text-white transition-colors"
                >
                  Habitaciones
                </Link>
                <Link
                  href="/#galeria"
                  className="hover:text-white transition-colors"
                >
                  Galería
                </Link>
                <Link
                  href="/#ubicacion"
                  className="hover:text-white transition-colors"
                >
                  Ubicación
                </Link>
                <Link
                  href="/admin"
                  className="hover:text-white transition-colors text-white/55"
                >
                  Panel Admin
                </Link>
              </nav>
            </div>

            {/* Direct Contact */}
            <div className="md:col-span-4 md:text-right flex flex-col md:items-end gap-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#B06E3B] font-semibold">
                Reservas Directas
              </p>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#B06E3B]" />
                {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-2 text-xs text-white/75 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#B06E3B]" />
                {settings.email}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 min-h-[42px] px-5 bg-[#B06E3B] hover:bg-[#965B2E] text-white text-xs uppercase tracking-[0.14em] rounded-full inline-flex items-center justify-center gap-2 font-medium transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          {/* Bottom Bar + Signature */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
            <p>
              © {year} {settings.hotelName} · Necochea, Buenos Aires.
            </p>
            <p>
              Desarrollado por{" "}
              <a
                href="https://agustinpollan.vercel.app/#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 hover:text-[#B06E3B] underline underline-offset-4 decoration-white/30 hover:decoration-[#B06E3B] font-medium transition-colors"
              >
                Agustin Pollan
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile-only Sticky Bottom Action Bar */}
      <div className="md:hidden sticky bottom-0 z-40 bg-[#222426]/92 backdrop-blur-md border-t border-white/15 px-4 py-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[44px] bg-[#B06E3B] hover:bg-[#965B2E] text-white text-xs uppercase tracking-[0.15em] font-semibold rounded-full flex items-center justify-center gap-2 shadow-lg transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Consultar Disponibilidad
        </a>
      </div>
    </>
  );
}
