import React from "react";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileSpreadsheet, ShieldCheck, TrendingDown } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfferCard } from "@/components/OfferCard";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { buildWhatsAppUrl } from "@/lib/data";
import { fetchOffers } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Contabilidad Mensual PyME, F29 Sin Movimiento y Planificación Tributaria Chile",
  description:
    "Declaración F29 sin movimiento $10.000, contabilidad mensual PyME desde $20.000 y planificación tributaria legal para ahorrar impuestos y preparar tu Operación Renta en Chile.",
  alternates: { canonical: "/contabilidad" },
};

export const revalidate = 60;

export default async function ContabilidadPage() {
  const offers = await fetchOffers();
  const contabilidad = offers.filter((o) => o.categoria === "contabilidad");
  const tributaria = offers.find((o) => o.categoria === "tributaria");

  return (
    <>
      <BreadcrumbJsonLd label="Contabilidad y Tributaria" path="/contabilidad" />
      <PageBanner
        eyebrow="Contabilidad y Planificación Tributaria"
        title="Cumple con el SII y"
        highlight="paga solo los impuestos justos."
        description="Llevamos tu contabilidad mensual desde $10.000 (sin movimiento) y $20.000 (clientes pequeños), hasta planes PyME y estrategia tributaria para ahorrar impuestos legalmente."
        waMessage="Hola Impulso Crecer, necesito asesoría en contabilidad mensual o planificación tributaria."
        waLabel="Cotizar contabilidad por WhatsApp"
        breadcrumbLabel="Contabilidad y Tributaria"
      />

      <section className="py-16 bg-white">
        <div className="ic-container">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D] mb-8">
            Nuestros Planes de Contabilidad Mensual
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {contabilidad.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="planificacion"
        className="py-16 bg-[#F3F7FA] border-t border-[#E2E8EC] scroll-mt-20"
      >
        <div className="ic-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="ic-eyebrow">Estrategia Fiscal Legal</span>
            <h2 className="text-3xl font-extrabold text-[#0B3C5D]">
              Planificación Tributaria: deja de pagar impuestos de más.
            </h2>
            <p className="text-[#4B5862] leading-relaxed">
              No nos limitamos a declarar el F29. Analizamos la estructura de tu empresa para
              aprovechar los beneficios del régimen Pro-Pyme, respaldar gastos del giro, ajustar
              tu PPM y planificar retiros de socios antes de la Operación Renta (F22).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                {
                  icon: FileSpreadsheet,
                  title: "Diagnóstico SII",
                  desc: "Radiografía real de tu RCV, F29, deudas y observaciones.",
                },
                {
                  icon: TrendingDown,
                  title: "Ahorro Legal",
                  desc: "Revisión de régimen tributario y gastos aceptados.",
                },
                {
                  icon: ShieldCheck,
                  title: "Renta sin Sustos",
                  desc: "Proyección previa a abril para evitar cobros inesperados.",
                },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.title} className="bg-white rounded-xl p-4 border border-[#E2E8EC]">
                    <Icon className="w-5 h-5 text-[#F26722] mb-2" />
                    <h3 className="font-bold text-sm text-[#0B3C5D]">{b.title}</h3>
                    <p className="text-xs text-[#64717A] mt-1">{b.desc}</p>
                  </div>
                );
              })}
            </div>
            <ul className="space-y-2 text-sm text-[#2E3532] pt-2">
              {[
                "Diagnóstico Tributario Express: $49.000 (abonable si contratas plan anual).",
                "Planificación Tributaria Integral para PyMEs y socios: Desde $159.000.",
                "Regularización de F29 atrasados y rectificatorias ante el SII.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E9E5A] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <a
              href={buildWhatsAppUrl(
                "Hola Impulso Crecer, quiero agendar un Diagnóstico Tributario ($49.000) o Planificación Tributaria."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F26722] hover:bg-[#D9551A] text-white font-bold text-sm transition-colors"
            >
              <span>Solicitar Diagnóstico Tributario</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5">
            {tributaria && <OfferCard offer={tributaria} image="/images/hero-tributaria.jpg" />}
          </div>
        </div>
      </section>
    </>
  );
}
