-- ============================================================================
-- HOTEL 3 REYES — Esquema de base de datos para Supabase (PostgreSQL + Storage)
-- Ejecutar en el SQL Editor de tu proyecto Supabase.
-- ============================================================================

-- 1. Extensiones
create extension if not exists "pgcrypto";

-- 2. Tabla de configuración general del hotel (registro único id = 1)
create table if not exists public.hotel_settings (
  id integer primary key default 1 check (id = 1),
  hotel_name text not null default 'HOTEL 3 REYES',
  tagline text not null default 'Hospitalidad boutique con calma y oficio.',
  hero_image text not null,
  hero_title text not null,
  hero_subtitle text not null,
  address text not null,
  city text not null,
  country text not null default 'Argentina',
  phone text not null,
  whatsapp_number text not null,
  email text not null,
  check_in_time text not null default '15:00 hs',
  check_out_time text not null default '11:00 hs',
  map_embed_url text not null,
  instagram_url text default '',
  currency text not null default 'ARS',
  show_rates_publicly boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 3. Tabla de habitaciones y suites
create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  short_description text not null,
  description text not null,
  capacity integer not null default 2,
  area_sqm integer not null default 28,
  beds text not null default '1 Cama Queen',
  rate_per_night numeric(12, 2) not null default 0,
  currency text not null default 'ARS',
  show_rate boolean not null default true,
  featured_image text not null,
  gallery_images jsonb not null default '[]'::jsonb,
  amenities jsonb not null default '[]'::jsonb,
  available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Tabla de servicios y experiencia
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null,
  description text not null,
  image text not null,
  highlights jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Tabla de galería fotográfica
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  caption text not null,
  category text not null default 'Espacios',
  aspect text not null default 'landscape' check (aspect in ('landscape', 'portrait', 'square')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 6. Row Level Security (RLS)
alter table public.hotel_settings enable row level security;
alter table public.rooms enable row level security;
alter table public.services enable row level security;
alter table public.gallery_photos enable row level security;

-- Lectura pública para el sitio web
create policy "Lectura pública hotel_settings" on public.hotel_settings
  for select using (true);

create policy "Lectura pública rooms" on public.rooms
  for select using (true);

create policy "Lectura pública services" on public.services
  for select using (true);

create policy "Lectura pública gallery_photos" on public.gallery_photos
  for select using (true);

-- Escritura habilitada para operaciones desde la app (protegida por /admin/login en Next.js;
-- para mayor seguridad en producción, podés restringir a service_role o usuarios autenticados).
create policy "Escritura hotel_settings" on public.hotel_settings
  for all using (true) with check (true);

create policy "Escritura rooms" on public.rooms
  for all using (true) with check (true);

create policy "Escritura services" on public.services
  for all using (true) with check (true);

create policy "Escritura gallery_photos" on public.gallery_photos
  for all using (true) with check (true);

-- 7. Bucket de Storage para fotografías del hotel
insert into storage.buckets (id, name, public)
values ('hotel-media', 'hotel-media', true)
on conflict (id) do nothing;

create policy "Acceso público lectura hotel-media" on storage.objects
  for select using (bucket_id = 'hotel-media');

create policy "Subida hotel-media" on storage.objects
  for insert with check (bucket_id = 'hotel-media');

create policy "Actualización hotel-media" on storage.objects
  for update using (bucket_id = 'hotel-media');

create policy "Eliminación hotel-media" on storage.objects
  for delete using (bucket_id = 'hotel-media');
