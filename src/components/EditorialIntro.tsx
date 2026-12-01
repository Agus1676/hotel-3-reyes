import type { HotelSettings } from "@/types/hotel";

interface EditorialIntroProps {
  settings: HotelSettings;
  roomCount: number;
}

export function EditorialIntro({ settings, roomCount }: EditorialIntroProps) {
  return (
    <section className="bg-[#ECE8DF] py-16 sm:py-24 border-b border-[#DCD6CB]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-7">
          <p className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.14] text-[#161514] font-normal">
            Arquitectura honesta, madera natural y el silencio necesario para
            desconectarse del ritmo de la ciudad.
          </p>
        </div>

        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base text-[#66615B] leading-relaxed">
            {settings.tagline} Cada espacio fue proyectado sin artificios:
            aberturas con doble vidriado, ropa de cama de algodón percal y un
            equipo presente las 24 horas para resolver lo que necesites.
          </p>

          <dl className="mt-8 border-t border-[#CFC8BB] divide-y divide-[#CFC8BB] text-xs">
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="uppercase tracking-[0.16em] text-[#66615B]">
                Categorías
              </dt>
              <dd className="text-[#161514] font-medium">
                {roomCount} tipologías de alojamiento
              </dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="uppercase tracking-[0.16em] text-[#66615B]">
                Desayuno
              </dt>
              <dd className="text-[#161514] font-medium">
                Artesanal de 07:00 a 10:30 hs (incluido)
              </dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="uppercase tracking-[0.16em] text-[#66615B]">
                Reservas
              </dt>
              <dd className="text-[#161514] font-medium">
                Trato directo · Sin intermediarios
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
