import Link from "next/link";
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
      <footer className="bg-[#0F2128] text-white border-t border-white/10 pb-20 md:pb-8 pt-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="font-serif text-xl tracking-[0.18em] uppercase">
                {settings.hotelName}
              </p>
              <p className="mt-1.5 text-xs text-white/70">
                {settings.address} · {settings.city}, {settings.country}
              </p>
            </div>

            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.14em] text-white/80">
              <Link href="/#experiencia" className="hover:text-white transition-colors">
                Experiencia
              </Link>
              <Link href="/#habitaciones" className="hover:text-white transition-colors">
                Habitaciones
              </Link>
              <Link href="/#galeria" className="hover:text-white transition-colors">
                Galería
              </Link>
              <Link href="/#ubicacion" className="hover:text-white transition-colors">
                Ubicación
              </Link>
              <Link href="/admin" className="hover:text-white transition-colors text-white/55">
                Admin
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="text-white/85 hover:text-white transition-colors"
              >
                {settings.phone}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-4 bg-[#C67A52] hover:bg-[#B06640] text-white rounded-full inline-flex items-center gap-1.5 font-medium transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-white/55">
            <p>
              © {year} {settings.hotelName} · Necochea, Buenos Aires.
            </p>
            <p>{settings.email}</p>
          </div>
        </div>
      </footer>

      {/* Mobile-only Sticky Bottom Action Bar */}
      <div className="md:hidden sticky bottom-0 z-40 bg-[#0F2128]/92 backdrop-blur-md border-t border-white/15 px-4 py-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[44px] bg-[#C67A52] hover:bg-[#B06640] text-white text-xs uppercase tracking-[0.15em] font-semibold rounded-full flex items-center justify-center gap-2 shadow-lg transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Consultar Disponibilidad
        </a>
      </div>
    </>
  );
}
