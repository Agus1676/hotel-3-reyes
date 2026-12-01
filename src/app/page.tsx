import { HomeClient } from "@/components/HomeClient";
import { SEED_HOTEL_DATA } from "@/lib/seed-data";

export default function HomePage() {
  const { settings, rooms } = SEED_HOTEL_DATA;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hotel3reyes.vercel.app";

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
      { "@type": "LocationFeatureSpecification", name: "Estacionamiento cubierto", value: true },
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
      <HomeClient />
    </>
  );
}
