import type {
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

/**
 * Imágenes centralizadas de Hotel 3 Reyes (Necochea).
 * Reemplazar estas URLs por las fotografías reales del hotel cuando estén listas.
 */
export const HOTEL_IMAGES = {
  hero: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=85",
  rooms: {
    dobleEstandar:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80",
    tripleSuperior:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
    suiteFamiliar:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=80",
    suiteJardin:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
    bano: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
    detalle:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=80",
  },
  experience: {
    desayuno:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1400&q=80",
    recepcion:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80",
    costa:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    espacios:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
  },
};

export const NECOCHEA_DISTANCES: NecocheaDistance[] = [
  {
    place: "Peatonal Calle 83 (Centro Villa Díaz Vélez)",
    distance: "250 m",
    mode: "3 min a pie",
  },
  {
    place: "Playa y Balnearios de Av. 2",
    distance: "350 m",
    mode: "4 min a pie",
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

export const BENTO_EXPERIENCE: BentoFeature[] = [
  {
    id: "bento-desayuno",
    tag: "Cada mañana",
    title: "Desayuno artesanal de estación",
    description:
      "Panificados caseros, medialunas recién horneadas, frutas frescas, infusiones y café servido en nuestro salón luminoso de 07:30 a 10:30 hs.",
    image: HOTEL_IMAGES.experience.desayuno,
    spanClass: "md:col-span-7 md:row-span-2 min-h-[340px] md:min-h-[440px]",
  },
  {
    id: "bento-ubicacion",
    tag: "Villa Díaz Vélez",
    title: "A pasos del mar y del Parque Miguel Lillo",
    description:
      "Ubicación estratégica en Necochea: caminás tres cuadras hasta la playa y dos hasta la peatonal comercial.",
    image: HOTEL_IMAGES.experience.costa,
    spanClass: "md:col-span-5 min-h-[210px]",
  },
  {
    id: "bento-atencion",
    tag: "Recepción 24 hs",
    title: "Atención personalizada todo el año",
    description:
      "Equipo propio en recepción las 24 horas, guardaequipaje sin cargo y trato directo sin intermediarios.",
    image: HOTEL_IMAGES.experience.recepcion,
    spanClass: "md:col-span-5 min-h-[210px]",
  },
  {
    id: "bento-confort",
    tag: "Conectividad & Cocheras",
    title: "Estacionamiento privado y Wi-Fi de fibra óptica",
    description:
      "Cocheras cubiertas con reserva previa y conexión estable en todas las habitaciones para descansar o trabajar frente al mar.",
    image: HOTEL_IMAGES.experience.espacios,
    spanClass: "md:col-span-12 min-h-[240px]",
  },
];

export const SEED_SETTINGS: HotelSettings = {
  hotelName: "HOTEL 3 REYES",
  tagline: "Hotelería boutique costera en Villa Díaz Vélez, Necochea.",
  heroImage: HOTEL_IMAGES.hero,
  heroTitle: "Descanso frente al mar, con calma y calidez.",
  heroSubtitle:
    "Habitaciones luminosas a metros de la playa y del Parque Miguel Lillo. Desayuno artesanal y atención directa en Necochea.",
  address: "Calle 85 Nº 245, Villa Díaz Vélez",
  city: "Necochea, Buenos Aires",
  country: "Argentina",
  phone: "+54 2262 42-3900",
  whatsappNumber: "5492262423900",
  email: "reservas@hotel3reyesnecochea.com.ar",
  checkInTime: "14:00 hs",
  checkOutTime: "10:00 hs",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-58.7580%2C-38.5840%2C-58.7280%2C-38.5660&layer=mapnik",
  instagramUrl: "https://instagram.com",
  currency: "ARS",
  showRatesPublicly: true,
};

export const SEED_ROOMS: Room[] = [
  {
    id: "room-doble-estandar",
    slug: "doble-estandar",
    name: "Doble Estándar",
    category: "Para 2 personas",
    shortDescription:
      "Luminosa y serena, equipada con sommier Queen o dos camas Twin, ropa blanca de algodón y ventanales con blackout.",
    description:
      "Pensada para parejas o viajeros que buscan descanso real después de un día de playa o caminata por el parque. Incluye sommier de primera línea, escritorio auxiliar, climatización frío/calor y baño privado con amenities.",
    capacity: 2,
    areaSqm: 24,
    beds: "1 Sommier Queen o 2 Twin",
    ratePerNight: 88000,
    currency: "ARS",
    showRate: true,
    featuredImage: HOTEL_IMAGES.rooms.dobleEstandar,
    galleryImages: [
      HOTEL_IMAGES.rooms.dobleEstandar,
      HOTEL_IMAGES.rooms.bano,
      HOTEL_IMAGES.rooms.detalle,
    ],
    amenities: [
      "Desayuno artesanal incluido",
      "Wi-Fi de fibra óptica",
      "Aire acondicionado frío/calor",
      "Smart TV 43\"",
      "Caja de seguridad",
      "Secador de cabello",
    ],
    available: true,
    sortOrder: 1,
  },
  {
    id: "room-triple-superior",
    slug: "triple-superior",
    name: "Triple Superior",
    category: "Para 3 personas",
    shortDescription:
      "Mayor amplitud con distribución flexible, sector de estar y aislación acústica para disfrutar con comodidad.",
    description:
      "Ideal para estadías de tres huéspedes o parejas que prefieren más espacio. Combina una cama matrimonial King con una cama individual, frigobar, cafetera eléctrica y doble vidriado hermético.",
    capacity: 3,
    areaSqm: 34,
    beds: "1 King + 1 Individual",
    ratePerNight: 118000,
    currency: "ARS",
    showRate: true,
    featuredImage: HOTEL_IMAGES.rooms.tripleSuperior,
    galleryImages: [
      HOTEL_IMAGES.rooms.tripleSuperior,
      HOTEL_IMAGES.rooms.bano,
      HOTEL_IMAGES.rooms.detalle,
    ],
    amenities: [
      "Desayuno artesanal incluido",
      "Frigobar y pava eléctrica",
      "Doble vidriado hermético",
      "Wi-Fi de fibra óptica",
      "Smart TV 50\"",
      "Cochera sujeta a disponibilidad",
    ],
    available: true,
    sortOrder: 2,
  },
  {
    id: "room-suite-familiar",
    slug: "suite-familiar",
    name: "Suite Familiar",
    category: "Hasta 4 personas",
    shortDescription:
      "Dos ambientes conectados con dormitorio principal, estar independiente y balcón hacia la arboleda costera.",
    description:
      "Nuestra categoría más amplia para familias o grupos de hasta cuatro personas. Ofrece privacidad entre el dormitorio principal y el estar con dos camas individuales, vestidor amplio, bañera y cochera cubierta incluida.",
    capacity: 4,
    areaSqm: 48,
    beds: "1 King + 2 Individuales",
    ratePerNight: 156000,
    currency: "ARS",
    showRate: true,
    featuredImage: HOTEL_IMAGES.rooms.suiteFamiliar,
    galleryImages: [
      HOTEL_IMAGES.rooms.suiteFamiliar,
      HOTEL_IMAGES.rooms.suiteJardin,
      HOTEL_IMAGES.rooms.bano,
    ],
    amenities: [
      "Cochera cubierta incluida",
      "Dos ambientes conectados",
      "Balcón privado",
      "Desayuno artesanal incluido",
      "Frigobar y cafetera",
      "Bañera y ducha independiente",
    ],
    available: true,
    sortOrder: 3,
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
    caption: "Hall y galería principal con luz costera",
    category: "Espacios",
    aspect: "landscape",
    sortOrder: 1,
  },
  {
    id: "gal-2",
    url: HOTEL_IMAGES.rooms.dobleEstandar,
    caption: "Habitación Doble Estándar",
    category: "Habitaciones",
    aspect: "portrait",
    sortOrder: 2,
  },
  {
    id: "gal-3",
    url: HOTEL_IMAGES.experience.desayuno,
    caption: "Mesa de desayuno artesanal de cada mañana",
    category: "Desayuno",
    aspect: "square",
    sortOrder: 3,
  },
  {
    id: "gal-4",
    url: HOTEL_IMAGES.rooms.tripleSuperior,
    caption: "Suite Triple Superior con sector de estar",
    category: "Habitaciones",
    aspect: "landscape",
    sortOrder: 4,
  },
  {
    id: "gal-5",
    url: HOTEL_IMAGES.rooms.bano,
    caption: "Baños revestidos en piedra natural",
    category: "Habitaciones",
    aspect: "portrait",
    sortOrder: 5,
  },
  {
    id: "gal-6",
    url: HOTEL_IMAGES.experience.espacios,
    caption: "Patio y áreas de descanso al aire libre",
    category: "Espacios",
    aspect: "landscape",
    sortOrder: 6,
  },
  {
    id: "gal-7",
    url: HOTEL_IMAGES.rooms.suiteFamiliar,
    caption: "Suite Familiar para hasta cuatro huéspedes",
    category: "Habitaciones",
    aspect: "landscape",
    sortOrder: 7,
  },
  {
    id: "gal-8",
    url: HOTEL_IMAGES.experience.costa,
    caption: "Playas de Necochea a pocos minutos a pie",
    category: "Espacios",
    aspect: "square",
    sortOrder: 8,
  },
];

export const SEED_HOTEL_DATA: HotelData = {
  settings: SEED_SETTINGS,
  rooms: SEED_ROOMS,
  services: SEED_SERVICES,
  gallery: SEED_GALLERY,
};
