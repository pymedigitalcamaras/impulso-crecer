import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  CheckCircle2,
  Globe2,
  Landmark,
  MessageCircle,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { OfferCard } from "@/components/OfferCard";
import { InteractiveTools } from "@/components/InteractiveTools";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data";
import { fetchGuides, fetchOffers } from "@/lib/supabase";

export const revalidate = 60;

export default async function HomePage() {
  const [offers, guides] = await Promise.all([fetchOffers(), fetchGuides()]);

  const accountingOffers = offers.filter((o) => o.categoria === "contabilidad");
  const specializedOffers = offers.filter((o) => o.categoria !== "contabilidad");

  return (
    <>
      {/* 1. HERO SLIDER (NAE Style) */}
      <HeroSlider />

      {/* 2. TRUST / COVERAGE STRIP */}
      <section className="bg-[#F6F4EF] border-y border-[#E3DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-5 gap-4 text-xs sm:text-sm font-bold text-[#0F1724]">
          {[
            { icon: ShieldCheck, text: "Cumplimiento SII y F29" },
            { icon: Building2, text: "Empresas en un Día" },
            { icon: Award, text: "Registro de Marcas INAPI" },
            { icon: Scale, text: "Planificación Tributaria" },
            { icon: Globe2, text: "Trámites SERMIG y Gobierno" },
          ].map((badge) => {
            const Icon = badge.icon;
            return (
              <div key={badge.text} className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#0F1724] text-[#F5B43B] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="leading-tight">{badge.text}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PROTAGONISTA #1: PLANES DE CONTABILIDAD */}
      <section id="ofertas-contabilidad" className="py-16 sm:py-22 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#C9820B] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Contabilidad Mensual Escalable
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1724]">
                Parte desde $10.000 y crece sin cambiar de equipo
              </h2>
              <p className="mt-3 text-slate-600 text-base">
                Planes transparentes para sociedades sin movimiento, clientes pequeños y pymes consolidadas.
                Contrata en 1 clic por WhatsApp y nos encargamos del SII por ti.
              </p>
            </div>
            <Link
              href="/ofertas"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0F1724] hover:text-[#C9820B] shrink-0"
            >
              Ver todas las ofertas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {accountingOffers.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROTAGONISTA #2: EMPRESAS, MARCAS, TRIBUTARIA E INMIGRACIÓN */}
      <section className="py-16 sm:py-22 bg-navy-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#F5B43B] mb-2">
                <Landmark className="w-3.5 h-3.5" />
                Soluciones Integrales en Chile
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Empresas, Marcas INAPI, Ahorro Tributario e Inmigración
              </h2>
              <p className="mt-3 text-slate-300 text-base">
                Todo lo que necesitas para formalizar, proteger y hacer crecer tu negocio o regularizar
                tus trámites de gobierno en Chile en un solo lugar.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/empresas-y-marcas"
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white border border-white/15"
              >
                Empresas y Marcas →
              </Link>
              <Link
                href="/inmigracion"
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white border border-white/15"
              >
                Inmigración SERMIG →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {specializedOffers.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} dark />
            ))}
          </div>
        </div>
      </section>

      {/* 5. HERRAMIENTAS INTERACTIVAS (CALCULADORAS + COTIZADOR) */}
      <section className="py-16 sm:py-22 bg-[#F6F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#C9820B] mb-2">
              <Calculator className="w-3.5 h-3.5" />
              Herramientas Gratuitas en Línea
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1724]">
              Calcula tus números y descubre tu plan ideal
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Prueba nuestro cotizador rápido de contabilidad, calculadora de IVA (19%), boleta de
              honorarios (15,25%) y precio de venta con margen.
            </p>
          </div>

          <InteractiveTools />
        </div>
      </section>

      {/* 6. FACILIDAD DE CONTRATACIÓN EN 3 PASOS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C9820B]">
              Sin trámites eternos ni letra chica
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1724]">
              Contrátanos en 3 pasos simples
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Elige tu plan o escríbenos",
                desc: "Haz clic en el servicio que necesitas (contabilidad, crear empresa, registrar marca o trámite migratorio) y te atendemos directo por WhatsApp.",
              },
              {
                step: "02",
                title: "Diagnóstico claro en el día",
                desc: "Revisamos tu situación en SII, INAPI o SERMIG y confirmamos exactamente qué documentos se requieren y cuál es el valor total sin sorpresas.",
              },
              {
                step: "03",
                title: "Ejecución y respaldo continuo",
                desc: "Dejamos todo al día, te enviamos comprobantes mensuales o avances de tu trámite y cuentas con apoyo permanente cuando lo necesites.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#F6F4EF] border border-[#E3DDD1] p-7 relative"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0F1724] text-[#F5B43B] font-extrabold text-sm mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-extrabold text-[#0F1724]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GUÍAS Y FAQ (EXTRANJEROS, SII, EMPRESAS) */}
      <section className="py-16 sm:py-20 bg-[#F6F4EF] border-t border-[#E3DDD1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C9820B]">
                Guías y Preguntas Frecuentes
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F1724]">
                Dudas clave sobre SII, Empresas, Marcas e Inmigración
              </h2>
            </div>
            <Link
              href="/guias"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0F1724] hover:text-[#C9820B] shrink-0"
            >
              Ver todas las guías
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <FaqAccordion guides={guides} showControls={false} limit={5} />
        </div>
      </section>

      {/* 8. CONTACTO RÁPIDO Y CTA FINAL */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#C9820B]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Hablemos hoy mismo
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1724]">
              ¿Listo para ordenar tu empresa o avanzar con tu trámite?
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Déjanos tus datos o escríbenos directo por WhatsApp. Te respondemos con claridad,
              precios transparentes y un plan concreto para tu caso.
            </p>
            <div className="space-y-2.5 pt-2 text-sm">
              <div className="font-bold text-[#0F1724]">
                WhatsApp: <span className="text-[#C9820B]">{SITE_CONFIG.whatsappDisplay}</span>
              </div>
              <div className="font-bold text-[#0F1724]">
                Correo: <span className="text-slate-600">{SITE_CONFIG.email}</span>
              </div>
              <div className="text-xs text-slate-500">{SITE_CONFIG.schedule}</div>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Hola Impulso Crecer, quiero hablar con un asesor para contratar un servicio."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-extrabold text-sm shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Escribir por WhatsApp ahora
            </a>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
