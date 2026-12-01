import Link from "next/link";
import type { HotelSettings } from "@/types/hotel";

interface FooterProps {
  settings: HotelSettings;
}

export function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#161514] text-[#F7F5F0] pt-16 pb-24 md:pb-14 border-t border-[#2A2825]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#2A2825]">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-serif text-xl tracking-[0.2em] uppercase">
              {settings.hotelName}
            </p>
            <p className="mt-3 text-sm text-[#A8A298] leading-relaxed max-w-xs">
              {settings.tagline}
            </p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D46] mb-4">
              Índice
            </p>
            <ul className="space-y-2.5 text-sm text-[#D6D1C9]">
              <li>
                <Link href="/#habitaciones" className="hover:text-white transition-colors">
                  Habitaciones y Suites
                </Link>
              </li>
              <li>
                <Link href="/#servicios" className="hover:text-white transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/#galeria" className="hover:text-white transition-colors">
                  Galería
                </Link>
              </li>
              <li>
                <Link href="/#ubicacion" className="hover:text-white transition-colors">
                  Ubicación
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D46] mb-4">
              Contacto
            </p>
            <ul className="space-y-2.5 text-sm text-[#D6D1C9]">
              <li>{settings.address}</li>
              <li>
                {settings.city}, {settings.country}
              </li>
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D46] mb-4">
              Horarios
            </p>
            <ul className="space-y-2.5 text-sm text-[#D6D1C9]">
              <li>Check-in: {settings.checkInTime}</li>
              <li>Check-out: {settings.checkOutTime}</li>
              <li>Recepción: 24 horas</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.14em] text-[#8E887E]">
          <p>
            © {year} {settings.hotelName}
          </p>
          <div className="flex items-center gap-6">
            {settings.instagramUrl && (
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F7F5F0] transition-colors"
              >
                Instagram
              </a>
            )}
            <Link
              href="/admin"
              className="hover:text-[#F7F5F0] transition-colors"
            >
              Administración
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
