import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Impulso Crecer | Contabilidad, Empresas, Marcas INAPI e Inmigración en Chile",
  description:
    "Asesoría contable mensual desde $10.000, planificación tributaria para ahorrar impuestos, creación de empresas, inscripción de marcas INAPI y trámites de gobierno e inmigración en Chile.",
  keywords: [
    "contabilidad chile",
    "declaracion sin movimiento",
    "planificacion tributaria pymes",
    "creacion de empresas chile",
    "inscripcion de marcas INAPI",
    "asesoria inmigracion chile",
    "SERMIG",
    "Impulso Crecer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-white text-[#131C2B] min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
