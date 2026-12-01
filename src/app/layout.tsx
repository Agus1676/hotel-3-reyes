import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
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
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hotel3reyes.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HOTEL 3 REYES | Hotelería Boutique",
    template: "%s | HOTEL 3 REYES",
  },
  description:
    "Hotel 3 Reyes: habitaciones luminosas, desayuno artesanal y atención personalizada. Reservá directo sin intermediarios.",
  keywords: [
    "Hotel 3 Reyes",
    "hotel boutique",
    "alojamiento",
    "suites",
    "reservas directas",
    "hospitalidad",
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "HOTEL 3 REYES",
    title: "HOTEL 3 REYES | Hotelería Boutique",
    description:
      "Arquitectura sobria, habitaciones amplias y desayuno artesanal. Consultá disponibilidad y reservá directo.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 1067,
        alt: "Fachada y recepción de Hotel 3 Reyes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HOTEL 3 REYES | Hotelería Boutique",
    description:
      "Arquitectura sobria, habitaciones amplias y desayuno artesanal. Reservá directo.",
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
      <body className="min-h-screen bg-[#F9F8F6] text-[#1A1918] overflow-x-hidden flex flex-col">
        {children}
      </body>
    </html>
  );
}
