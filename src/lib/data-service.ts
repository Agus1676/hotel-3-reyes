import { SEED_HOTEL_DATA } from "@/data/hotelData";
import type {
  BentoSlide,
  GalleryPhoto,
  HotelData,
  HotelSettings,
  Room,
  ServiceItem,
} from "@/types/hotel";

const STORAGE_KEY = "hotel_3_reyes_data_v2";
export const HOTEL_DATA_EVENT = "hotel-3-reyes-data-updated";

let detectedMode: "neon" | "local" = "local";
let modeChecked = false;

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
      services: Array.isArray(parsed.services)
        ? parsed.services
        : SEED_HOTEL_DATA.services,
      gallery: Array.isArray(parsed.gallery)
        ? parsed.gallery
        : SEED_HOTEL_DATA.gallery,
      bentoSlides: Array.isArray(parsed.bentoSlides)
        ? parsed.bentoSlides
        : SEED_HOTEL_DATA.bentoSlides,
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

async function apiRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || `Error ${res.status}`);
  }
  return (await res.json()) as T;
}

async function ensureMode(): Promise<"neon" | "local"> {
  if (modeChecked) return detectedMode;
  await dataService.getHotelData();
  return detectedMode;
}

export const dataService = {
  getMode(): "neon" | "local" {
    return detectedMode;
  },

  async getHotelData(): Promise<HotelData> {
    if (typeof window === "undefined") {
      return structuredClone(SEED_HOTEL_DATA);
    }

    try {
      const res = await fetch("/api/hotel-data", { cache: "no-store" });
      if (res.ok) {
        const payload = (await res.json()) as {
          mode: "neon" | "local";
          data: HotelData;
        };
        detectedMode = payload.mode;
        modeChecked = true;
        if (payload.mode === "neon") {
          return payload.data;
        }
      }
    } catch (error) {
      console.error("Error consultando /api/hotel-data:", error);
    }

    return readLocalData();
  },

  async getRoomBySlug(slug: string): Promise<Room | null> {
    const data = await this.getHotelData();
    return data.rooms.find((r) => r.slug === slug) ?? null;
  },

  async saveSettings(settings: HotelSettings): Promise<HotelSettings> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(settings),
      });
      emitDataUpdated();
      return settings;
    }

    const current = readLocalData();
    writeLocalData({ ...current, settings });
    return settings;
  },

  async upsertRoom(room: Room): Promise<Room> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest("/api/admin/rooms", {
        method: "POST",
        body: JSON.stringify(room),
      });
      emitDataUpdated();
      return room;
    }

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
  },

  async deleteRoom(id: string): Promise<void> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest(`/api/admin/rooms?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      emitDataUpdated();
      return;
    }

    const current = readLocalData();
    writeLocalData({
      ...current,
      rooms: current.rooms.filter((r) => r.id !== id),
    });
  },

  async upsertService(service: ServiceItem): Promise<ServiceItem> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest("/api/admin/services", {
        method: "POST",
        body: JSON.stringify(service),
      });
      emitDataUpdated();
      return service;
    }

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
  },

  async deleteService(id: string): Promise<void> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest(`/api/admin/services?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      emitDataUpdated();
      return;
    }

    const current = readLocalData();
    writeLocalData({
      ...current,
      services: current.services.filter((s) => s.id !== id),
    });
  },

  async upsertGalleryPhoto(photo: GalleryPhoto): Promise<GalleryPhoto> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest("/api/admin/gallery", {
        method: "POST",
        body: JSON.stringify(photo),
      });
      emitDataUpdated();
      return photo;
    }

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
  },

  async deleteGalleryPhoto(id: string): Promise<void> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest(`/api/admin/gallery?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      emitDataUpdated();
      return;
    }

    const current = readLocalData();
    writeLocalData({
      ...current,
      gallery: current.gallery.filter((g) => g.id !== id),
    });
  },

  async upsertBentoSlide(slide: BentoSlide): Promise<BentoSlide> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest("/api/admin/slides", {
        method: "POST",
        body: JSON.stringify(slide),
      });
      emitDataUpdated();
      return slide;
    }

    const current = readLocalData();
    const list = current.bentoSlides ?? [];
    const idx = list.findIndex((s) => s.id === slide.id);
    const nextSlides = [...list];
    if (idx >= 0) {
      nextSlides[idx] = slide;
    } else {
      nextSlides.push(slide);
    }
    nextSlides.sort((a, b) => a.sortOrder - b.sortOrder);
    writeLocalData({ ...current, bentoSlides: nextSlides });
    return slide;
  },

  async deleteBentoSlide(id: string): Promise<void> {
    const mode = await ensureMode();
    if (mode === "neon") {
      await apiRequest(`/api/admin/slides?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      emitDataUpdated();
      return;
    }

    const current = readLocalData();
    writeLocalData({
      ...current,
      bentoSlides: (current.bentoSlides ?? []).filter((s) => s.id !== id),
    });
  },

  async uploadImage(file: File): Promise<string> {
    // Resize/compress image in browser so large camera photos save fast & reliably in Postgres
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
      reader.onload = () => {
        const rawDataUrl = String(reader.result);
        const img = new window.Image();
        img.onerror = () => resolve(rawDataUrl);
        img.onload = () => {
          const maxDim = 1400;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(rawDataUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.84));
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  },

  resetLocalData(): HotelData {
    const fresh = structuredClone(SEED_HOTEL_DATA);
    writeLocalData(fresh);
    return fresh;
  },
};
