import { HomeClient } from "@/components/HomeClient";
import { SEED_HOTEL_DATA } from "@/lib/seed-data";
import { isNeonConfigured } from "@/lib/db";
import { fetchHotelDataFromNeon } from "@/lib/db-queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialData = isNeonConfigured()
    ? await fetchHotelDataFromNeon().catch(() => SEED_HOTEL_DATA)
    : SEED_HOTEL_DATA;

  const { settings, rooms } = initialData;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tresreyeshotel.com.ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: settings.hotelName,
    description: settings.tagline,
    url: siteUrl,
    telephone: settings.phone,
    email: settings.email,
    image: settings.heroImage,
    checkinTime: settings.checkInTime,
    checkoutTime: settings.checkOutTime,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: settings.city,
      addressCountry: settings.country,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Desayuno artesanal", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi fibra óptica", value: true },
      { "@type": "LocationFeatureSpecification", name: "Recepción 24 horas", value: true },
    ],
    containsPlace: rooms.map((room) => ({
      "@type": "HotelRoom",
      name: room.name,
      description: room.shortDescription,
      occupancy: {
        "@type": "QuantitativeValue",
        maxValue: room.capacity,
      },
      floorSize: {
        "@type": "QuantitativeValue",
        value: room.areaSqm,
        unitCode: "MTK",
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient initialData={initialData} />
    </>
  );
}
