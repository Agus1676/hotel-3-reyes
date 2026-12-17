import type {
  BentoSlide,
  GalleryPhoto,
  HotelData,
  HotelSettings,
  Room,
  ServiceItem,
} from "@/types/hotel";

export interface NecocheaDistance {
  place: string;
  distance: string;
  mode: string;
}

export interface BentoFeature {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  spanClass: string;
}

export interface AmenitySlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

/**
 * Imágenes centralizadas de Hotel 3 Reyes (Necochea).
 * Reemplazar estas URLs por las fotografías reales del hotel cuando estén listas.
 */
export const HOTEL_IMAGES = {
  hero: "/images/hall/hall-recepcion.jpg",
  rooms: {
    matrimonial1: "/images/rooms/matrimonial-1.jpg",
    matrimonial2: "/images/rooms/matrimonial-2.jpg",
    matrimonial3: "/images/rooms/matrimonial-3.jpg",
    matrimonialBano: "/images/rooms/matrimonial-bano.jpg",
    dobleIndividual1: "/images/rooms/doble-individual-1.jpg",
    dobleIndividual2: "/images/rooms/doble-individual-2.jpg",
    dobleIndividualBano: "/images/rooms/doble-individual-bano.jpg",
    triple1: "/images/rooms/triple-1.jpg",
    triple2: "/images/rooms/triple-2.jpg",
    tripleBano: "/images/rooms/triple-bano.jpg",
    tripleOpt2_1: "/images/rooms/triple-opt2-1.webp",
    tripleOpt2_2: "/images/rooms/triple-opt2-2.webp",
    tripleOpt2Bano: "/images/rooms/triple-opt2-bano.webp",
    quintuple1: "/images/rooms/quintuple-1.jpg",
    quintuple2: "/images/rooms/quintuple-2.jpg",
    quintuple3: "/images/rooms/quintuple-3.jpg",
    quintuple4: "/images/rooms/quintuple-4.jpg",
    suite1: "/images/rooms/suite-1.jpg",
    suite2: "/images/rooms/suite-2.jpg",
    suiteMatrimonial: "/images/rooms/suite-matrimonial.jpg",
    suite5: "/images/rooms/suite-5.jpg",
    suiteBano: "/images/rooms/suite-bano.jpg",
    suiteJardin:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
    detalle:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=80",
  },
  experience: {
    desayuno:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1400&q=80",
    desayunoCafe:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
    recepcion: "/images/hall/hall-vista.jpg",
    hallEstar: "/images/hall/hall-estar.jpg",
    costa:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    balneario:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1400&q=80",
    peatonal:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80",
    piscina:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1400&q=80",
    espacios:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80",
  },
};

export const NECOCHEA_DISTANCES: NecocheaDistance[] = [
  {
    place: "Peatonal Calle 83 (Centro Villa Díaz Vélez)",
    distance: "A pasos",
    mode: "1 min a pie",
  },
  {
    place: "Playa y Balneario Privado (Av. 2)",
    distance: "250 m",
    mode: "3 min a pie",
  },
  {
    place: "Parque Miguel Lillo",
    distance: "650 m",
    mode: "8 min a pie",
  },
  {
    place: "Complejo Casino y Paseo Costero",
    distance: "900 m",
    mode: "10 min a pie",
  },
  {
    place: "Terminal de Ómnibus de Necochea",
    distance: "3,4 km",
    mode: "9 min en auto",
  },
  {
    place: "Puerto Quequén y Escollera Sur",
    distance: "4,8 km",
    mode: "12 min en auto",
  },
];

export const BENTO_CAROUSEL_SLIDES: BentoSlide[] = [
  {
    id: "bento-slide-balneario",
    tag: "Playa de Necochea",
    title: "Servicios balnearios privado",
    description:
      "Acceso preferencial a nuestro balneario privado a 250 mts del hotel, con carpas, sombrillas y reposeras frente al mar.",
    image: HOTEL_IMAGES.experience.balneario,
    sortOrder: 1,
  },
  {
    id: "bento-slide-peatonal",
    tag: "Villa Díaz Vélez",
    title: "A pasos de la peatonal y a 250mts de la playa",
    description:
      "Ubicación privilegiada en Calle 4 Bis N° 4123: salís caminando a la peatonal y estás a solo 250 metros de la costa.",
    image: HOTEL_IMAGES.experience.peatonal,
    sortOrder: 2,
  },
  {
    id: "bento-slide-piscina",
    tag: "Descanso exclusivo",
    title: "Piscinas privada",
    description:
      "Piscina y solárium con reposeras para relajarse después de la playa en un entorno tranquilo y cuidado.",
    image: HOTEL_IMAGES.experience.piscina,
    sortOrder: 3,
  },
];

