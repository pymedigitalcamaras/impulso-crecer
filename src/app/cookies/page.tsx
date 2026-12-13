import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Política de Cookies y Almacenamiento Local",
  description:
    "Detalle del uso de cookies y almacenamiento local en el sitio web de Impulso Crecer en Chile, en cumplimiento de la Ley N° 19.628 y Ley N° 21.719.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <>
      <BreadcrumbJsonLd label="Política de Cookies" path="/cookies" />
      <PageBanner
        eyebrow="Transparencia Digital"
        title="Política de Cookies y"
        highlight="Almacenamiento Local."
        description="Explicamos de forma simple qué información técnica se guarda en tu navegador al visitar Impulso Crecer y cómo puedes administrarla."
        breadcrumbLabel="Política de Cookies"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="ic-container max-w-4xl space-y-8 text-[15px] text-[#36454F] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">1. ¿Qué son las cookies?</h2>
            <p>
              Las cookies y el almacenamiento local son pequeños archivos que tu navegador guarda para
              recordar preferencias técnicas básicas (por ejemplo, tu decisión en el banner de privacidad)
              y garantizar una navegación segura y estable.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              2. ¿Qué tipos utiliza Impulso Crecer?
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Esenciales / Técnicas (activas):</strong> permiten recordar tus preferencias de
                privacidad y proteger el envío del formulario de contacto. No rastrean tu actividad en
                otros sitios web.
              </li>
              <li>
                <strong>Analíticas (opcionales):</strong> actualmente el sitio no instala rastreadores
                invasivos. Si en el futuro incorporamos medición agregada (como Google Analytics o Search
                Console), respetaremos las preferencias seleccionadas.
              </li>
              <li>
                <strong>Publicidad / Marketing:</strong> actualmente inactivas. No vendemos perfiles ni
                instalamos cookies publicitarias de terceros.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              3. Cómo administrar o eliminar cookies
            </h2>
            <p>
              Puedes borrar o bloquear las cookies y el almacenamiento local en cualquier momento desde la
              configuración de tu navegador (Chrome, Safari, Edge o Firefox). Para más información sobre
              el tratamiento de tus datos personales, revisa nuestra{" "}
              <Link href="/privacidad" className="text-[#0B3C5D] font-bold underline">
                Política de Privacidad
              </Link>{" "}
              o escríbenos a{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#0B3C5D] font-bold underline">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
