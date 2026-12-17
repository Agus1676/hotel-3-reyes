import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { HOTEL_IMAGES } from "@/data/hotelData";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tresreyeshotel.com.ar";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HOTEL 3 REYES | Hotel Boutique en Necochea",
    template: "%s | HOTEL 3 REYES Necochea",
  },
  description:
    "Hotel 3 Reyes en Villa Díaz Vélez, Necochea, Buenos Aires. A pasos de la peatonal y a 150 mts del mar, con balneario privado, piscina, desayuno artesanal y reserva directa.",
  keywords: [
    "Hotel 3 Reyes",
    "Hotel en Necochea",
    "Villa Díaz Vélez",
    "hotel boutique Necochea",
    "alojamiento Costa Atlántica",
    "Parque Miguel Lillo",
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "HOTEL 3 REYES",
    title: "HOTEL 3 REYES | Hotel Boutique en Necochea",
    description:
      "Descanso cerca del mar en Villa Díaz Vélez, Necochea. Consultá disponibilidad y reservá directo sin intermediarios.",
    images: [
      {
        url: HOTEL_IMAGES.hero,
        width: 1920,
        height: 1080,
        alt: "Hotel 3 Reyes en Necochea, Costa Atlántica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HOTEL 3 REYES | Hotel Boutique en Necochea",
    description:
      "Habitaciones luminosas a metros del mar y del Parque Miguel Lillo en Necochea.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#F6F4F0] text-[#1D1F21] overflow-x-hidden flex flex-col">
        {children}
      </body>
    </html>
  );
}