export const BENTO_EXPERIENCE: BentoFeature[] = [
  {
    id: "bento-desayuno",
    tag: "Cada mañana",
    title: "Desayuno artesanal de estación",
    description:
      "Panificados caseros, medialunas recién horneadas, frutas frescas y café de especialidad.",
    image: HOTEL_IMAGES.experience.desayuno,
    spanClass: "md:col-span-5 md:row-span-1 min-h-[220px] md:min-h-0",
  },
  {
    id: "bento-atencion",
    tag: "Recepción 24 hs",
    title: "Atención personalizada todo el año",
    description:
      "Equipo propio las 24 horas, guardaequipaje sin cargo y trato directo.",
    image: HOTEL_IMAGES.experience.recepcion,
    spanClass: "md:col-span-5 md:row-span-1 min-h-[220px] md:min-h-0",
  },
  {
    id: "bento-confort",
    tag: "Conectividad & Cocheras",
    title: "Estacionamiento privado y Wi-Fi de fibra óptica",
    description:
      "Cocheras cubiertas con reserva previa y conexión estable en todas las habitaciones para descansar o trabajar cerca del mar.",
    image: HOTEL_IMAGES.experience.espacios,
    spanClass: "md:col-span-12 md:row-span-1 min-h-[220px] md:min-h-0",
  },
];

export const AMENITIES_CAROUSEL: AmenitySlide[] = [
  {
    id: "slide-balneario",
    tag: "A 250 mts del hotel",
    title: "Balneario Privado",
    subtitle: "Servicio de playa en temporada",
    description:
      "Disfrutá la playa de Necochea con acceso preferencial a nuestro balneario privado a solo 250 metros. Carpas y sombrillas equipadas para que bajes directo a descansar.",
    highlights: [
      "Carpas y sombrillas en Av. 2",
      "Reposeras y sillas de playa",
      "Vestuarios, duchas y parador",
    ],
    image: HOTEL_IMAGES.experience.balneario,
  },
  {
    id: "slide-piscina",
    tag: "Espacio al aire libre",
    title: "Piscina & Solárium",
    subtitle: "Para relajarse después de la playa",
    description:
      "Sector de piscina rodeado de deck y reposeras para disfrutar de la tarde al sol, leer tranquilo o refrescarte en un entorno cuidado y silencioso.",
    highlights: [
      "Solárium con reposeras y sombrillas",
      "Servicio de toallas para huéspedes",
      "Acceso directo desde el patio central",
    ],
    image: HOTEL_IMAGES.experience.piscina,
  },
  {
    id: "slide-desayuno",
    tag: "Incluido en tu estadía",
    title: "Desayuno de Estación",
    subtitle: "Todos los días de 07:30 a 10:30 hs",
    description:
      "Comenzá el día con panificados artesanales, medialunas recién horneadas, frutas frescas, jugos naturales y café de especialidad.",
    highlights: [
      "Salón desayunador luminoso",
      "Opciones sin TACC bajo aviso",
      "Pastelería casera del día",
    ],
    image: HOTEL_IMAGES.experience.desayuno,
  },
  {
    id: "slide-cocheras",
    tag: "Comodidad todo el año",
    title: "Cocheras & Recepción 24 hs",
    subtitle: "Tranquilidad desde que llegás",
    description:
      "Estacionamiento cubierto con reserva previa y atención permanente en recepción para coordinar traslados, guardaequipaje y paseos por Necochea.",
    highlights: [
      "Cocheras cubiertas en el hotel",
      "Wi-Fi de fibra óptica simétrica",
      "Atención directa las 24 horas",
    ],
    image: HOTEL_IMAGES.experience.espacios,
  },
];

