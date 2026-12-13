import React from "react";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfferCard } from "@/components/OfferCard";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { buildWhatsAppUrl } from "@/lib/data";
import { fetchOffers } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Crear Empresa en un Día e Inscripción de Marcas INAPI en Chile",
  description:
    "Constituye tu SpA, EIRL o Ltda. en Chile con Inicio de Actividades SII desde $69.900 y registra tu marca comercial ante INAPI por 10 años ($189.000 honorarios).",
  alternates: { canonical: "/empresas-y-marcas" },
};

export const revalidate = 60;

export default async function EmpresasMarcasPage() {
  const offers = await fetchOffers();
  const empresas = offers.find((o) => o.categoria === "empresas");
  const marcas = offers.find((o) => o.categoria === "marcas");

  return (
    <>
      <BreadcrumbJsonLd label="Empresas y Marcas INAPI" path="/empresas-y-marcas" />
      <PageBanner
        eyebrow="Formalización y Propiedad Industrial"
        title="Crea tu empresa en Chile y"
        highlight="protege tu marca ante INAPI."
        description="Te acompañamos desde la elección societaria (SpA, EIRL o Ltda.) e Inicio de Actividades en el SII hasta el registro oficial de tu marca comercial por 10 años."
        waMessage="Hola Impulso Crecer, quiero crear mi empresa en Chile y/o inscribir mi marca comercial ante INAPI."
        waLabel="Comenzar ahora por WhatsApp"
        breadcrumbLabel="Empresas y Marcas INAPI"
      />

      <section className="py-16 bg-white">
        <div className="ic-container max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {empresas && <OfferCard offer={empresas} image="/images/hero-empresas-marcas.jpg" />}
          {marcas && <OfferCard offer={marcas} image="/images/hero-contabilidad.jpg" />}
        </div>
      </section>

      <section className="py-16 bg-[#F3F7FA] border-y border-[#E2E8EC]">
        <div className="ic-container">
          <span className="ic-eyebrow mb-2.5">Ruta paso a paso · Creación de Empresas</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D] mb-8">
            Cómo dejamos tu empresa lista para vender en días.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {[
              {
                n: "01",
                t: "Elección societaria",
                d: "Definimos si te conviene SpA, EIRL o Ltda., capital inicial, giros y administración.",
              },
              {
                n: "02",
                t: "Estatutos y firmas",
                d: "Redactamos el estatuto en Empresa en un Día (o escritura) y coordinamos firma digital o notaría.",
              },
              {
                n: "03",
                t: "RUT e Inicio en SII",
                d: "Obtenemos RUT tributario, acreditación de actividad y habilitación de facturación electrónica.",
              },
              {
                n: "04",
                t: "Listo para operar",
                d: "Pasas directo a tu plan contable desde $10.000 (sin movimiento) o $20.000/mes.",
              },
            ].map((step) => (
              <div key={step.n} className="bg-white rounded-xl p-6 border border-[#E2E8EC]">
                <span className="font-mono-label text-xs font-bold text-[#D9551A]">{step.n}</span>
                <h3 className="font-extrabold text-[#0B3C5D] mt-2">{step.t}</h3>
                <p className="mt-2 text-sm text-[#4B5862] leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="inapi" className="py-16 bg-white scroll-mt-20">
        <div className="ic-container max-w-5xl">
          <span className="ic-eyebrow mb-2.5">Propiedad Industrial · INAPI Chile</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D] mb-4">
            Transparencia total en el Registro de Marcas.
          </h2>
          <p className="text-[#4B5862] mb-6 max-w-3xl">
            Antes de pagar tasas fiscales, hacemos un estudio de factibilidad para revisar si existen
            marcas similares registradas en tu clase de Niza. Así proteges tu inversión desde el inicio.
          </p>

          <div className="bg-gradient-to-br from-[#0B3C5D] to-[#072A42] text-white rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-mono-label text-[11px] text-slate-300 uppercase">
                  Nuestros Honorarios
                </div>
                <div className="text-2xl font-extrabold text-[#FF9C66] mt-1">$189.000</div>
                <div className="text-xs text-slate-200 mt-1">
                  1 clase · Factibilidad + ingreso + seguimiento
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-mono-label text-[11px] text-slate-300 uppercase">
                  Tasas Fiscales INAPI
                </div>
                <div className="text-2xl font-extrabold text-white mt-1">1 UTM + 2 UTM</div>
                <div className="text-xs text-slate-200 mt-1">
                  1 UTM al ingresar y 2 UTM solo si se aprueba
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <div className="font-mono-label text-[11px] text-slate-300 uppercase">
                  Diario Oficial
                </div>
                <div className="text-2xl font-extrabold text-white mt-1">~$15k – $35k</div>
                <div className="text-xs text-slate-200 mt-1">
                  Publicación obligatoria según extensión
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-200">
              <Info className="w-4 h-4 text-[#FF9C66] shrink-0 mt-0.5" />
              <span>
                El registro ante INAPI dura 10 años renovables en todo Chile y te resguarda legalmente
                frente a copias de nombre comercial o logotipo.
              </span>
            </div>

            <div>
              <a
                href={buildWhatsAppUrl(
                  "Hola Impulso Crecer, quiero verificar factibilidad y registrar mi marca ante INAPI ($189.000 honorarios)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F26722] hover:bg-[#D9551A] text-white font-bold text-sm"
              >
                <span>Consultar disponibilidad de mi marca</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#2E3532]">
            {[
              "Asesoría para emprendedores chilenos y extranjeros.",
              "Opción de Pack Empresa + Contabilidad Mensual.",
            ].map((txt) => (
              <div
                key={txt}
                className="flex items-center gap-2 bg-[#F3F7FA] p-4 rounded-xl border border-[#E2E8EC]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#1E9E5A] shrink-0" />
                <span className="font-semibold">{txt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
