import { SEED_HOTEL_DATA } from "@/lib/seed-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import type {
  GalleryPhoto,
  HotelData,
  HotelSettings,
  Room,
  ServiceItem,
} from "@/types/hotel";

const STORAGE_KEY = "hotel_3_reyes_data_v1";
export const HOTEL_DATA_EVENT = "hotel-3-reyes-data-updated";

function emitDataUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(HOTEL_DATA_EVENT));
  }
}

function readLocalData(): HotelData {
  if (typeof window === "undefined") {
    return structuredClone(SEED_HOTEL_DATA);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_HOTEL_DATA));
      return structuredClone(SEED_HOTEL_DATA);
    }
    const parsed = JSON.parse(raw) as Partial<HotelData>;
    return {
      settings: { ...SEED_HOTEL_DATA.settings, ...(parsed.settings ?? {}) },
      rooms: Array.isArray(parsed.rooms) ? parsed.rooms : SEED_HOTEL_DATA.rooms,
      services: Array.isArray(parsed.services) ? parsed.services : SEED_HOTEL_DATA.services,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : SEED_HOTEL_DATA.gallery,
    };
  } catch {
    return structuredClone(SEED_HOTEL_DATA);
  }
}

function writeLocalData(data: HotelData): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  emitDataUpdated();
}

// --- Mappers between Supabase snake_case rows and TypeScript camelCase ---

function mapSettingsFromDb(row: Record<string, unknown>): HotelSettings {
  return {
    hotelName: String(row.hotel_name ?? SEED_HOTEL_DATA.settings.hotelName),
    tagline: String(row.tagline ?? SEED_HOTEL_DATA.settings.tagline),
    heroImage: String(row.hero_image ?? SEED_HOTEL_DATA.settings.heroImage),
    heroTitle: String(row.hero_title ?? SEED_HOTEL_DATA.settings.heroTitle),
    heroSubtitle: String(row.hero_subtitle ?? SEED_HOTEL_DATA.settings.heroSubtitle),
    address: String(row.address ?? SEED_HOTEL_DATA.settings.address),
    city: String(row.city ?? SEED_HOTEL_DATA.settings.city),
    country: String(row.country ?? SEED_HOTEL_DATA.settings.country),
    phone: String(row.phone ?? SEED_HOTEL_DATA.settings.phone),
    whatsappNumber: String(row.whatsapp_number ?? SEED_HOTEL_DATA.settings.whatsappNumber),
    email: String(row.email ?? SEED_HOTEL_DATA.settings.email),
    checkInTime: String(row.check_in_time ?? SEED_HOTEL_DATA.settings.checkInTime),
    checkOutTime: String(row.check_out_time ?? SEED_HOTEL_DATA.settings.checkOutTime),
    mapEmbedUrl: String(row.map_embed_url ?? SEED_HOTEL_DATA.settings.mapEmbedUrl),
    instagramUrl: String(row.instagram_url ?? SEED_HOTEL_DATA.settings.instagramUrl),
    currency: String(row.currency ?? SEED_HOTEL_DATA.settings.currency),
    showRatesPublicly: Boolean(
      row.show_rates_publicly ?? SEED_HOTEL_DATA.settings.showRatesPublicly
    ),
  };
}

function mapSettingsToDb(settings: HotelSettings) {
  return {
    id: 1,
    hotel_name: settings.hotelName,
    tagline: settings.tagline,
    hero_image: settings.heroImage,
    hero_title: settings.heroTitle,
    hero_subtitle: settings.heroSubtitle,
    address: settings.address,
    city: settings.city,
    country: settings.country,
    phone: settings.phone,
    whatsapp_number: settings.whatsappNumber,
    email: settings.email,
    check_in_time: settings.checkInTime,
    check_out_time: settings.checkOutTime,
    map_embed_url: settings.mapEmbedUrl,
    instagram_url: settings.instagramUrl,
    currency: settings.currency,
    show_rates_publicly: settings.showRatesPublicly,
    updated_at: new Date().toISOString(),
  };
}

