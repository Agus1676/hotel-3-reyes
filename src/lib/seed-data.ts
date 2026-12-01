import type { GalleryPhoto, HotelData, HotelSettings, Room, ServiceItem } from "@/types/hotel";

export const SEED_SETTINGS: HotelSettings = {
  hotelName: "HOTEL 3 REYES",
  tagline: "Hospitalidad sobria, materiales nobles y atención directa.",
  heroImage:
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=85",
  heroTitle: "Un lugar pensado para descansar sin apuro.",
  heroSubtitle:
    "Habitaciones luminosas, desayuno casero de estación y trato cercano en el corazón de la ciudad.",
  address: "Av. Sarmiento 485",
  city: "Buenos Aires",
  country: "Argentina",
  phone: "+54 11 4820-3900",
  whatsappNumber: "5491148203900",
  email: "reservas@hotel3reyes.com.ar",
  checkInTime: "15:00 hs",
  checkOutTime: "11:00 hs",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-58.4015%2C-34.5955%2C-58.3815%2C-34.5815&layer=mapnik",
  instagramUrl: "https://instagram.com",
  currency: "ARS",
  showRatesPublicly: true,
};

export const SEED_ROOMS: Room[] = [
  {
    id: "room-clasica",
    slug: "habitacion-clasica",
    name: "Habitación Clásica",
    category: "Estándar",
    shortDescription:
      "Líneas simples, luz natural de mañana y todo lo necesario para estadías cortas o viajes de trabajo.",
    description:
      "Diseñada con pisos de roble, cortinas blackout y carpintería a medida. La Habitación Clásica prioriza el silencio y la comodidad: colchón de resortes ensacados, ropa de cama de algodón percal de 300 hilos y escritorio amplio con buena iluminación.",
    capacity: 2,
    areaSqm: 24,
    beds: "1 Cama Queen o 2 Twin",
    ratePerNight: 95000,
    currency: "ARS",
    showRate: true,
    featuredImage:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
    ],
    amenities: [
      "Desayuno artesanal incluido",
      "Wi-Fi de fibra óptica",
      "Climatización individual",
      "Ropa de cama 300 hilos",
      "Escritorio de trabajo",
      "Caja de seguridad",
      "Secador de pelo y amenities botánicos",
    ],
    available: true,
    sortOrder: 1,
  },
  {
    id: "room-superior",
    slug: "suite-superior",
    name: "Suite Superior",
    category: "Superior",
    shortDescription:
      "Mayor amplitud con sector de lectura junto al ventanal y baño revestido en piedra natural.",
    description:
      "Pensada para quienes buscan más espacio sin perder calidez. Cuenta con un estar integrado con sillón de lectura, minibar curado con productos locales, cafetera de cápsulas y ventanales con doble vidrio hermético para aislar el ruido urbano.",
    capacity: 3,
    areaSqm: 36,
    beds: "1 Cama King + Sofá cama",
    ratePerNight: 132000,
    currency: "ARS",
    showRate: true,
    featuredImage:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
    ],
    amenities: [
      "Desayuno artesanal incluido",
      "Cafetera espresso en la habitación",
      "Sector de lectura y estar",
      "Doble vidriado acústico",
      "Smart TV 50\" con Chromecast",
      "Batas de algodón y pantuflas",
      "Estacionamiento sujeto a disponibilidad",
    ],
    available: true,
    sortOrder: 2,
  },
  {
    id: "room-jardin",
    slug: "suite-jardin",
    name: "Suite Jardín",
    category: "Terraza Privada",
    shortDescription:
      "Salida directa a un patio privado con vegetación y mesa exterior para desayunar al aire libre.",
    description:
      "Ubicada en el contrafrente silencioso del hotel, la Suite Jardín ofrece una terraza privada rodeada de plantas nativas. Ideal para estadías prolongadas, con vestidor independiente, bañera profunda y ducha lluvia separada.",
    capacity: 2,
    areaSqm: 42,
    beds: "1 Cama King",
    ratePerNight: 158000,
    currency: "ARS",
    showRate: true,
    featuredImage:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
    ],
    amenities: [
      "Terraza privada con mobiliario",
      "Desayuno servido en la suite sin cargo",
      "Bañera y ducha lluvia independiente",
      "Vestidor amplio",
      "Wi-Fi de fibra óptica",
      "Minibar con selección regional",
      "Late check-out hasta las 13:00 hs",
    ],
    available: true,
    sortOrder: 3,
  },
  {
    id: "room-grand-suite",
    slug: "grand-suite-3-reyes",
    name: "Grand Suite 3 Reyes",
    category: "Insignia",
    shortDescription:
      "Nuestro espacio más amplio en el último piso: living separado, balcón corrido y vista abierta.",
    description:
      "En el nivel superior del edificio, la Grand Suite 3 Reyes combina dormitorio principal, living comedor independiente y balcón corrido. Terminaciones en madera lustrada, lino natural y cochera cubierta reservada incluida en la tarifa.",
    capacity: 4,
    areaSqm: 62,
    beds: "1 Cama King + 2 Individuales en estar",
    ratePerNight: 215000,
    currency: "ARS",
    showRate: true,
    featuredImage:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
    ],
    amenities: [
      "Cochera cubierta incluida",
      "Living comedor independiente",
      "Balcón corrido con vista abierta",
      "Desayuno artesanal en salón o suite",
      "Cafetera espresso y tetera",
      "Doble bacha y bañera profunda",
      "Atención prioritaria de conserjería",
    ],
    available: true,
    sortOrder: 4,
  },
];