export const SEED_SETTINGS: HotelSettings = {
  hotelName: "HOTEL 3 REYES",
  tagline: "Hotelería boutique costera en Villa Díaz Vélez, Necochea.",
  heroImage: HOTEL_IMAGES.hero,
  heroTitle: "Descanso cerca del mar, con calma y calidez.",
  heroSubtitle:
    "Habitaciones luminosas a pasos de la peatonal y a 250 mts del mar. Desayuno artesanal y atención directa en Necochea.",
  address: "Calle 4 Bis N° 4123",
  city: "Necochea, Buenos Aires",
  country: "Argentina",
  phone: "+54 2262 61-4161",
  whatsappNumber: "542262614161",
  email: "reservas@hotel3reyesnecochea.com.ar",
  checkInTime: "14:00 hs",
  checkOutTime: "10:00 hs",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Calle+4+Bis+4123,+Necochea,+Buenos+Aires,+Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed",
  instagramUrl: "https://instagram.com",
  currency: "ARS",
  showRatesPublicly: true,
};

export const SEED_ROOMS: Room[] = [
  {
    id: "room-matrimonial",
    slug: "matrimonial",
    name: "Matrimonial",
    category: "Para 2 personas",
    shortDescription:
      "Cálida y luminosa, equipada con cama matrimonial, escritorio, aire acondicionado, calefacción por radiador y baño privado.",
    description:
      "Pensada para parejas o viajeros que buscan confort y tranquilidad. Cuenta con cama matrimonial, mesas de luz con veladores, escritorio con cajonera, TV pantalla plana, aire acondicionado, calefacción por radiador y baño privado completo.",
    capacity: 2,
    areaSqm: 22,
    beds: "1 Cama Matrimonial",
    ratePerNight: 88000,
    currency: "ARS",
    showRate: true,
    featuredImage: HOTEL_IMAGES.rooms.matrimonial1,
    galleryImages: [
      HOTEL_IMAGES.rooms.matrimonial1,
      HOTEL_IMAGES.rooms.matrimonial2,
      HOTEL_IMAGES.rooms.matrimonial3,
      HOTEL_IMAGES.rooms.matrimonialBano,
    ],
    amenities: [
      "Desayuno artesanal incluido",
      "Wi-Fi de fibra óptica",
      "Aire acondicionado y radiador",
      "TV pantalla plana",
      "Escritorio de trabajo",
      "Baño privado completo",
    ],
    available: true,
    sortOrder: 1,
  },
  {
    id: "room-doble-estandar",
    slug: "doble-individual",
    name: "Doble Individual",
    category: "Para 2 personas",
    shortDescription:
      "Luminosa y confortable, equipada con dos camas individuales, ventilador de techo, TV y baño privado.",
    description:
      "Pensada para amigos, familiares o viajeros que prefieren camas separadas. Cuenta con dos camas individuales, ropa blanca impecable, mesa de luz, ventilador de techo, calefacción, TV pantalla plana y baño privado completo.",
    capacity: 2,
    areaSqm: 22,
    beds: "2 Camas Individuales",
    ratePerNight: 88000,
    currency: "ARS",
    showRate: true,
    featuredImage: HOTEL_IMAGES.rooms.dobleIndividual1,
    galleryImages: [
      HOTEL_IMAGES.rooms.dobleIndividual1,
      HOTEL_IMAGES.rooms.dobleIndividual2,
      HOTEL_IMAGES.rooms.dobleIndividualBano,
    ],
    amenities: [
      "Desayuno artesanal incluido",
      "Wi-Fi de fibra óptica",
      "Ventilador de techo y calefacción",
      "TV pantalla plana",
      "Baño privado completo",
      "Ropa blanca y toallas",
    ],
    available: true,
    sortOrder: 2,
  },
  {
    id: "room-triple-superior",
    slug: "triple",
    name: "Triple",
    category: "Para 3 personas",
    shortDescription:
      "Amplia y luminosa, equipada con una cama matrimonial y una cama individual, calefacción por radiador y baño privado.",
    description:
      "Ideal para familias pequeñas o estadías de tres huéspedes. Combina una cama matrimonial con una cama individual, mesa de luz, calefacción por radiador, TV pantalla plana, ropa blanca impecable y baño privado completo.",
    capacity: 3,
    areaSqm: 28,
    beds: "1 Matrimonial + 1 Individual",
    ratePerNight: 118000,
    currency: "ARS",
    showRate: true,
    featuredImage: HOTEL_IMAGES.rooms.triple1,
    galleryImages: [
      HOTEL_IMAGES.rooms.triple1,
      HOTEL_IMAGES.rooms.triple2,
      HOTEL_IMAGES.rooms.tripleBano,
      HOTEL_IMAGES.rooms.tripleOpt2_1,
      HOTEL_IMAGES.rooms.tripleOpt2_2,
      HOTEL_IMAGES.rooms.tripleOpt2Bano,
    ],
    variants: [
      {
        id: "triple-opcion-1",
        label: "Opción 1",
        description:
          "Distribución clásica con 1 cama matrimonial, 1 cama individual, calefacción por radiador, TV y baño privado.",
        images: [
          HOTEL_IMAGES.rooms.triple1,
          HOTEL_IMAGES.rooms.triple2,
          HOTEL_IMAGES.rooms.tripleBano,
        ],
      },
      {
        id: "triple-opcion-2",
        label: "Opción 2",
        description:
          "Segunda alternativa con 1 cama matrimonial, 1 cama individual, placar amplio de madera, escritorio con cajonera, radiador y baño con mesada de mármol.",
        images: [
          HOTEL_IMAGES.rooms.tripleOpt2_1,
          HOTEL_IMAGES.rooms.tripleOpt2_2,
          HOTEL_IMAGES.rooms.tripleOpt2Bano,
        ],
      },
    ],
    amenities: [
      "Desayuno artesanal incluido",
      "Wi-Fi de fibra óptica",
      "Calefacción por radiador",
      "TV pantalla plana",
      "Baño privado completo",
      "Ropa blanca y toallas",
    ],
    available: true,
    sortOrder: 3,
  },
  {
    id: "room-suite",
    slug: "suite",
    name: "Suite",
    category: "Hasta 4 personas",
    shortDescription:
      "Dos ambientes comunicados con 1 cama matrimonial + 2 camas individuales, mesa comedor, TV y baño privado.",
    description:
      "Amplia Suite de dos ambientes comunicados ideal para familias: cuenta con 1 cama matrimonial en el dormitorio principal y 2 camas individuales en el segundo ambiente con mesa comedor, escritorio, aire acondicionado, calefacción por radiador, TV pantalla plana y baño privado completo.",
    capacity: 4,
    areaSqm: 42,
    beds: "1 Matrimonial + 2 Individuales",
    ratePerNight: 148000,
    currency: "ARS",
    showRate: true,
    featuredImage: HOTEL_IMAGES.rooms.suite1,
    galleryImages: [
      HOTEL_IMAGES.rooms.suite1,
      HOTEL_IMAGES.rooms.suiteMatrimonial,
      HOTEL_IMAGES.rooms.suite2,
      HOTEL_IMAGES.rooms.suite5,
      HOTEL_IMAGES.rooms.suiteBano,
    ],
    amenities: [
      "1 cama matrimonial + 2 camas individuales",
      "Dos ambientes comunicados",
      "Desayuno artesanal incluido",
      "Wi-Fi de fibra óptica",
      "Aire acondicionado y radiador",
      "Mesa comedor y baño privado",
    ],
    available: true,
    sortOrder: 4,
  },
  {
    id: "room-suite-familiar",
    slug: "quintuple",
    name: "Quíntuple",
    category: "Hasta 5 personas",
    shortDescription:
      "Dos ambientes comunicados con cama matrimonial e individual en el cuarto principal y dos camas individuales en el segundo dormitorio.",
    description:
      "Nuestra categoría más amplia para familias o grupos de hasta cinco huéspedes. Ofrece dos ambientes comunicados con privacidad, placar amplio, calefacción por radiador, ventilador de techo, TV pantalla plana y baño privado.",
    capacity: 5,
    areaSqm: 44,
    beds: "1 Matrimonial + 3 Individuales",
    ratePerNight: 165000,
    currency: "ARS",
    showRate: true,
    featuredImage: HOTEL_IMAGES.rooms.quintuple1,
    galleryImages: [
      HOTEL_IMAGES.rooms.quintuple1,
      HOTEL_IMAGES.rooms.quintuple2,
      HOTEL_IMAGES.rooms.quintuple3,
      HOTEL_IMAGES.rooms.quintuple4,
    ],
    amenities: [
      "Dos ambientes comunicados",
      "Desayuno artesanal incluido",
      "Wi-Fi de fibra óptica",
      "Calefacción por radiador y ventilador",
      "TV pantalla plana",
      "Placar amplio y baño privado",
    ],
    available: true,
    sortOrder: 5,
  },
];

