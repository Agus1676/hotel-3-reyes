"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Star, Trash2, Upload, X } from "lucide-react";
import { dataService } from "@/lib/data-service";
import { slugify } from "@/lib/format";
import type { Room } from "@/types/hotel";

interface RoomEditorModalProps {
  room: Room | null;
  currency: string;
  nextSortOrder: number;
  onSave: (room: Room) => Promise<void>;
  onClose: () => void;
}

function buildInitialPhotos(room: Room | null): string[] {
  if (!room) {
    return ["/images/rooms/matrimonial-1.jpg"];
  }
  const combined = [room.featuredImage, ...(room.galleryImages ?? [])].filter(
    Boolean
  );
  return Array.from(new Set(combined));
}

export function RoomEditorModal({
  room,
  currency,
  nextSortOrder,
  onSave,
  onClose,
}: RoomEditorModalProps) {
  const isNew = !room;
  const [name, setName] = useState(room?.name ?? "");
  const [slug, setSlug] = useState(room?.slug ?? "");
  const [category, setCategory] = useState(room?.category ?? "Superior");
  const [shortDescription, setShortDescription] = useState(
    room?.shortDescription ?? ""
  );
  const [description, setDescription] = useState(room?.description ?? "");
  const [capacity, setCapacity] = useState(room?.capacity ?? 2);
  const [areaSqm, setAreaSqm] = useState(room?.areaSqm ?? 28);
  const [beds, setBeds] = useState(room?.beds ?? "1 Cama Matrimonial");
  const [ratePerNight, setRatePerNight] = useState(room?.ratePerNight ?? 100000);
  const [showRate, setShowRate] = useState(room?.showRate ?? true);
  const [available, setAvailable] = useState(room?.available ?? true);
  const [photos, setPhotos] = useState<string[]>(() => buildInitialPhotos(room));
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [amenitiesText, setAmenitiesText] = useState(
    room?.amenities.join("\n") ??
      "Desayuno artesanal incluido\nWi-Fi de fibra óptica\nBaño privado completo"
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const movePhoto = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= photos.length) return;
    setPhotos((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const makeFeatured = (index: number) => {
    if (index <= 0 || index >= photos.length) return;
    setPhotos((prev) => {
      const next = [...prev];
      const [chosen] = next.splice(index, 1);
      return [chosen, ...next];
    });
  };

  const removePhoto = (index: number) => {
    if (photos.length <= 1) return;
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddUrl = () => {
    const url = newPhotoUrl.trim();
    if (!url) return;
    setPhotos((prev) => (prev.includes(url) ? prev : [...prev, url]));
    setNewPhotoUrl("");
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await dataService.uploadImage(file);
      setPhotos((prev) => [...prev, url]);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (photos.length === 0) return;
    setSaving(true);
    try {
      const finalSlug = slug.trim() || slugify(name) || `room-${Date.now()}`;
      const amenities = amenitiesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const nextRoom: Room = {
        id: room?.id ?? crypto.randomUUID(),
        slug: finalSlug,
        name: name.trim(),
        category: category.trim(),
        shortDescription: shortDescription.trim(),
        description: description.trim(),
        capacity: Number(capacity),
        areaSqm: Number(areaSqm),
        beds: beds.trim(),
        ratePerNight: Number(ratePerNight),
        currency: room?.currency ?? currency,
        showRate,
        featuredImage: photos[0],
        galleryImages: photos,
        amenities,
        available,
        sortOrder: room?.sortOrder ?? nextSortOrder,
      };
      await onSave(nextRoom);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A1918]/70 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#F9F8F6] border border-[#E2DDD5] rounded-sm w-full max-w-3xl max-h-[92vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-center justify-between pb-4 border-b border-[#E2DDD5]">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1918]">
            {isNew ? "Nueva habitación" : `Editar: ${room.name}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#5C5852] hover:text-[#1A1918] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                Nombre de la habitación
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (isNew) setSlug(slugify(e.target.value));
                }}
                className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                Categoría
              </label>
              <input
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                Slug (URL)
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                Camas
              </label>
              <input
                type="text"
                required
                value={beds}
                onChange={(e) => setBeds(e.target.value)}
                className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                Capacidad
              </label>
              <input
                type="number"
                min={1}
                max={10}
                required
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                Superficie (m²)
              </label>
              <input
                type="number"
                min={10}
                required
                value={areaSqm}
                onChange={(e) => setAreaSqm(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                Tarifa / noche ({currency})
              </label>
              <input
                type="number"
                min={0}
                required
                value={ratePerNight}
                onChange={(e) => setRatePerNight(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-sm text-[#1A1918] cursor-pointer">
              <input
                type="checkbox"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
                className="w-4 h-4 accent-[#1B2A41]"
              />
              Visible y disponible en el sitio
            </label>

            <label className="inline-flex items-center gap-2 text-sm text-[#1A1918] cursor-pointer">
              <input
                type="checkbox"
                checked={showRate}
                onChange={(e) => setShowRate(e.target.checked)}
                className="w-4 h-4 accent-[#1B2A41]"
              />
              Mostrar tarifa públicamente
            </label>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
              Descripción corta (para tarjetas)
            </label>
            <textarea
              rows={2}
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full p-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
              Descripción completa
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
            />
          </div>

          {/* Interactive Photo Order Manager */}
          <div className="border border-[#E2DDD5] bg-[#EFECE6] rounded-sm p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#1A1918] font-semibold">
                  Orden de fotos ({photos.length})
                </p>
                <p className="text-xs text-[#5C5852]">
                  La foto #1 es la portada principal en la web. Usá las flechas
                  para reordenar.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {photos.map((photoUrl, idx) => (
                <div
                  key={`${photoUrl}-${idx}`}
                  className="bg-white border border-[#E2DDD5] rounded-sm p-2.5 flex items-center gap-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photoUrl}
                    alt={`Foto ${idx + 1}`}
                    className="w-20 h-14 object-cover rounded-sm bg-[#EFECE6] shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-sm font-medium ${
                          idx === 0
                            ? "bg-[#1B2A41] text-[#F9F8F6]"
                            : "bg-[#EFECE6] text-[#5C5852]"
                        }`}
                      >
                        {idx === 0 ? "#1 Portada" : `#${idx + 1}`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#5C5852] truncate">
                      {photoUrl}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {idx > 0 && (
                      <button
                        type="button"
                        onClick={() => makeFeatured(idx)}
                        title="Poner como portada (#1)"
                        className="min-w-[36px] min-h-[36px] px-2 border border-[#E2DDD5] hover:border-[#8C6D46] text-[#8C6D46] rounded-sm inline-flex items-center justify-center cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => movePhoto(idx, -1)}
                      disabled={idx === 0}
                      title="Subir"
                      aria-label="Subir foto"
                      className="min-w-[36px] min-h-[36px] border border-[#E2DDD5] hover:border-[#1A1918] disabled:opacity-35 rounded-sm inline-flex items-center justify-center cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => movePhoto(idx, 1)}
                      disabled={idx === photos.length - 1}
                      title="Bajar"
                      aria-label="Bajar foto"
                      className="min-w-[36px] min-h-[36px] border border-[#E2DDD5] hover:border-[#1A1918] disabled:opacity-35 rounded-sm inline-flex items-center justify-center cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      disabled={photos.length <= 1}
                      title="Quitar foto"
                      aria-label="Quitar foto"
                      className="min-w-[36px] min-h-[36px] border border-[#E2DDD5] hover:border-[#991B1B] text-[#991B1B] disabled:opacity-35 rounded-sm inline-flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add new photo by URL or Upload */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newPhotoUrl}
                onChange={(e) => setNewPhotoUrl(e.target.value)}
                placeholder="Pegar URL de foto (/images/rooms/... o https://...)"
                className="flex-1 min-h-[40px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-xs"
              />
              <button
                type="button"
                onClick={handleAddUrl}
                className="min-h-[40px] px-3.5 bg-white border border-[#E2DDD5] hover:border-[#1A1918] text-xs uppercase tracking-[0.12em] rounded-sm inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                Agregar URL
              </button>
              <label className="min-h-[40px] px-3.5 border border-[#E2DDD5] bg-white hover:border-[#1A1918] text-xs uppercase tracking-[0.12em] rounded-sm inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" strokeWidth={1.75} />
                {uploading ? "Subiendo..." : "Subir archivo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
              Comodidades (una por línea)
            </label>
            <textarea
              rows={4}
              value={amenitiesText}
              onChange={(e) => setAmenitiesText(e.target.value)}
              className="w-full p-3 bg-white border border-[#E2DDD5] rounded-sm text-xs"
            />
          </div>

          <div className="pt-4 border-t border-[#E2DDD5] flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 border border-[#E2DDD5] text-xs uppercase tracking-[0.14em] text-[#5C5852] rounded-sm cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] px-6 bg-[#1B2A41] hover:bg-[#142033] text-[#F9F8F6] text-xs uppercase tracking-[0.14em] font-medium rounded-sm cursor-pointer"
            >
              {saving ? "Guardando..." : "Guardar habitación"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