export const SEED_SERVICES: ServiceItem[] = [
  {
    id: "srv-desayuno",
    title: "Desayuno de estación",
    subtitle: "Cada mañana de 07:00 a 10:30 hs",
    description:
      "Panificados de masa madre horneados en el día, medialunas de manteca, fruta fresca de estación, huevos preparados al momento y café de especialidad. También contamos con opciones sin TACC y vegetales bajo aviso.",
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1400&q=80",
    highlights: [
      "Incluido en todas las tarifas",
      "Café de especialidad y jugos naturales",
      "Servicio a la habitación disponible",
    ],
    sortOrder: 1,
  },
  {
    id: "srv-trabajo",
    title: "Conectividad y biblioteca",
    subtitle: "Para trabajar tranquilo o leer",
    description:
      "Conexión simétrica por fibra óptica en todo el edificio, mesas amplias en el salón biblioteca con tomas de corriente integradas y una selección curada de libros de arquitectura, fotografía y literatura rioplatense.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    highlights: [
      "Fibra óptica 500 Mbps en habitaciones y áreas comunes",
      "Salón biblioteca silencioso",
      "Impresiones y escaneo en recepción",
    ],
    sortOrder: 2,
  },
  {
    id: "srv-estacionamiento",
    title: "Cochera y traslados",
    subtitle: "Comodidad desde que llegás",
    description:
      "Contamos con cocheras cubiertas en el subsuelo del hotel con acceso directo por ascensor. Además, coordinamos traslados privados desde aeropuertos y terminales con choferes de confianza.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
    highlights: [
      "Cochera cubierta con vigilancia 24 hs",
      "Reserva previa recomendada",
      "Traslados in/out a pedido",
    ],
    sortOrder: 3,
  },
  {
    id: "srv-recepcion",
    title: "Recepción las 24 horas",
    subtitle: "Atención directa, sin bots",
    description:
      "Nuestro equipo está disponible en recepción durante todo el día y la noche para recibirte, guardar equipaje antes del check-in o después del check-out, y recomendarte restaurantes, teatros y recorridos reales del barrio.",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80",
    highlights: [
      "Check-in 15:00 hs / Check-out 11:00 hs",
      "Guardaequipaje sin costo",
      "Lavandería y tintorería en el día",
    ],
    sortOrder: 4,
  },
];

export const SEED_GALLERY: GalleryPhoto[] = [
  {
    id: "gal-1",
    url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
    caption: "Fachada e ingreso principal sobre Av. Sarmiento",
    category: "Arquitectura",
    aspect: "landscape",
    sortOrder: 1,
  },
  {
    id: "gal-2",
    url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    caption: "Luz de mañana en la Habitación Clásica",
    category: "Habitaciones",
    aspect: "portrait",
    sortOrder: 2,
  },
  {
    id: "gal-3",
    url: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1400&q=80",
    caption: "Mesa de desayuno con panificados caseros",
    category: "Gastronomía",
    aspect: "square",
    sortOrder: 3,
  },
  {
    id: "gal-4",
    url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    caption: "Detalles en piedra natural y grifería mate",
    category: "Habitaciones",
    aspect: "portrait",
    sortOrder: 4,
  },
  {
    id: "gal-5",
    url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=80",
    caption: "Grand Suite 3 Reyes, último piso",
    category: "Habitaciones",
    aspect: "landscape",
    sortOrder: 5,
  },
  {
    id: "gal-6",
    url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80",
    caption: "Patio interno y galería de descanso",
    category: "Espacios",
    aspect: "landscape",
    sortOrder: 6,
  },
  {
    id: "gal-7",
    url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    caption: "Textiles de lino y roble natural",
    category: "Habitaciones",
    aspect: "square",
    sortOrder: 7,
  },
  {
    id: "gal-8",
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    caption: "Salón biblioteca y espacio de lectura",
    category: "Espacios",
    aspect: "landscape",
    sortOrder: 8,
  },
];

export const SEED_HOTEL_DATA: HotelData = {
  settings: SEED_SETTINGS,
  rooms: SEED_ROOMS,
  services: SEED_SERVICES,
  gallery: SEED_GALLERY,
};