export const SEED_SERVICES: ServiceItem[] = [
  {
    id: "srv-desayuno",
    title: "Desayuno artesanal",
    subtitle: "Todos los días de 07:30 a 10:30 hs",
    description:
      "Panificados caseros, medialunas de manteca, frutas de estación, yogur natural, huevos y café de especialidad.",
    image: HOTEL_IMAGES.experience.desayuno,
    highlights: [
      "Incluido en todas las estadías",
      "Opciones sin TACC bajo aviso",
      "Salón luminoso con vista al patio",
    ],
    sortOrder: 1,
  },
  {
    id: "srv-cochera",
    title: "Cocheras cubiertas y Wi-Fi",
    subtitle: "Comodidad y conectividad",
    description:
      "Estacionamiento privado en el hotel y fibra óptica de alta velocidad en habitaciones y espacios comunes.",
    image: HOTEL_IMAGES.experience.espacios,
    highlights: [
      "Cochera cubierta con reserva previa",
      "Wi-Fi simétrico en todo el edificio",
      "Acceso directo a recepción",
    ],
    sortOrder: 2,
  },
  {
    id: "srv-recepcion",
    title: "Recepción las 24 horas",
    subtitle: "Atención cercana todo el año",
    description:
      "Asistencia permanente para check-in, guardaequipaje, recomendaciones gastronómicas y paseos por Necochea.",
    image: HOTEL_IMAGES.experience.recepcion,
    highlights: [
      "Check-in 14:00 hs / Check-out 10:00 hs",
      "Guardaequipaje sin costo",
      "Asesoramiento turístico local",
    ],
    sortOrder: 3,
  },
];

