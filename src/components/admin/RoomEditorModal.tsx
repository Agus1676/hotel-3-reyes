"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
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
  const [beds, setBeds] = useState(room?.beds ?? "1 Cama Queen");
  const [ratePerNight, setRatePerNight] = useState(room?.ratePerNight ?? 100000);
  const [showRate, setShowRate] = useState(room?.showRate ?? true);
  const [available, setAvailable] = useState(room?.available ?? true);
  const [featuredImage, setFeaturedImage] = useState(
    room?.featuredImage ??
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80"
  );
  const [galleryText, setGalleryText] = useState(
    room?.galleryImages.join("\n") ?? ""
  );
  const [amenitiesText, setAmenitiesText] = useState(
    room?.amenities.join("\n") ??
      "Desayuno artesanal incluido\nWi-Fi de fibra óptica\nClimatización individual"
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await dataService.uploadImage(file);
      setFeaturedImage(url);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const finalSlug = slug.trim() || slugify(name) || `room-${Date.now()}`;
      const galleryImages = galleryText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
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
        featuredImage: featuredImage.trim(),
        galleryImages:
          galleryImages.length > 0 ? galleryImages : [featuredImage.trim()],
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
      <div className="bg-[#F9F8F6] border border-[#E2DDD5] rounded-sm w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8">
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

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
              Foto principal (URL o subir archivo)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                className="flex-1 min-h-[44px] px-3 bg-white border border-[#E2DDD5] rounded-sm text-sm"
              />
              <label className="min-h-[44px] px-4 border border-[#E2DDD5] bg-[#EFECE6] hover:bg-[#E2DDD5] text-xs uppercase tracking-[0.12em] rounded-sm inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                <Upload className="w-4 h-4" strokeWidth={1.5} />
                {uploading ? "Subiendo..." : "Subir"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5C5852] mb-1.5">
                Galería de fotos (una URL por línea)
              </label>
              <textarea
                rows={4}
                value={galleryText}
                onChange={(e) => setGalleryText(e.target.value)}
                placeholder="https://..."
                className="w-full p-3 bg-white border border-[#E2DDD5] rounded-sm text-xs"
              />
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
