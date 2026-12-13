import React from "react";
import { CheckCircle2, MessageCircle, ShieldCheck, TrendingDown, FileSpreadsheet } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfferCard } from "@/components/OfferCard";
import { buildWhatsAppUrl } from "@/lib/data";
import { fetchOffers } from "@/lib/supabase";

export const revalidate = 60;

export default async function ContabilidadPage() {
  const offers = await fetchOffers();
  const contabilidad = offers.filter((o) => o.categoria === "contabilidad");
  const tributaria = offers.find((o) => o.categoria === "tributaria");

  return (
    <>
      <PageBanner
        eyebrow="Contabilidad y Planificación Tributaria"
        title="Cumple con el SII y"
        highlight="paga solo los impuestos justos"
        description="Llevamos tu contabilidad mensual desde $10.000 (sin movimiento) y $20.000 (clientes pequeños), hasta planes PyME y estrategia tributaria para ahorrar impuestos legalmente."
        image="/images/hero-tributaria.jpg"
        waMessage="Hola Impulso Crecer, necesito asesoría en contabilidad mensual o planificación tributaria."
        waLabel="Cotizar contabilidad por WhatsApp"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1724] mb-8">
            Nuestros Planes de Contabilidad Mensual
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {contabilidad.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* Planificación Tributaria */}
      <section id="planificacion" className="py-16 bg-[#F6F4EF] border-t border-[#E3DDD1] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C9820B]">
              Estrategia Fiscal Legal
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F1724]">
              Planificación Tributaria: deja de pagar impuestos de más
            </h2>
            <p className="text-slate-600 leading-relaxed">
              No se trata solo de llenar el F29 cada mes. Analizamos la estructura de tu empresa para
              aprovechar beneficios del régimen Pro-Pyme, respaldar gastos del giro, ajustar tu PPM y
              planificar tus retiros de socios antes de la Operación Renta (F22).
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
                  <div key={b.title} className="bg-white rounded-xl p-4 border border-slate-200">
                    <Icon className="w-5 h-5 text-[#E8A020] mb-2" />
                    <h3 className="font-bold text-sm text-[#0F1724]">{b.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{b.desc}</p>
                  </div>
                );
              })}
            </div>
            <ul className="space-y-2 text-sm text-slate-700 pt-2">
              {[
                "Diagnóstico Tributario Express: $49.000 (abonable si contratas plan anual).",
                "Planificación Tributaria Integral para PyMEs y socios: Desde $159.000.",
                "Regularización de F29 atrasados y rectificatorias ante el SII.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F1724] hover:bg-[#E8A020] text-white hover:text-[#0B1220] font-extrabold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Solicitar Diagnóstico Tributario
            </a>
          </div>

          <div className="lg:col-span-5">
            {tributaria && <OfferCard offer={tributaria} dark />}
          </div>
        </div>
      </section>
    </>
  );
}