export const SEED_GALLERY: GalleryPhoto[] = [
  {
    id: "gal-1",
    url: HOTEL_IMAGES.hero,
    caption: "Recepción principal de Hotel 3 Reyes",
    category: "Espacios",
    aspect: "landscape",
    sortOrder: 1,
  },
  {
    id: "gal-2",
    url: HOTEL_IMAGES.rooms.dobleIndividual1,
    caption: "Habitación Doble Individual con luz natural",
    category: "Habitaciones",
    aspect: "landscape",
    sortOrder: 2,
  },
  {
    id: "gal-3",
    url: HOTEL_IMAGES.experience.desayuno,
    caption: "Mesa de desayuno artesanal de estación",
    category: "Desayuno",
    aspect: "landscape",
    sortOrder: 3,
  },
  {
    id: "gal-4",
    url: HOTEL_IMAGES.experience.hallEstar,
    caption: "Hall de estar y recepción del hotel",
    category: "Espacios",
    aspect: "landscape",
    sortOrder: 4,
  },
  {
    id: "gal-5",
    url: HOTEL_IMAGES.rooms.triple1,
    caption: "Habitación Triple con cama matrimonial e individual",
    category: "Habitaciones",
    aspect: "landscape",
    sortOrder: 5,
  },
  {
    id: "gal-6",
    url: HOTEL_IMAGES.experience.recepcion,
    caption: "Vista del hall central y atención 24 hs",
    category: "Espacios",
    aspect: "landscape",
    sortOrder: 6,
  },
];

export const SEED_HOTEL_DATA: HotelData = {
  settings: SEED_SETTINGS,
  rooms: SEED_ROOMS,
  services: SEED_SERVICES,
  gallery: SEED_GALLERY,
  bentoSlides: BENTO_CAROUSEL_SLIDES,
};
