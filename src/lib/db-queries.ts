import { SEED_HOTEL_DATA } from "@/data/hotelData";
import { ensureSchemaAndSeed, getSql } from "@/lib/db";
import type {
  BentoSlide,
  GalleryPhoto,
  HotelData,
  HotelSettings,
  Room,
  ServiceItem,
} from "@/types/hotel";

function mapSettings(row: Record<string, unknown>): HotelSettings {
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

function mapRoom(row: Record<string, unknown>): Room {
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

function mapService(row: Record<string, unknown>): ServiceItem {
  const image = String(row.image ?? "");
  const rawImages = Array.isArray(row.images) ? (row.images as string[]) : [];
  const images = rawImages.length > 0 ? rawImages : image ? [image] : [];
  return {
    id: String(row.id),
    title: String(row.title),
    subtitle: String(row.subtitle ?? ""),
    description: String(row.description ?? ""),
    image: images[0] ?? image,
    images,
    highlights: Array.isArray(row.highlights) ? (row.highlights as string[]) : [],
    sortOrder: Number(row.sort_order ?? 0),
  };
}

function mapGallery(row: Record<string, unknown>): GalleryPhoto {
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

function mapSlide(row: Record<string, unknown>): BentoSlide {
  const image = String(row.image ?? "");
  const rawImages = Array.isArray(row.images) ? (row.images as string[]) : [];
  const images = rawImages.length > 0 ? rawImages : image ? [image] : [];
  return {
    id: String(row.id),
    tag: String(row.tag ?? ""),
    title: String(row.title ?? ""),
    description: String(row.description ?? ""),
    image: images[0] ?? image,
    images,
    sortOrder: Number(row.sort_order ?? 0),
  };
}

export async function fetchHotelDataFromNeon(): Promise<HotelData> {
  await ensureSchemaAndSeed();
  const sql = getSql();

  const [settingsRows, roomRows, serviceRows, galleryRows, slideRows] =
    await Promise.all([
      sql`select * from hotel_settings where id = 1`,
      sql`select * from rooms order by sort_order asc`,
      sql`select * from services order by sort_order asc`,
      sql`select * from gallery_photos order by sort_order asc`,
      sql`select * from bento_slides order by sort_order asc`,
    ]);

  return {
    settings: settingsRows[0]
      ? mapSettings(settingsRows[0] as Record<string, unknown>)
      : SEED_HOTEL_DATA.settings,
    rooms: roomRows.map((r) => mapRoom(r as Record<string, unknown>)),
    services: serviceRows.map((s) => mapService(s as Record<string, unknown>)),
    gallery: galleryRows.map((g) => mapGallery(g as Record<string, unknown>)),
    bentoSlides: slideRows.map((sl) => mapSlide(sl as Record<string, unknown>)),
  };
}

export async function saveSettingsToNeon(s: HotelSettings): Promise<HotelSettings> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  await sql`
    insert into hotel_settings (
      id, hotel_name, tagline, hero_image, hero_title, hero_subtitle,
      address, city, country, phone, whatsapp_number, email,
      check_in_time, check_out_time, map_embed_url, instagram_url,
      currency, show_rates_publicly, updated_at
    ) values (
      1, ${s.hotelName}, ${s.tagline}, ${s.heroImage}, ${s.heroTitle}, ${s.heroSubtitle},
      ${s.address}, ${s.city}, ${s.country}, ${s.phone}, ${s.whatsappNumber}, ${s.email},
      ${s.checkInTime}, ${s.checkOutTime}, ${s.mapEmbedUrl}, ${s.instagramUrl},
      ${s.currency}, ${s.showRatesPublicly}, now()
    )
    on conflict (id) do update set
      hotel_name = excluded.hotel_name,
      tagline = excluded.tagline,
      hero_image = excluded.hero_image,
      hero_title = excluded.hero_title,
      hero_subtitle = excluded.hero_subtitle,
      address = excluded.address,
      city = excluded.city,
      country = excluded.country,
      phone = excluded.phone,
      whatsapp_number = excluded.whatsapp_number,
      email = excluded.email,
      check_in_time = excluded.check_in_time,
      check_out_time = excluded.check_out_time,
      map_embed_url = excluded.map_embed_url,
      instagram_url = excluded.instagram_url,
      currency = excluded.currency,
      show_rates_publicly = excluded.show_rates_publicly,
      updated_at = now()
  `;
  return s;
}

export async function upsertRoomToNeon(r: Room): Promise<Room> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  await sql`
    insert into rooms (
      id, slug, name, category, short_description, description,
      capacity, area_sqm, beds, rate_per_night, currency, show_rate,
      featured_image, gallery_images, amenities, available, sort_order, updated_at
    ) values (
      ${r.id}, ${r.slug}, ${r.name}, ${r.category}, ${r.shortDescription}, ${r.description},
      ${r.capacity}, ${r.areaSqm}, ${r.beds}, ${r.ratePerNight}, ${r.currency}, ${r.showRate},
      ${r.featuredImage}, ${JSON.stringify(r.galleryImages)}::jsonb, ${JSON.stringify(r.amenities)}::jsonb,
      ${r.available}, ${r.sortOrder}, now()
    )
    on conflict (id) do update set
      slug = excluded.slug,
      name = excluded.name,
      category = excluded.category,
      short_description = excluded.short_description,
      description = excluded.description,
      capacity = excluded.capacity,
      area_sqm = excluded.area_sqm,
      beds = excluded.beds,
      rate_per_night = excluded.rate_per_night,
      currency = excluded.currency,
      show_rate = excluded.show_rate,
      featured_image = excluded.featured_image,
      gallery_images = excluded.gallery_images,
      amenities = excluded.amenities,
      available = excluded.available,
      sort_order = excluded.sort_order,
      updated_at = now()
  `;
  return r;
}

export async function deleteRoomFromNeon(id: string): Promise<void> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  await sql`delete from rooms where id = ${id}`;
}

