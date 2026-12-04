"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BENTO_EXPERIENCE } from "@/data/hotelData";

export function ExperienceBentoSection() {
  return (
    <section id="experiencia" className="py-16 sm:py-24 bg-[#F6F3EC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12"
        >
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C67A52] font-semibold">
              La experiencia
            </span>
            <h2 className="mt-2 font-serif font-normal text-[#162024] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
              Hospitalidad costera sin artificios
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5A656A] max-w-md leading-relaxed">
            Pensado para disfrutar Necochea todo el año: mañanas tranquilas,
            cercanía real al mar y atención directa.
          </p>
        </motion.div>

        {/* Flush Asymmetric Bento Grid (exact row heights on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[235px] gap-4 sm:gap-5">
          {BENTO_EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`${item.spanClass} group relative overflow-hidden rounded-2xl bg-white border border-[#E5DFD3] hover:border-[#C67A52]/60 transition-all duration-300 shadow-[0_8px_30px_rgba(15,33,40,0.04)]`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2128]/90 via-[#0F2128]/40 to-transparent" />

              <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-end text-white">
                <span className="inline-block self-start px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[10px] uppercase tracking-[0.18em] text-white/95 mb-2.5">
                  {item.tag}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/85 max-w-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
