"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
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
  BentoSlide,
  GalleryPhoto,
  HotelSettings,
  Room,
  ServiceItem,
} from "@/types/hotel";

type AdminTab = "rooms" | "services" | "gallery" | "settings";

export function AdminDashboard() {
  const router = useRouter();
  const { data, mode, refresh } = useHotelData();
  const [activeTab, setActiveTab] = useState<AdminTab>("rooms");
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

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
  const [uploadingGallery, setUploadingGallery] = useState(false);

  // Settings form state (synced on edit)
  const [settingsDraft, setSettingsDraft] = useState<HotelSettings | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const currentSettings = settingsDraft ?? data.settings;

  const notify = (text: string, type: "ok" | "err" = "ok") => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // --- Rooms handlers ---
  const handleSaveRoom = async (room: Room) => {
    try {
      await dataService.upsertRoom(room);
      await refresh();
      notify(`Habitación "${room.name}" guardada en ${mode === "neon" ? "Neon Postgres" : "Local"}.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al guardar habitación.", "err");
      throw err;
    }
  };

  const handleDeleteRoom = async (room: Room) => {
    if (!window.confirm(`¿Eliminar "${room.name}"?`)) return;
    try {
      await dataService.deleteRoom(room.id);
      await refresh();
      notify(`Habitación "${room.name}" eliminada.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al eliminar habitación.", "err");
    }
  };

  const handleToggleRoomAvailable = async (room: Room) => {
    try {
      await dataService.upsertRoom({ ...room, available: !room.available });
      await refresh();
      notify(
        `${room.name}: ${!room.available ? "disponible" : "oculta del sitio"}.`
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al actualizar disponibilidad.", "err");
    }
  };

  // --- Services & Bento Slides handlers ---
  const handleUpdateService = async (service: ServiceItem) => {
    try {
      await dataService.upsertService(service);
      await refresh();
      notify(`Servicio "${service.title}" actualizado.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al guardar servicio.", "err");
    }
  };

  const handleSaveSlide = async (slide: BentoSlide) => {
    try {
      await dataService.upsertBentoSlide(slide);
      await refresh();
      notify(`Slide "${slide.title}" guardado en ${mode === "neon" ? "Neon Postgres" : "Local"}.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al guardar slide.", "err");
    }
  };

  const handleAddSlide = async () => {
    const slides = data.bentoSlides ?? [];
    const newSlide: BentoSlide = {
      id: `slide-${Date.now()}`,
      tag: "Destacado",
      title: "Nuevo espacio o servicio",
      description: "Descripción breve para el carrusel principal.",
      image: "/images/hall/hall-recepcion.jpg",
      sortOrder: slides.length + 1,
    };
    await handleSaveSlide(newSlide);
  };

  const handleDeleteSlide = async (slide: BentoSlide) => {
    if (!window.confirm(`¿Eliminar "${slide.title}" del carrusel?`)) return;
    try {
      await dataService.deleteBentoSlide(slide.id);
      await refresh();
      notify(`Slide "${slide.title}" eliminado.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al eliminar slide.", "err");
    }
  };

  // --- Gallery handlers ---
  const handleAddGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoUrl.trim()) return;
    try {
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
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al agregar foto.", "err");
    }
  };

  const handleUploadGalleryFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingGallery(true);
    try {
      const url = await dataService.uploadImage(file);
      setNewPhotoUrl(url);
      notify("Imagen lista. Hacé clic en Agregar para publicarla.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al procesar imagen.", "err");
    } finally {
      setUploadingGallery(false);
      e.target.value = "";
    }
  };

  const handleDeleteGalleryPhoto = async (photo: GalleryPhoto) => {
    try {
      await dataService.deleteGalleryPhoto(photo.id);
      await refresh();
      notify("Foto eliminada de la galería.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al eliminar foto.", "err");
    }
  };

  // --- Settings handlers ---
  const handleUploadHeroImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingHero(true);
    try {
      const url = await dataService.uploadImage(file);
      setSettingsDraft({ ...currentSettings, heroImage: url });
      notify("Foto principal cargada. Presioná Guardar configuración.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error al subir foto.", "err");
    } finally {
      setUploadingHero(false);
      e.target.value = "";
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await dataService.saveSettings(currentSettings);
      await refresh();
      setSettingsDraft(null);
      notify("Configuración guardada y publicada en la web.");
    } catch (err) {
      notify(
        err instanceof Error
          ? err.message
          : "No se pudo guardar la configuración.",
        "err"
      );
    } finally {
      setSavingSettings(false);
    }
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
              {mode === "neon" ? "Neon Postgres" : "Modo Local"}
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
            { id: "services" as const, label: "Experiencia y Servicios", icon: Sparkles },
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
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-sm text-xs uppercase tracking-[0.14em] flex items-center gap-2 shadow-lg ${
            toast.type === "err"
              ? "bg-[#991B1B] text-white"
              : "bg-[#1B2A41] text-[#F9F8F6]"
          }`}
        >
          {toast.type === "err" ? (
            <AlertCircle className="w-4 h-4" strokeWidth={1.5} />
          ) : (
            <Check className="w-4 h-4 text-[#EFECE6]" strokeWidth={1.5} />
          )}
          {toast.text}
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
                  Administrá categorías, precios por noche, orden de fotos y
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
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={room.featuredImage}
                      alt={room.name}
                      className="w-full h-full object-cover"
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
                        Editar / Fotos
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

        {/* TAB 2: EXPERIENCIA Y SERVICIOS */}
        {activeTab === "services" && (
          <div className="space-y-12">
            {/* Sub-section A: Carrusel Principal (Balneario, Peatonal, Piscina) */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DDD5]">
                <div>
                  <h1 className="font-serif text-3xl text-[#1A1918]">
                    Carrusel de Experiencia
                  </h1>
                  <p className="text-sm text-[#5C5852] mt-1">
                    Editá títulos, etiquetas, textos y subí fotos desde tu PC
                    para el carrusel principal (Balneario, Peatonal, Piscina).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddSlide}
                  className="min-h-[44px] px-5 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.15em] rounded-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  Agregar slide
                </button>
              </div>

              <div className="mt-6 space-y-6">
                {(data.bentoSlides ?? []).map((slide) => (
                  <BentoSlideEditorCard
                    key={slide.id}
                    slide={slide}
                    canDelete={(data.bentoSlides ?? []).length > 1}
                    onSave={handleSaveSlide}
                    onDelete={handleDeleteSlide}
                    onError={(msg) => notify(msg, "err")}
                  />
                ))}
              </div>
            </div>

            {/* Sub-section B: Tarjetas fijas de Servicios */}
            <div>
              <div className="pb-6 border-b border-[#E2DDD5]">
                <h2 className="font-serif text-3xl text-[#1A1918]">
                  Tarjetas de Servicios
                </h2>
                <p className="text-sm text-[#5C5852] mt-1">
                  Editá los textos y subí imágenes para Desayuno, Recepción y
                  Cocheras / Wi-Fi.
                </p>
              </div>

              <div className="mt-6 space-y-6">
                {data.services.map((service) => (
                  <ServiceEditorCard
                    key={service.id}
                    service={service}
                    onSave={handleUpdateService}
                    onError={(msg) => notify(msg, "err")}
                  />
                ))}
              </div>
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
                Subí fotos desde tu dispositivo o pegá una URL para agregarlas a
                la galería.
              </p>
            </div>

            <form
              onSubmit={handleAddGalleryPhoto}
              className="mt-8 bg-[#EFECE6] border border-[#E2DDD5] rounded-sm p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
            >
              <div className="lg:col-span-2">
                <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                  Subir foto o pegar URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="https://... o subí una foto →"
                    className="flex-1 min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                  />
                  <label className="min-h-[44px] px-3.5 border border-[#D8D1C6] bg-white hover:border-[#1A1918] text-xs uppercase tracking-[0.12em] rounded-sm inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                    <Upload className="w-4 h-4" strokeWidth={1.5} />
                    {uploadingGallery ? "..." : "Subir"}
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
                  placeholder="Descripción breve..."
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
                    <option value="Desayuno">Desayuno</option>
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
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-full object-cover"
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
                    Imagen principal (URL o subir archivo)
                  </label>
                  <div className="flex gap-2">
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
                      className="flex-1 min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
                    />
                    <label className="min-h-[44px] px-3.5 border border-[#D8D1C6] bg-white hover:border-[#1A1918] text-xs uppercase tracking-[0.12em] rounded-sm inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                      <Upload className="w-4 h-4" strokeWidth={1.5} />
                      {uploadingHero ? "..." : "Subir"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleUploadHeroImage}
                        className="hidden"
                      />
                    </label>
                  </div>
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
                  disabled={savingSettings}
                  className="min-h-[46px] px-7 bg-[#1B2A41] hover:bg-[#142033] disabled:opacity-60 text-[#F9F8F6] text-xs uppercase tracking-[0.16em] font-medium rounded-sm cursor-pointer"
                >
                  {savingSettings ? "Guardando..." : "Guardar configuración"}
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

function MultiImageEditor({
  images,
  onChange,
  onError,
}: {
  images: string[];
  onChange: (next: string[]) => void;
  onError: (msg: string) => void;
}) {
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  const remove = (idx: number) => {
    if (images.length <= 1) return;
    onChange(images.filter((_, i) => i !== idx));
  };

  const addUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    onChange(images.includes(trimmed) ? images : [...images, trimmed]);
    setUrlInput("");
  };

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const uploaded = await Promise.all(
        files.map((f) => dataService.uploadImage(f))
      );
      onChange([...images, ...uploaded]);
    } catch (err) {
      onError(err instanceof Error ? err.message : "No se pudo subir la imagen.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="space-y-2">
        {images.map((src, idx) => (
          <div
            key={`${src.slice(0, 32)}-${idx}`}
            className="bg-white border border-[#E2DDD5] rounded-sm p-2 flex items-center gap-2.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`Foto ${idx + 1}`}
              className="w-16 h-11 object-cover rounded-sm bg-[#EFECE6] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#8C6D46] font-medium">
                {idx === 0 ? "#1 Principal" : `#${idx + 1}`}
              </span>
              <p className="text-[11px] text-[#5C5852] truncate">{src}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => move(idx, -1)}
                disabled={idx === 0}
                aria-label="Subir foto"
                className="w-7 h-7 border border-[#E2DDD5] hover:border-[#1A1918] disabled:opacity-30 rounded-sm inline-flex items-center justify-center cursor-pointer"
              >
                <ArrowUp className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => move(idx, 1)}
                disabled={idx === images.length - 1}
                aria-label="Bajar foto"
                className="w-7 h-7 border border-[#E2DDD5] hover:border-[#1A1918] disabled:opacity-30 rounded-sm inline-flex items-center justify-center cursor-pointer"
              >
                <ArrowDown className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => remove(idx)}
                disabled={images.length <= 1}
                aria-label="Quitar foto"
                className="w-7 h-7 border border-[#E2DDD5] hover:border-[#991B1B] text-[#991B1B] disabled:opacity-30 rounded-sm inline-flex items-center justify-center cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-1.5">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Pegar URL..."
          className="flex-1 min-w-0 min-h-[38px] px-2.5 bg-white border border-[#E2DDD5] rounded-sm text-xs"
        />
        <button
          type="button"
          onClick={addUrl}
          className="min-h-[38px] px-2.5 border border-[#D8D1C6] bg-white hover:border-[#1A1918] text-[11px] uppercase rounded-sm inline-flex items-center gap-1 cursor-pointer shrink-0"
        >
          <Plus className="w-3 h-3" />
          URL
        </button>
        <label className="min-h-[38px] px-3 border border-[#D8D1C6] bg-white hover:border-[#1A1918] text-[11px] uppercase rounded-sm inline-flex items-center gap-1.5 cursor-pointer shrink-0">
          <Upload className="w-3.5 h-3.5" strokeWidth={1.5} />
          {uploading ? "..." : "Subir"}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
}

function BentoSlideEditorCard({
  slide,
  canDelete,
  onSave,
  onDelete,
  onError,
}: {
  slide: BentoSlide;
  canDelete: boolean;
  onSave: (slide: BentoSlide) => Promise<void>;
  onDelete: (slide: BentoSlide) => Promise<void>;
  onError: (msg: string) => void;
}) {
  const [tag, setTag] = useState(slide.tag);
  const [title, setTitle] = useState(slide.title);
  const [description, setDescription] = useState(slide.description);
  const [images, setImages] = useState<string[]>(() =>
    slide.images && slide.images.length > 0
      ? slide.images
      : slide.image
      ? [slide.image]
      : []
  );
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        ...slide,
        tag: tag.trim(),
        title: title.trim(),
        description: description.trim(),
        image: images[0] ?? slide.image,
        images,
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
      <div className="lg:col-span-5">
        <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-2">
          Fotos del slide ({images.length})
        </label>
        <MultiImageEditor
          images={images}
          onChange={setImages}
          onError={onError}
        />
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1">
              Etiqueta superior
            </label>
            <input
              type="text"
              required
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1">
              Título del slide
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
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

        <div className="flex justify-end gap-2">
          {canDelete && (
            <button
              type="button"
              onClick={() => onDelete(slide)}
              className="min-h-[44px] px-4 border border-[#D8D1C6] bg-white hover:border-[#991B1B] text-[#991B1B] text-xs uppercase tracking-[0.14em] rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              Eliminar
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className="min-h-[44px] px-5 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.14em] rounded-sm cursor-pointer"
          >
            {saving ? "Guardando..." : "Guardar slide"}
          </button>
        </div>
      </div>
    </form>
  );
}

function ServiceEditorCard({
  service,
  onSave,
  onError,
}: {
  service: ServiceItem;
  onSave: (service: ServiceItem) => Promise<void>;
  onError: (msg: string) => void;
}) {
  const [title, setTitle] = useState(service.title);
  const [subtitle, setSubtitle] = useState(service.subtitle);
  const [description, setDescription] = useState(service.description);
  const [images, setImages] = useState<string[]>(() =>
    service.images && service.images.length > 0
      ? service.images
      : service.image
      ? [service.image]
      : []
  );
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
        image: images[0] ?? service.image,
        images,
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
      <div className="lg:col-span-5">
        <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-2">
          Fotos del servicio ({images.length})
        </label>
        <MultiImageEditor
          images={images}
          onChange={setImages}
          onError={onError}
        />
      </div>

      <div className="lg:col-span-7 space-y-4">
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