export async function upsertServiceToNeon(srv: ServiceItem): Promise<ServiceItem> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  const images =
    srv.images && srv.images.length > 0
      ? srv.images
      : srv.image
      ? [srv.image]
      : [];
  const primaryImage = images[0] ?? srv.image;
  await sql`
    insert into services (id, title, subtitle, description, image, images, highlights, sort_order)
    values (
      ${srv.id}, ${srv.title}, ${srv.subtitle}, ${srv.description},
      ${primaryImage}, ${JSON.stringify(images)}::jsonb, ${JSON.stringify(srv.highlights)}::jsonb, ${srv.sortOrder}
    )
    on conflict (id) do update set
      title = excluded.title,
      subtitle = excluded.subtitle,
      description = excluded.description,
      image = excluded.image,
      images = excluded.images,
      highlights = excluded.highlights,
      sort_order = excluded.sort_order
  `;
  return { ...srv, image: primaryImage, images };
}

export async function deleteServiceFromNeon(id: string): Promise<void> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  await sql`delete from services where id = ${id}`;
}

export async function upsertGalleryToNeon(g: GalleryPhoto): Promise<GalleryPhoto> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  await sql`
    insert into gallery_photos (id, url, caption, category, aspect, sort_order)
    values (${g.id}, ${g.url}, ${g.caption}, ${g.category}, ${g.aspect}, ${g.sortOrder})
    on conflict (id) do update set
      url = excluded.url,
      caption = excluded.caption,
      category = excluded.category,
      aspect = excluded.aspect,
      sort_order = excluded.sort_order
  `;
  return g;
}

export async function deleteGalleryFromNeon(id: string): Promise<void> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  await sql`delete from gallery_photos where id = ${id}`;
}

export async function upsertSlideToNeon(sl: BentoSlide): Promise<BentoSlide> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  const images =
    sl.images && sl.images.length > 0
      ? sl.images
      : sl.image
      ? [sl.image]
      : [];
  const primaryImage = images[0] ?? sl.image;
  await sql`
    insert into bento_slides (id, tag, title, description, image, images, sort_order)
    values (${sl.id}, ${sl.tag}, ${sl.title}, ${sl.description}, ${primaryImage}, ${JSON.stringify(images)}::jsonb, ${sl.sortOrder})
    on conflict (id) do update set
      tag = excluded.tag,
      title = excluded.title,
      description = excluded.description,
      image = excluded.image,
      images = excluded.images,
      sort_order = excluded.sort_order
  `;
  return { ...sl, image: primaryImage, images };
}

export async function deleteSlideFromNeon(id: string): Promise<void> {
  await ensureSchemaAndSeed();
  const sql = getSql();
  await sql`delete from bento_slides where id = ${id}`;
}
