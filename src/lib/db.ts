import { neon } from "@neondatabase/serverless";
import { SEED_HOTEL_DATA } from "@/data/hotelData";

export function getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
}

export function isNeonConfigured(): boolean {
  return Boolean(getDatabaseUrl());
}

export function getSql() {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error("DATABASE_URL no está configurada.");
  }
  return neon(url);
}

let schemaReadyPromise: Promise<void> | null = null;

export async function ensureSchemaAndSeed(): Promise<void> {
  if (!isNeonConfigured()) return;
  if (schemaReadyPromise) return schemaReadyPromise;

  schemaReadyPromise = (async () => {
    const sql = getSql();

    await sql`
      create table if not exists hotel_settings (
        id integer primary key default 1 check (id = 1),
        hotel_name text not null,
        tagline text not null,
        hero_image text not null,
        hero_title text not null,
        hero_subtitle text not null,
        address text not null,
        city text not null,
        country text not null,
        phone text not null,
        whatsapp_number text not null,
        email text not null,
        check_in_time text not null,
        check_out_time text not null,
        map_embed_url text not null,
        instagram_url text not null default '',
        currency text not null default 'ARS',
        show_rates_publicly boolean not null default true,
        updated_at timestamptz not null default now()
      )
    `;

    await sql`
      create table if not exists rooms (
        id text primary key,
        slug text unique not null,
        name text not null,
        category text not null,
        short_description text not null,
        description text not null,
        capacity integer not null default 2,
        area_sqm integer not null default 24,
        beds text not null,
        rate_per_night numeric(12, 2) not null default 0,
        currency text not null default 'ARS',
        show_rate boolean not null default true,
        featured_image text not null,
        gallery_images jsonb not null default '[]'::jsonb,
        amenities jsonb not null default '[]'::jsonb,
        available boolean not null default true,
        sort_order integer not null default 0,
        updated_at timestamptz not null default now()
      )
    `;

    await sql`
      create table if not exists services (
        id text primary key,
        title text not null,
        subtitle text not null,
        description text not null,
        image text not null,
        images jsonb not null default '[]'::jsonb,
        highlights jsonb not null default '[]'::jsonb,
        sort_order integer not null default 0
      )
    `;

    await sql`
      alter table services add column if not exists images jsonb not null default '[]'::jsonb
    `;

    await sql`
      create table if not exists gallery_photos (
        id text primary key,
        url text not null,
        caption text not null,
        category text not null default 'Espacios',
        aspect text not null default 'landscape',
        sort_order integer not null default 0
      )
    `;

    await sql`
      create table if not exists bento_slides (
        id text primary key,
        tag text not null,
        title text not null,
        description text not null,
        image text not null,
        images jsonb not null default '[]'::jsonb,
        sort_order integer not null default 0
      )
    `;

    await sql`
      alter table bento_slides add column if not exists images jsonb not null default '[]'::jsonb
    `;

    // Seed settings if empty
    const settingsCount = await sql`select count(*)::int as count from hotel_settings`;
    if (Number(settingsCount[0]?.count ?? 0) === 0) {
      const s = SEED_HOTEL_DATA.settings;
      await sql`
        insert into hotel_settings (
          id, hotel_name, tagline, hero_image, hero_title, hero_subtitle,
          address, city, country, phone, whatsapp_number, email,
          check_in_time, check_out_time, map_embed_url, instagram_url,
          currency, show_rates_publicly
        ) values (
          1, ${s.hotelName}, ${s.tagline}, ${s.heroImage}, ${s.heroTitle}, ${s.heroSubtitle},
          ${s.address}, ${s.city}, ${s.country}, ${s.phone}, ${s.whatsappNumber}, ${s.email},
          ${s.checkInTime}, ${s.checkOutTime}, ${s.mapEmbedUrl}, ${s.instagramUrl},
          ${s.currency}, ${s.showRatesPublicly}
        )
        on conflict (id) do nothing
      `;
    }

    // Seed rooms if empty
    const roomsCount = await sql`select count(*)::int as count from rooms`;
    if (Number(roomsCount[0]?.count ?? 0) === 0) {
      for (const r of SEED_HOTEL_DATA.rooms) {
        await sql`
          insert into rooms (
            id, slug, name, category, short_description, description,
            capacity, area_sqm, beds, rate_per_night, currency, show_rate,
            featured_image, gallery_images, amenities, available, sort_order
          ) values (
            ${r.id}, ${r.slug}, ${r.name}, ${r.category}, ${r.shortDescription}, ${r.description},
            ${r.capacity}, ${r.areaSqm}, ${r.beds}, ${r.ratePerNight}, ${r.currency}, ${r.showRate},
            ${r.featuredImage}, ${JSON.stringify(r.galleryImages)}::jsonb, ${JSON.stringify(r.amenities)}::jsonb,
            ${r.available}, ${r.sortOrder}
          )
          on conflict (id) do nothing
        `;
      }
    }

    // Seed services if empty
    const servicesCount = await sql`select count(*)::int as count from services`;
    if (Number(servicesCount[0]?.count ?? 0) === 0) {
      for (const srv of SEED_HOTEL_DATA.services) {
        await sql`
          insert into services (id, title, subtitle, description, image, highlights, sort_order)
          values (
            ${srv.id}, ${srv.title}, ${srv.subtitle}, ${srv.description},
            ${srv.image}, ${JSON.stringify(srv.highlights)}::jsonb, ${srv.sortOrder}
          )
          on conflict (id) do nothing
        `;
      }
    }

    // Seed gallery if empty
    const galleryCount = await sql`select count(*)::int as count from gallery_photos`;
    if (Number(galleryCount[0]?.count ?? 0) === 0) {
      for (const g of SEED_HOTEL_DATA.gallery) {
        await sql`
          insert into gallery_photos (id, url, caption, category, aspect, sort_order)
          values (${g.id}, ${g.url}, ${g.caption}, ${g.category}, ${g.aspect}, ${g.sortOrder})
          on conflict (id) do nothing
        `;
      }
    }

    // Seed bento_slides if empty
    const slidesCount = await sql`select count(*)::int as count from bento_slides`;
    if (Number(slidesCount[0]?.count ?? 0) === 0) {
      for (const sl of SEED_HOTEL_DATA.bentoSlides ?? []) {
        await sql`
          insert into bento_slides (id, tag, title, description, image, sort_order)
          values (${sl.id}, ${sl.tag}, ${sl.title}, ${sl.description}, ${sl.image}, ${sl.sortOrder})
          on conflict (id) do nothing
        `;
      }
    }
  })().catch((err) => {
    schemaReadyPromise = null;
    throw err;
  });

  return schemaReadyPromise;
}
