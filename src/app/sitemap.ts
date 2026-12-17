import type { MetadataRoute } from "next";
import { SEED_ROOMS } from "@/lib/seed-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tresreyeshotel.com.ar";

  const roomRoutes: MetadataRoute.Sitemap = SEED_ROOMS.map((room) => ({
    url: `${baseUrl}/habitaciones/${room.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...roomRoutes,
  ];
}
