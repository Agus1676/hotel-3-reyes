"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BedDouble,
  Check,
  Database,
  ExternalLink,
  ImageIcon,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { RoomEditorModal } from "@/components/admin/RoomEditorModal";
import { useHotelData } from "@/hooks/useHotelData";
import { dataService } from "@/lib/data-service";
import { formatCurrency } from "@/lib/format";
import type {
  GalleryPhoto,
  HotelSettings,
  Room,
  ServiceItem,
} from "@/types/hotel";

type AdminTab = "rooms" | "services" | "gallery" | "settings";

export function AdminDashboard() {
  const router = useRouter();
  const { data, refresh } = useHotelData();
  const [activeTab, setActiveTab] = useState<AdminTab>("rooms");
  const [statusMessage, setStatusMessage] = useState("");

  // Room Modal state
  const [editingRoom, setEditingRoom] = useState<Room | null | undefined>(
    undefined
  );

  // Gallery new photo state
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [newPhotoCaption, setNewPhotoCaption] = useState("");
  const [newPhotoCategory, setNewPhotoCategory] = useState("Espacios");
  const [newPhotoAspect, setNewPhotoAspect] = useState<
    "landscape" | "portrait" | "square"
  >("landscape");

  // Settings form state (synced on edit)
  const [settingsDraft, setSettingsDraft] = useState<HotelSettings | null>(null);
  const currentSettings = settingsDraft ?? data.settings;

  const mode = dataService.getMode();

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 3500);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // --- Rooms handlers ---
  const handleSaveRoom = async (room: Room) => {
    await dataService.upsertRoom(room);
    await refresh();
    notify(`Habitación "${room.name}" guardada.`);
  };

  const handleDeleteRoom = async (room: Room) => {
    if (!window.confirm(`¿Eliminar "${room.name}"?`)) return;
    await dataService.deleteRoom(room.id);
    await refresh();
    notify(`Habitación "${room.name}" eliminada.`);
  };

  const handleToggleRoomAvailable = async (room: Room) => {
    await dataService.upsertRoom({ ...room, available: !room.available });
    await refresh();
    notify(
      `${room.name}: ${!room.available ? "disponible" : "oculta del sitio"}.`
    );
  };

  // --- Services handlers ---
  const handleUpdateService = async (service: ServiceItem) => {
    await dataService.upsertService(service);
    await refresh();
    notify(`Servicio "${service.title}" actualizado.`);
  };

  // --- Gallery handlers ---
  const handleAddGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoUrl.trim()) return;
    const photo: GalleryPhoto = {
      id: crypto.randomUUID(),
      url: newPhotoUrl.trim(),
      caption: newPhotoCaption.trim() || "Hotel 3 Reyes",
      category: newPhotoCategory,
      aspect: newPhotoAspect,
      sortOrder: data.gallery.length + 1,
    };
    await dataService.upsertGalleryPhoto(photo);
    setNewPhotoUrl("");
    setNewPhotoCaption("");
    await refresh();
    notify("Foto agregada a la galería.");
  };

  const handleUploadGalleryFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await dataService.uploadImage(file);
    setNewPhotoUrl(url);
  };

  const handleDeleteGalleryPhoto = async (photo: GalleryPhoto) => {
    await dataService.deleteGalleryPhoto(photo.id);
    await refresh();
    notify("Foto eliminada de la galería.");
  };

  // --- Settings handlers ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await dataService.saveSettings(currentSettings);
    setSettingsDraft(null);
    await refresh();
    notify("Configuración general guardada.");
  };

  const handleResetLocal = async () => {
    if (
      !window.confirm(
        "¿Restaurar todos los datos iniciales de ejemplo en este navegador?"
      )
    )
      return;
    dataService.resetLocalData();
    setSettingsDraft(null);
    await refresh();
    notify("Datos iniciales restaurados.");
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1918]">
      {/* Top Admin Header */}
      <header className="bg-[#EFECE6] border-b border-[#E2DDD5]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.16em] uppercase">
              HOTEL 3 REYES
            </span>
            <span className="text-xs uppercase tracking-[0.14em] px-2.5 py-1 rounded-sm border border-[#D8D1C6] bg-[#F9F8F6] text-[#5C5852] inline-flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-[#8C6D46]" strokeWidth={1.5} />
              {mode === "supabase" ? "Supabase" : "Modo Local"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="min-h-[44px] px-4 border border-[#D8D1C6] bg-[#F9F8F6] hover:border-[#1A1918] text-xs uppercase tracking-[0.14em] rounded-sm inline-flex items-center gap-2"
            >
              Ver sitio
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[44px] px-4 border border-[#D8D1C6] bg-white hover:border-[#1A1918] text-xs uppercase tracking-[0.14em] text-[#5C5852] hover:text-[#1A1918] rounded-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
              Salir
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex overflow-x-auto gap-2 border-t border-[#E2DDD5]">
          {[
            { id: "rooms" as const, label: "Habitaciones", icon: BedDouble },
            { id: "services" as const, label: "Servicios", icon: Sparkles },
            { id: "gallery" as const, label: "Galería", icon: ImageIcon },
            { id: "settings" as const, label: "Configuración", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[48px] px-4 text-xs uppercase tracking-[0.15em] inline-flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? "border-[#1B2A41] text-[#1A1918] font-medium"
                    : "border-transparent text-[#5C5852] hover:text-[#1A1918]"
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Toast Notification */}
      {statusMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1B2A41] text-[#F9F8F6] px-4 py-3 rounded-sm text-xs uppercase tracking-[0.14em] flex items-center gap-2">
          <Check className="w-4 h-4 text-[#EFECE6]" strokeWidth={1.5} />
          {statusMessage}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        {/* TAB 1: HABITACIONES */}
        {activeTab === "rooms" && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DDD5]">
              <div>
                <h1 className="font-serif text-3xl text-[#1A1918]">
                  Habitaciones y Tarifas
                </h1>
                <p className="text-sm text-[#5C5852] mt-1">
                  Administrá categorías, precios por noche, comodidades y
                  visibilidad.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingRoom(null)}
                className="min-h-[44px] px-5 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.15em] rounded-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={1.5} />
                Nueva habitación
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.rooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-[#EFECE6] border border-[#E2DDD5] rounded-sm p-5 flex flex-col sm:flex-row gap-5"
                >
                  <div className="relative w-full sm:w-40 aspect-[4/3] shrink-0 overflow-hidden rounded-sm bg-[#E2DDD5]">
                    <Image
                      src={room.featuredImage}
                      alt={room.name}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] uppercase tracking-[0.16em] text-[#8C6D46]">
                            {room.category}
                          </span>
                          <h2 className="font-serif text-2xl text-[#1A1918]">
                            {room.name}
                          </h2>
                        </div>
                        <span
                          className={`text-[10px] uppercase tracking-[0.14em] px-2 py-1 rounded-sm ${
                            room.available
                              ? "bg-[#1B2A41] text-[#F9F8F6]"
                              : "bg-[#E2DDD5] text-[#5C5852]"
                          }`}
                        >
                          {room.available ? "Activa" : "Oculta"}
                        </span>
                      </div>

                      <p className="mt-2 text-xs text-[#5C5852]">
                        {room.areaSqm} m² · Hasta {room.capacity} huéspedes ·{" "}
                        {room.beds}
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-[#1A1918]">
                        {formatCurrency(room.ratePerNight, room.currency)} / noche{" "}
                        {!room.showRate && (
                          <span className="text-xs font-normal text-[#5C5852]">
                            (tarifa oculta)
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#D8D1C6] flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingRoom(room)}
                        className="min-h-[40px] px-3 bg-white border border-[#D8D1C6] hover:border-[#1A1918] text-xs rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleRoomAvailable(room)}
                        className="min-h-[40px] px-3 bg-white border border-[#D8D1C6] hover:border-[#1A1918] text-xs rounded-sm cursor-pointer"
                      >
                        {room.available ? "Ocultar" : "Publicar"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRoom(room)}
                        aria-label={`Eliminar ${room.name}`}
                        className="min-h-[40px] px-3 bg-white border border-[#D8D1C6] hover:border-[#991B1B] text-[#991B1B] text-xs rounded-sm inline-flex items-center gap-1 cursor-pointer ml-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SERVICIOS */}
        {activeTab === "services" && (
          <div>
            <div className="pb-6 border-b border-[#E2DDD5]">
              <h1 className="font-serif text-3xl text-[#1A1918]">
                Servicios y Experiencia
              </h1>
              <p className="text-sm text-[#5C5852] mt-1">
                Editá los textos e imágenes de cada bloque editorial de servicios.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {data.services.map((service) => (
                <ServiceEditorCard
                  key={service.id}
                  service={service}
                  onSave={handleUpdateService}
                />
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GALERÍA */}
        {activeTab === "gallery" && (
          <div>
            <div className="pb-6 border-b border-[#E2DDD5]">
              <h1 className="font-serif text-3xl text-[#1A1918]">
                Galería Fotográfica
              </h1>
              <p className="text-sm text-[#5C5852] mt-1">
                Agregá o quitá fotografías del recorrido visual.
              </p>
            </div>

            <form
              onSubmit={handleAddGalleryPhoto}
              className="mt-8 bg-[#EFECE6] border border-[#E2DDD5] rounded-sm p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
            >
              <div className="lg:col-span-2">
                <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                  URL de imagen o archivo
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                  <label className="min-h-[44px] px-3 border border-[#D8D1C6] bg-white hover:bg-[#F9F8F6] text-xs rounded-sm inline-flex items-center gap-1 cursor-pointer shrink-0">
                    <Upload className="w-4 h-4" strokeWidth={1.5} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadGalleryFile}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                  Epígrafe
                </label>
                <input
                  type="text"
                  value={newPhotoCaption}
                  onChange={(e) => setNewPhotoCaption(e.target.value)}
                  placeholder="Patio interno..."
                  className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Categoría
                  </label>
                  <select
                    value={newPhotoCategory}
                    onChange={(e) => setNewPhotoCategory(e.target.value)}
                    className="w-full min-h-[44px] px-2 bg-white border border-[#E2DDD5] rounded-sm text-xs"
                  >
                    <option value="Espacios">Espacios</option>
                    <option value="Habitaciones">Habitaciones</option>
                    <option value="Gastronomía">Gastronomía</option>
                    <option value="Arquitectura">Arquitectura</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Formato
                  </label>
                  <select
                    value={newPhotoAspect}
                    onChange={(e) =>
                      setNewPhotoAspect(
                        e.target.value as "landscape" | "portrait" | "square"
                      )
                    }
                    className="w-full min-h-[44px] px-2 bg-white border border-[#E2DDD5] rounded-sm text-xs"
                  >
                    <option value="landscape">Apaisada</option>
                    <option value="portrait">Vertical</option>
                    <option value="square">Cuadrada</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="min-h-[44px] px-5 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.14em] rounded-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={1.5} />
                Agregar
              </button>
            </form>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {data.gallery.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-[#EFECE6] border border-[#E2DDD5] rounded-sm overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#E2DDD5]">
                    <Image
                      src={photo.url}
                      alt={photo.caption}
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#8C6D46]">
                        {photo.category} · {photo.aspect}
                      </span>
                      <p className="mt-1 text-xs text-[#1A1918]">
                        {photo.caption}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGalleryPhoto(photo)}
                      className="min-h-[40px] w-full border border-[#D8D1C6] bg-white hover:border-[#991B1B] text-[#991B1B] text-xs rounded-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CONFIGURACIÓN */}
        {activeTab === "settings" && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DDD5]">
              <div>
                <h1 className="font-serif text-3xl text-[#1A1918]">
                  Configuración del Hotel
                </h1>
                <p className="text-sm text-[#5C5852] mt-1">
                  Datos de contacto, WhatsApp de reservas, portada y mapa.
                </p>
              </div>
              {mode === "local" && (
                <button
                  type="button"
                  onClick={handleResetLocal}
                  className="min-h-[44px] px-4 border border-[#E2DDD5] bg-white hover:border-[#1A1918] text-xs uppercase tracking-[0.14em] rounded-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Restaurar datos iniciales
                </button>
              )}
            </div>

            <form
              onSubmit={handleSaveSettings}
              className="mt-8 bg-[#EFECE6] border border-[#E2DDD5] rounded-sm p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Nombre del hotel
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.hotelName}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        hotelName: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    WhatsApp (solo números con código país)
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.whatsappNumber}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        whatsappNumber: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Titular principal (Hero)
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.heroTitle}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        heroTitle: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Imagen principal (URL)
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.heroImage}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        heroImage: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                  Subtítulo (Hero)
                </label>
                <textarea
                  rows={2}
                  required
                  value={currentSettings.heroSubtitle}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...currentSettings,
                      heroSubtitle: e.target.value,
                    })
                  }
                  className="w-full p-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Dirección
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.address}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        address: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Ciudad
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.city}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        city: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    País
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.country}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        country: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Teléfono
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.phone}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        phone: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={currentSettings.email}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        email: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Check-in
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.checkInTime}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        checkInTime: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                    Check-out
                  </label>
                  <input
                    type="text"
                    required
                    value={currentSettings.checkOutTime}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...currentSettings,
                        checkOutTime: e.target.value,
                      })
                    }
                    className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                  URL de mapa embebido (iframe src)
                </label>
                <input
                  type="url"
                  required
                  value={currentSettings.mapEmbedUrl}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...currentSettings,
                      mapEmbedUrl: e.target.value,
                    })
                  }
                  className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <input
                  id="show-rates-global"
                  type="checkbox"
                  checked={currentSettings.showRatesPublicly}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...currentSettings,
                      showRatesPublicly: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[#1B2A41]"
                />
                <label
                  htmlFor="show-rates-global"
                  className="text-sm text-[#1A1918] cursor-pointer"
                >
                  Mostrar tarifas por noche en el sitio público
                </label>
              </div>

              <div className="pt-4 border-t border-[#D8D1C6] flex justify-end">
                <button
                  type="submit"
                  className="min-h-[46px] px-7 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.16em] font-medium rounded-sm cursor-pointer"
                >
                  Guardar configuración
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {editingRoom !== undefined && (
        <RoomEditorModal
          room={editingRoom}
          currency={data.settings.currency}
          nextSortOrder={data.rooms.length + 1}
          onSave={handleSaveRoom}
          onClose={() => setEditingRoom(undefined)}
        />
      )}
    </div>
  );
}

