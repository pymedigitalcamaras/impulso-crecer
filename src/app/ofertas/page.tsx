import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfferCard } from "@/components/OfferCard";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { fetchOffers } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Planes y Ofertas de Contabilidad en Chile desde $10.000",
  description:
    "Conoce los planes mensuales de Impulso Crecer: F29 sin movimiento $10.000, clientes pequeños $20.000, PyME $50.000, Empresa Pro $100.000, creación de empresas, marcas INAPI e inmigración.",
  alternates: { canonical: "/ofertas" },
};

export const revalidate = 60;

const SPECIALIZED_IMAGES: Record<string, string> = {
  "creacion-de-empresas": "/images/hero-empresas-marcas.jpg",
  "inscripcion-marcas-inapi": "/images/hero-empresas-marcas.jpg",
  "planificacion-tributaria": "/images/hero-tributaria.jpg",
  "inmigracion-gobierno": "/images/hero-inmigracion.jpg",
};

export default async function OfertasPage() {
  const offers = await fetchOffers();
  const contabilidad = offers.filter((o) => o.categoria === "contabilidad");
  const especializados = offers.filter((o) => o.categoria !== "contabilidad");

  return (
    <>
      <BreadcrumbJsonLd label="Ofertas y Planes" path="/ofertas" />
      <PageBanner
        eyebrow="Catálogo Completo de Ofertas"
        title="Planes claros para cada etapa de tu"
        highlight="negocio o trámite en Chile."
        description="Desde declaraciones sin movimiento por $10.000 hasta contabilidad completa, creación de empresas, inscripción de marcas INAPI, planificación tributaria e inmigración."
        waMessage="Hola Impulso Crecer, revisé su página de ofertas y quiero asesoría para elegir el mejor plan."
        waLabel="Ayúdame a elegir por WhatsApp"
        breadcrumbLabel="Ofertas y Planes"
      />

      <section className="py-16 bg-white">
        <div className="ic-container">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="ic-eyebrow mb-2">Bloque 01 · Contabilidad Mensual</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D]">
                Planes Contables Escalables ($10.000 a $100.000 / mes)
              </h2>
            </div>
            <Link
              href="/herramientas"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F3F7FA] border border-[#E2E8EC] text-xs font-bold text-[#0B3C5D] hover:border-[#0B3C5D]"
            >
              <Calculator className="w-4 h-4 text-[#F26722]" />
              Usar Cotizador Rápido
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {contabilidad.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F3F7FA] border-t border-[#E2E8EC]">
        <div className="ic-container">
          <div className="mb-10">
            <span className="ic-eyebrow mb-2">Bloque 02 · Servicios Especializados</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D]">
              Creación de Empresas, Marcas INAPI, Tributaria e Inmigración
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {especializados.map((offer) => (
              <OfferCard
                key={offer.slug}
                offer={offer}
                image={SPECIALIZED_IMAGES[offer.slug]}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
