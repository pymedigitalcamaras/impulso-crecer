import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, FileCheck2, Globe2, Landmark } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfferCard } from "@/components/OfferCard";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { buildWhatsAppUrl } from "@/lib/data";
import { fetchOffers } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Asesoría de Inmigración Chile, Visas SERMIG y Trámites de Gobierno",
  description:
    "Acompañamiento para extranjeros en Chile: Residencia Temporal y Definitiva ante SERMIG, subsanaciones, RUT de Inversionista, creación de empresas para extranjeros y trámites públicos.",
  alternates: { canonical: "/inmigracion" },
};

export const revalidate = 60;

export default async function InmigracionPage() {
  const offers = await fetchOffers();
  const inmigracion = offers.find((o) => o.categoria === "inmigracion");

  return (
    <>
      <BreadcrumbJsonLd label="Inmigración y Gobierno" path="/inmigracion" />
      <PageBanner
        eyebrow="Extranjeros y Trámites Públicos en Chile"
        title="Asesoría en Inmigración y"
        highlight="Trámites de Gobierno."
        description="Acompañamiento real ante el Servicio Nacional de Migraciones (SERMIG), Registro Civil, SII y municipalidades. Te ayudamos a regularizarte y emprender legalmente en Chile."
        waMessage="Hola Impulso Crecer, necesito asesoría en trámites de inmigración (SERMIG) o trámites de gobierno en Chile."
        waLabel="Consultar mi trámite por WhatsApp"
        breadcrumbLabel="Inmigración y Gobierno"
      />

      <section className="py-16 bg-white">
        <div className="ic-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D]">
              ¿En qué trámites te acompañamos?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Globe2,
                  title: "Visas y Residencia SERMIG",
                  desc: "Postulación a Residencia Temporal (laboral, inversionista, vínculo), Residencia Definitiva y prórrogas.",
                },
                {
                  icon: FileCheck2,
                  title: "Subsanaciones y Revisión",
                  desc: "Revisión de antecedentes penales apostillados, cartas, contratos y respuesta a observaciones del SERMIG.",
                },
                {
                  icon: Building2,
                  title: "Empresas para Extranjeros",
                  desc: "Creación de SpA en Chile, RUT de Inversionista Extranjero, Inicio de Actividades en SII y contabilidad mensual.",
                },
                {
                  icon: Landmark,
                  title: "Trámites de Gobierno General",
                  desc: "Gestiones en Registro Civil, ClaveÚnica, SII, certificados, patentes municipales y trámites administrativos.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl bg-[#F3F7FA] border border-[#E2E8EC] p-5"
                  >
                    <Icon className="w-5 h-5 text-[#F26722] mb-2.5" />
                    <h3 className="font-extrabold text-[#0B3C5D] text-base">{card.title}</h3>
                    <p className="mt-1.5 text-sm text-[#4B5862] leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#0B3C5D] text-white rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-extrabold text-base">
                  ¿Tienes dudas antes de postular o crear tu empresa?
                </h3>
                <p className="text-xs text-slate-200 mt-1">
                  Revisa nuestras Guías y FAQ para extranjeros o escríbenos directo por WhatsApp.
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link
                  href="/guias"
                  className="px-4 py-2.5 rounded-lg border border-white/25 text-xs font-bold text-white hover:bg-white/10"
                >
                  Ver Guías/FAQ
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    "Hola Impulso Crecer, soy extranjero/a y necesito orientación para un trámite en Chile."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F26722] text-white text-xs font-bold"
                >
                  WhatsApp
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            {inmigracion && <OfferCard offer={inmigracion} image="/images/hero-inmigracion.jpg" />}
          </div>
        </div>
      </section>
    </>
  );
}
