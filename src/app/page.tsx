import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  FileSpreadsheet,
  Globe2,
  Scale,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { OfferCard } from "@/components/OfferCard";
import { InteractiveTools } from "@/components/InteractiveTools";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { FaqJsonLd } from "@/components/JsonLd";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data";
import { fetchGuides, fetchOffers } from "@/lib/supabase";

export const revalidate = 60;

const SPECIALIZED_IMAGES: Record<string, string> = {
  "creacion-de-empresas": "/images/hero-empresas-marcas.jpg",
  "inscripcion-marcas-inapi": "/images/hero-empresas-marcas.jpg",
  "planificacion-tributaria": "/images/hero-tributaria.jpg",
  "inmigracion-gobierno": "/images/hero-inmigracion.jpg",
};

const QUICK_RIBBON = [
  {
    href: "#ofertas-contabilidad",
    icon: FileSpreadsheet,
    title: "Contabilidad",
    desc: "Desde $10.000 / mes",
  },
  {
    href: "/contabilidad#planificacion",
    icon: Scale,
    title: "Ahorro Tributario",
    desc: "Diagnóstico SII $49.000",
  },
  {
    href: "/empresas-y-marcas",
    icon: Building2,
    title: "Crear Empresa",
    desc: "SpA / EIRL desde $69.900",
  },
  {
    href: "/empresas-y-marcas#inapi",
    icon: Award,
    title: "Inscribir Marca",
    desc: "INAPI · $189.000 hon.",
  },
  {
    href: "/inmigracion",
    icon: Globe2,
    title: "Inmigración y Gobierno",
    desc: "SERMIG · Registro Civil",
  },
];

