export interface RoomVariant {
  id: string;
  label: string;
  description: string;
  images: string[];
}

export interface Room {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  capacity: number;
  areaSqm: number;
  beds: string;
  ratePerNight: number;
  currency: string;
  showRate: boolean;
  featuredImage: string;
  galleryImages: string[];
  variants?: RoomVariant[];
  amenities: string[];
  available: boolean;
  sortOrder: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  images?: string[];
  highlights: string[];
  sortOrder: number;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  category: string;
  aspect: "landscape" | "portrait" | "square";
  sortOrder: number;
}

export interface HotelSettings {
  hotelName: string;
  tagline: string;
  heroImage: string;
  heroTitle: string;
  heroSubtitle: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  checkInTime: string;
  checkOutTime: string;
  mapEmbedUrl: string;
  instagramUrl: string;
  currency: string;
  showRatesPublicly: boolean;
}

export interface BentoSlide {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  images?: string[];
  sortOrder: number;
}

export interface HotelData {
  settings: HotelSettings;
  rooms: Room[];
  services: ServiceItem[];
  gallery: GalleryPhoto[];
  bentoSlides?: BentoSlide[];
}

export interface BookingQuery {
  checkIn: string;
  checkOut: string;
  guests: number;
}
