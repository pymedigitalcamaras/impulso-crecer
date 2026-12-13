import React from "react";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfferCard } from "@/components/OfferCard";
import { fetchOffers } from "@/lib/supabase";

export const revalidate = 60;

export default async function OfertasPage() {
  const offers = await fetchOffers();
  const contabilidad = offers.filter((o) => o.categoria === "contabilidad");
  const especializados = offers.filter((o) => o.categoria !== "contabilidad");

  return (
    <>
      <PageBanner
        eyebrow="Catálogo Completo de Ofertas"
        title="Planes claros para cada etapa de tu"
        highlight="negocio o trámite en Chile"
        description="Desde declaraciones sin movimiento por $10.000 hasta contabilidad completa, creación de empresas, inscripción de marcas ante INAPI, planificación tributaria e inmigración."
        image="/images/hero-contabilidad.jpg"
        waMessage="Hola Impulso Crecer, revisé su página de ofertas y quiero asesoría para elegir el mejor plan."
        waLabel="Ayúdame a elegir por WhatsApp"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C9820B]">
                Bloque 01 · Contabilidad Mensual
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0F1724]">
                Planes Contables Escalables ($10.000 a $100.000 / mes)
              </h2>
            </div>
            <Link
              href="/herramientas"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F6F4EF] border border-[#E3DDD1] text-xs font-extrabold text-[#0F1724] hover:border-[#E8A020]"
            >
              <Calculator className="w-4 h-4 text-[#C9820B]" />
              Usar Cotizador Rápido
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {contabilidad.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-navy-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#F5B43B]">
              Bloque 02 · Servicios Especializados
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold">
              Creación de Empresas, Marcas INAPI, Tributaria e Inmigración
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {especializados.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} dark />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
