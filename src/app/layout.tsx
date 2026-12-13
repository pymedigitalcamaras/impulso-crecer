import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CookieBanner } from "@/components/CookieBanner";
import { OrganizationJsonLd } from "@/components/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://impulso-crecer.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Impulso Crecer | Contabilidad desde $10.000, Empresas, Marcas INAPI e Inmigración en Chile",
    template: "%s | Impulso Crecer",
  },
  description:
    "Asesoría contable mensual en Chile desde $10.000 (F29 sin movimiento) y $20.000 pymes, planificación tributaria para ahorrar impuestos, creación de empresas, inscripción de marcas INAPI y trámites de gobierno e inmigración (SERMIG).",
  keywords: [
    "contabilidad mensual chile",
    "declaracion f29 sin movimiento chile",
    "contador pymes chile barato",
    "planificacion tributaria chile",
    "crear empresa en un dia chile",
    "inscripcion de marcas INAPI chile",
    "asesoria inmigracion chile SERMIG",
    "calculadora IVA chile 19",
    "calculadora boleta honorarios 15.25",
    "Impulso Crecer",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: SITE_URL,
    siteName: "Impulso Crecer",
    title: "Impulso Crecer | Contabilidad, Empresas, Marcas INAPI e Inmigración en Chile",
    description:
      "Contabilidad desde $10.000/mes, creación de empresas en Chile, registro de marcas INAPI, planificación tributaria y trámites SERMIG para extranjeros.",
    images: [
      {
        url: "/images/hero-contabilidad.jpg",
        width: 1200,
        height: 675,
        alt: "Impulso Crecer — Asesoría contable, financiera, empresas e inmigración en Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Impulso Crecer | Contabilidad, Empresas, Marcas INAPI e Inmigración en Chile",
    description:
      "Contabilidad desde $10.000/mes, creación de empresas, marcas INAPI, ahorro tributario y trámites de gobierno en Chile.",
    images: ["/images/hero-contabilidad.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <OrganizationJsonLd />
      </head>
      <body className="antialiased bg-white text-[#1B242C] min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <CookieBanner />
      </body>
    </html>
  );
}