export default async function HomePage() {
  const [offers, guides] = await Promise.all([fetchOffers(), fetchGuides()]);
  const accountingOffers = offers.filter((o) => o.categoria === "contabilidad");
  const specializedOffers = offers.filter((o) => o.categoria !== "contabilidad");

  return (
    <>
      <FaqJsonLd guides={guides} />
      {/* 1. HERO SLIDER COMPACTO — ALTURA EXACTA DE SENKO.CL */}
      <HeroSlider />

      {/* 2. CINTA DE 5 ACCESOS DIRECTOS (ESTILO SENKO.CL + EMPRENDE.CL) */}
      <section className="bg-white border-b border-[#E2E8EC] py-4">
        <div className="ic-container">
          <div className="ic-ribbon-scroll flex lg:grid lg:grid-cols-5 gap-3 overflow-x-auto pb-1 lg:pb-0">
            {QUICK_RIBBON.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl border border-[#E2E8EC] bg-[#F3F7FA]/70 hover:bg-white hover:border-[#0B3C5D] transition-all shrink-0 w-[210px] lg:w-auto"
                >
                  <span className="w-9 h-9 rounded-lg bg-white border border-[#E2E8EC] flex items-center justify-center text-[#D9551A] shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <strong className="block text-[13px] font-bold text-[#0B3C5D] truncate">
                      {item.title}
                    </strong>
                    <small className="block text-[11px] text-[#64717A] truncate">
                      {item.desc}
                    </small>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN PROTAGONISTA: PLANES DE CONTABILIDAD (FONDO BLANCO LIMPIO NAE) */}
      <section id="ofertas-contabilidad" className="bg-white py-16 md:py-20 scroll-mt-20">
        <div className="ic-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-11">
            <div className="lg:col-span-7">
              <span className="ic-eyebrow mb-3">Contabilidad Mensual en Chile</span>
              <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-tight text-[#0B3C5D] leading-[1.08]">
                Parte desde $10.000 y escala a medida que tu empresa crece.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[15px] text-[#4B5862] leading-relaxed">
                Declaraciones sin movimiento por $10.000, clientes pequeños desde $20.000 y planes
                completos de $50.000 y $100.000. Sin contratos complejos: elige y contrata por WhatsApp.
              </p>
              <Link
                href="/ofertas"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3C5D] hover:text-[#F26722]"
              >
                Ver catálogo completo de ofertas
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {accountingOffers.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN NAE ICE: CREACIÓN DE EMPRESAS, MARCAS INAPI, TRIBUTARIA E INMIGRACIÓN */}
      <section className="bg-[#F3F7FA] py-16 md:py-20 border-y border-[#E2E8EC]">
        <div className="ic-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-11">
            <div className="lg:col-span-7">
              <span className="ic-eyebrow mb-3">Formalización, Resguardo y Trámites</span>
              <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-tight text-[#0B3C5D] leading-[1.08]">
                Crea tu empresa, protege tu marca o resuelve tus trámites de gobierno.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] text-[#4B5862] leading-relaxed">
                Precios claros y acompañamiento directo ante el SII, Empresa en un Día, INAPI,
                SERMIG y Registro Civil, tanto para chilenos como para extranjeros.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {specializedOffers.map((offer) => (
              <OfferCard
                key={offer.slug}
                offer={offer}
                image={SPECIALIZED_IMAGES[offer.slug]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN BLANCA: HERRAMIENTAS INTERACTIVAS GRATUITAS */}
      <section className="bg-white py-16 md:py-20">
        <div className="ic-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10">
            <div className="lg:col-span-7">
              <span className="ic-eyebrow mb-3">Herramientas en Línea</span>
              <h2 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#0B3C5D] leading-[1.08]">
                Simula tu plan y calcula IVA, honorarios o margen al instante.
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                href="/herramientas"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3C5D] hover:text-[#F26722]"
              >
                <Calculator className="w-4 h-4 text-[#F26722]" />
                Abrir vista completa de herramientas
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <InteractiveTools />
        </div>
      </section>

      {/* 6. BANDA DE CONTRASTE AZUL PETRÓLEO (EXACTA A SECCIÓN 5 DE NAE PLATAFORMA) */}
      <section className="bg-gradient-to-br from-[#0B3C5D] to-[#072A42] text-white py-16 md:py-20">
        <div className="ic-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="ic-eyebrow ic-eyebrow-light">Cómo trabajamos</span>
            <h2 className="text-3xl sm:text-[38px] font-extrabold tracking-tight leading-[1.08]">
              Contrata fácil.<br />Sin trámites eternos.
            </h2>
            <p className="text-[15px] text-slate-200 leading-relaxed max-w-md">
              Sabemos que cuando tienes un negocio o un trámite urgente en Chile necesitas
              respuestas rápidas, valores claros y alguien que se haga cargo de verdad.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola Impulso Crecer, quiero asesoría directa para contratar un servicio."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F26722] hover:bg-[#D9551A] text-white font-bold text-sm transition-colors"
              >
                <span>Hablar ahora por WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
            {[
              {
                n: "01",
                t: "Nos escribes y evaluamos",
                d: "Eliges tu plan o servicio y revisamos tu situación real en SII, INAPI o SERMIG en el mismo día.",
              },
              {
                n: "02",
                t: "Presupuesto claro sin sorpresas",
                d: "Te confirmamos exactamente los honorarios, plazos y si existen tasas fiscales estatales aparte.",
              },
              {
                n: "03",
                t: "Ejecutamos por ti",
                d: "Declaramos tu F29, constituimos tu sociedad, ingresamos tu marca o presentamos tu expediente migratorio.",
              },
              {
                n: "04",
                t: "Acompañamiento continuo",
                d: "Recibes respaldo mensual y atención directa por WhatsApp para que nunca quedes sin respuesta.",
              },
            ].map((step, i) => (
              <article
                key={step.n}
                className={`py-7 border-b border-white/15 ${
                  i % 2 === 0 ? "sm:pr-8 sm:border-r sm:border-white/15" : "sm:pl-8"
                }`}
              >
                <span className="font-mono-label text-xs font-semibold text-[#FF9C66]">
                  {step.n}
                </span>
                <h3 className="text-lg font-bold mt-2 mb-2">{step.t}</h3>
                <p className="text-[13.5px] text-slate-300 leading-relaxed">{step.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SECCIÓN NAE ICE: GUÍAS Y PREGUNTAS FRECUENTES */}
      <section className="bg-[#F3F7FA] py-16 md:py-20 border-b border-[#E2E8EC]">
        <div className="ic-container max-w-4xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="ic-eyebrow mb-2.5">Guías y FAQ</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D]">
                Preguntas frecuentes sobre SII, Empresas, Marcas e Inmigración
              </h2>
            </div>
            <Link
              href="/guias"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B3C5D] hover:text-[#F26722] shrink-0"
            >
              Ver todas las guías
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <FaqAccordion guides={guides} showControls={false} limit={5} />
        </div>
      </section>

      {/* 8. CONTACTO DIRECTO (BLANCO LIMPIO) */}
      <section className="bg-white py-16 md:py-20">
        <div className="ic-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="ic-eyebrow">Contacto Directo</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B3C5D] leading-tight">
              ¿Listo para partir hoy con Impulso Crecer?
            </h2>
            <p className="text-[15px] text-[#4B5862] leading-relaxed">
              Déjanos tu consulta o escríbenos directo por WhatsApp. Te respondemos rápido con una
              propuesta clara para tu empresa o trámite.
            </p>

            <div className="border-t border-[#E2E8EC] pt-4 space-y-3 text-sm">
              <div>
                <span className="block text-xs font-semibold text-[#64717A]">WhatsApp Directo</span>
                <a
                  href={buildWhatsAppUrl("Hola Impulso Crecer, quiero cotizar un servicio.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-extrabold text-[#0B3C5D] hover:text-[#F26722]"
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </div>
              <div>
                <span className="block text-xs font-semibold text-[#64717A]">Correo Electrónico</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-[#2E3532] hover:text-[#0B3C5D]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="text-xs text-[#64717A]">{SITE_CONFIG.schedule}</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