function mapRoomFromDb(row: Record<string, unknown>): Room {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    category: String(row.category),
    shortDescription: String(row.short_description ?? ""),
    description: String(row.description ?? ""),
    capacity: Number(row.capacity ?? 2),
    areaSqm: Number(row.area_sqm ?? 24),
    beds: String(row.beds ?? ""),
    ratePerNight: Number(row.rate_per_night ?? 0),
    currency: String(row.currency ?? "ARS"),
    showRate: Boolean(row.show_rate ?? true),
    featuredImage: String(row.featured_image ?? ""),
    galleryImages: Array.isArray(row.gallery_images)
      ? (row.gallery_images as string[])
      : [],
    amenities: Array.isArray(row.amenities) ? (row.amenities as string[]) : [],
    available: Boolean(row.available ?? true),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapRoomToDb(room: Room) {
  return {
    id: room.id,
    slug: room.slug,
    name: room.name,
    category: room.category,
    short_description: room.shortDescription,
    description: room.description,
    capacity: room.capacity,
    area_sqm: room.areaSqm,
    beds: room.beds,
    rate_per_night: room.ratePerNight,
    currency: room.currency,
    show_rate: room.showRate,
    featured_image: room.featuredImage,
    gallery_images: room.galleryImages,
    amenities: room.amenities,
    available: room.available,
    sort_order: room.sortOrder,
    updated_at: new Date().toISOString(),
  };
}

function mapServiceFromDb(row: Record<string, unknown>): ServiceItem {
  return {
    id: String(row.id),
    title: String(row.title),
    subtitle: String(row.subtitle ?? ""),
    description: String(row.description ?? ""),
    image: String(row.image ?? ""),
    highlights: Array.isArray(row.highlights) ? (row.highlights as string[]) : [],
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapServiceToDb(service: ServiceItem) {
  return {
    id: service.id,
    title: service.title,
    subtitle: service.subtitle,
    description: service.description,
    image: service.image,
    highlights: service.highlights,
    sort_order: service.sortOrder,
  };
}

function mapGalleryFromDb(row: Record<string, unknown>): GalleryPhoto {
  const aspect = row.aspect;
  return {
    id: String(row.id),
    url: String(row.url),
    caption: String(row.caption ?? ""),
    category: String(row.category ?? "Espacios"),
    aspect:
      aspect === "portrait" || aspect === "square" || aspect === "landscape"
        ? aspect
        : "landscape",
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapGalleryToDb(photo: GalleryPhoto) {
  return {
    id: photo.id,
    url: photo.url,
    caption: photo.caption,
    category: photo.category,
    aspect: photo.aspect,
    sort_order: photo.sortOrder,
  };
}

// --- Public Data Service API ---

export const dataService = {
  getMode(): "supabase" | "local" {
    return isSupabaseConfigured ? "supabase" : "local";
  },

  async getHotelData(): Promise<HotelData> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return readLocalData();
    }

    try {
      const [settingsRes, roomsRes, servicesRes, galleryRes] = await Promise.all([
        supabase.from("hotel_settings").select("*").eq("id", 1).maybeSingle(),
        supabase.from("rooms").select("*").order("sort_order", { ascending: true }),
        supabase.from("services").select("*").order("sort_order", { ascending: true }),
        supabase
          .from("gallery_photos")
          .select("*")
          .order("sort_order", { ascending: true }),
      ]);

      return {
        settings: settingsRes.data
          ? mapSettingsFromDb(settingsRes.data as Record<string, unknown>)
          : SEED_HOTEL_DATA.settings,
        rooms:
          roomsRes.data && roomsRes.data.length > 0
            ? roomsRes.data.map((r) => mapRoomFromDb(r as Record<string, unknown>))
            : SEED_HOTEL_DATA.rooms,
        services:
          servicesRes.data && servicesRes.data.length > 0
            ? servicesRes.data.map((s) => mapServiceFromDb(s as Record<string, unknown>))
            : SEED_HOTEL_DATA.services,
        gallery:
          galleryRes.data && galleryRes.data.length > 0
            ? galleryRes.data.map((g) => mapGalleryFromDb(g as Record<string, unknown>))
            : SEED_HOTEL_DATA.gallery,
      };
    } catch (error) {
      console.error("Error leyendo Supabase, usando datos locales:", error);
      return readLocalData();
    }
  },

  async getRoomBySlug(slug: string): Promise<Room | null> {
    const data = await this.getHotelData();
    return data.rooms.find((r) => r.slug === slug) ?? null;
  },

  async saveSettings(settings: HotelSettings): Promise<HotelSettings> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const current = readLocalData();
      writeLocalData({ ...current, settings });
      return settings;
    }
    const { error } = await supabase
      .from("hotel_settings")
      .upsert(mapSettingsToDb(settings));
    if (error) throw new Error(error.message);
    emitDataUpdated();
    return settings;
  },

  async upsertRoom(room: Room): Promise<Room> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const current = readLocalData();
      const idx = current.rooms.findIndex((r) => r.id === room.id);
      const nextRooms = [...current.rooms];
      if (idx >= 0) {
        nextRooms[idx] = room;
      } else {
        nextRooms.push(room);
      }
      nextRooms.sort((a, b) => a.sortOrder - b.sortOrder);
      writeLocalData({ ...current, rooms: nextRooms });
      return room;
    }
    const { error } = await supabase.from("rooms").upsert(mapRoomToDb(room));
    if (error) throw new Error(error.message);
    emitDataUpdated();
    return room;
  },

  async deleteRoom(id: string): Promise<void> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const current = readLocalData();
      writeLocalData({
        ...current,
        rooms: current.rooms.filter((r) => r.id !== id),
      });
      return;
    }
    const { error } = await supabase.from("rooms").delete().eq("id", id);
    if (error) throw new Error(error.message);
    emitDataUpdated();
  },

  async upsertService(service: ServiceItem): Promise<ServiceItem> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const current = readLocalData();
      const idx = current.services.findIndex((s) => s.id === service.id);
      const nextServices = [...current.services];
      if (idx >= 0) {
        nextServices[idx] = service;
      } else {
        nextServices.push(service);
      }
      nextServices.sort((a, b) => a.sortOrder - b.sortOrder);
      writeLocalData({ ...current, services: nextServices });
      return service;
    }
    const { error } = await supabase.from("services").upsert(mapServiceToDb(service));
    if (error) throw new Error(error.message);
    emitDataUpdated();
    return service;
  },

  async deleteService(id: string): Promise<void> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const current = readLocalData();
      writeLocalData({
        ...current,
        services: current.services.filter((s) => s.id !== id),
      });
      return;
    }
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) throw new Error(error.message);
    emitDataUpdated();
  },

  async upsertGalleryPhoto(photo: GalleryPhoto): Promise<GalleryPhoto> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const current = readLocalData();
      const idx = current.gallery.findIndex((g) => g.id === photo.id);
      const nextGallery = [...current.gallery];
      if (idx >= 0) {
        nextGallery[idx] = photo;
      } else {
        nextGallery.push(photo);
      }
      nextGallery.sort((a, b) => a.sortOrder - b.sortOrder);
      writeLocalData({ ...current, gallery: nextGallery });
      return photo;
    }
    const { error } = await supabase
      .from("gallery_photos")
      .upsert(mapGalleryToDb(photo));
    if (error) throw new Error(error.message);
    emitDataUpdated();
    return photo;
  },

  async deleteGalleryPhoto(id: string): Promise<void> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const current = readLocalData();
      writeLocalData({
        ...current,
        gallery: current.gallery.filter((g) => g.id !== id),
      });
      return;
    }
    const { error } = await supabase.from("gallery_photos").delete().eq("id", id);
    if (error) throw new Error(error.message);
    emitDataUpdated();
  },

  async uploadImage(file: File): Promise<string> {
    const supabase = getSupabaseClient();
    if (supabase) {
      const ext = file.name.split(".").pop() || "jpg";
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage
        .from("hotel-media")
        .upload(fileName, file, { upsert: true });
      if (!error) {
        const { data } = supabase.storage.from("hotel-media").getPublicUrl(fileName);
        return data.publicUrl;
      }
    }

    // Fallback en modo local: Data URL (recomendado para imágenes livianas)
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
      reader.readAsDataURL(file);
    });
  },

  resetLocalData(): HotelData {
    const fresh = structuredClone(SEED_HOTEL_DATA);
    writeLocalData(fresh);
    return fresh;
  },
};
