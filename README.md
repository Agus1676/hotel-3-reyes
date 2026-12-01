# HOTEL 3 REYES — Sitio Web & Panel de Administración

Aplicación web editorial para **Hotel 3 Reyes**, construida con Next.js (App Router), TypeScript, Tailwind CSS y Lucide React, optimizada para desplegar en **GitHub + Vercel**.

## Características principales

- **Sitio público mobile-first**:
  - Navegación minimalista con menú móvil y barra inferior fija (`WhatsApp` + `Reservar`).
  - Hero editorial con barra de consulta rápida (ingreso, egreso, huéspedes) integrada con filtrado de habitaciones y WhatsApp.
  - Catálogo de habitaciones y suites con páginas individuales (`/habitaciones/[slug]`), galería interactiva y consulta directa por WhatsApp.
  - Sección de servicios en bloques editoriales alternados.
  - Galería fotográfica tipo masonry con filtros por categoría y visor Lightbox.
  - Ubicación con mapa embebido configurable y horarios de Check-in / Check-out.
  - SEO completo con Metadata API, OpenGraph, `sitemap.ts`, `robots.ts` y JSON-LD (`@type: "Hotel"`).
- **Panel de administración (`/admin`)**:
  - Protegido por `/admin/login` mediante `ADMIN_PASSWORD` y cookie firmada HTTP-only.
  - Gestión completa de **Habitaciones**, **Servicios**, **Galería** y **Configuración general**.
- **Capa de datos desacoplada (`src/lib/data-service.ts`)**:
  - Funciona de inmediato sin configuración usando datos iniciales realistas y `localStorage`.
  - Lista para conectar a **Supabase** (PostgreSQL + Storage) agregando `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).
Para acceder al panel administrativo: [http://localhost:3000/admin](http://localhost:3000/admin) (contraseña por defecto en local: `hotel3reyes2026` o la definida en `ADMIN_PASSWORD`).

## Despliegue en Vercel + Supabase

1. Subí este repositorio a **GitHub** e importalo en **Vercel**.
2. En tu proyecto de **Supabase**, ejecutá el script [`supabase/schema.sql`](supabase/schema.sql) en el **SQL Editor**.
3. Configurá las siguientes variables de entorno en **Vercel** (ver [`.env.example`](.env.example)):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `ADMIN_PASSWORD`
   - `ADMIN_SESSION_SECRET`
   - `NEXT_PUBLIC_SITE_URL`