function ServiceEditorCard({
  service,
  onSave,
}: {
  service: ServiceItem;
  onSave: (service: ServiceItem) => Promise<void>;
}) {
  const [title, setTitle] = useState(service.title);
  const [subtitle, setSubtitle] = useState(service.subtitle);
  const [description, setDescription] = useState(service.description);
  const [image, setImage] = useState(service.image);
  const [highlightsText, setHighlightsText] = useState(
    service.highlights.join("\n")
  );
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        ...service,
        title: title.trim(),
        subtitle: subtitle.trim(),
        description: description.trim(),
        image: image.trim(),
        highlights: highlightsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#EFECE6] border border-[#E2DDD5] rounded-sm p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      <div className="lg:col-span-4 space-y-3">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#E2DDD5]">
          <Image
            src={image}
            alt={title}
            fill
            sizes="400px"
            className="object-cover"
          />
        </div>
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="URL de imagen"
          className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-xs"
        />
      </div>

      <div className="lg:col-span-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1">
              Título
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1">
              Subtítulo
            </label>
            <input
              type="text"
              required
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1">
            Descripción
          </label>
          <textarea
            rows={2}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1">
            Puntos destacados (uno por línea)
          </label>
          <textarea
            rows={3}
            value={highlightsText}
            onChange={(e) => setHighlightsText(e.target.value)}
            className="w-full p-3 bg-white border border-[#E2DDD5] rounded-sm text-xs"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="min-h-[44px] px-5 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.14em] rounded-sm cursor-pointer"
          >
            {saving ? "Guardando..." : "Guardar servicio"}
          </button>
        </div>
      </div>
    </form>
  );
}
