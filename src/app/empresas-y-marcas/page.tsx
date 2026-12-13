import React from "react";
import { Award, Building2, CheckCircle2, Info, MessageCircle } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfferCard } from "@/components/OfferCard";
import { buildWhatsAppUrl } from "@/lib/data";
import { fetchOffers } from "@/lib/supabase";

export const revalidate = 60;

export default async function EmpresasMarcasPage() {
  const offers = await fetchOffers();
  const empresas = offers.find((o) => o.categoria === "empresas");
  const marcas = offers.find((o) => o.categoria === "marcas");

  return (
    <>
      <PageBanner
        eyebrow="Formalización y Propiedad Industrial"
        title="Crea tu empresa en Chile y"
        highlight="protege tu marca ante INAPI"
        description="Te acompañamos desde la elección societaria (SpA, EIRL o Ltda.) e Inicio de Actividades en el SII hasta el registro oficial de tu marca comercial por 10 años."
        image="/images/hero-empresas-marcas.jpg"
        waMessage="Hola Impulso Crecer, quiero crear mi empresa en Chile y/o inscribir mi marca comercial ante INAPI."
        waLabel="Comenzar ahora por WhatsApp"
      />

      {/* Ofertas principales */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {empresas && <OfferCard offer={empresas} />}
          {marcas && <OfferCard offer={marcas} dark />}
        </div>
      </section>

      {/* Ruta Creación de Empresas */}
      <section className="py-16 bg-[#F6F4EF] border-y border-[#E3DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#C9820B] mb-2">
            <Building2 className="w-4 h-4" />
            Ruta paso a paso · Creación de Empresas
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1724] mb-8">
            Cómo dejamos tu empresa lista para vender en días
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {[
              {
                n: "1",
                t: "Elección societaria",
                d: "Definimos si te conviene SpA, EIRL o Ltda., capital inicial, giros y administración.",
              },
              {
                n: "2",
                t: "Estatutos y firmas",
                d: "Redactamos el estatuto en Empresa en un Día (o escritura) y coordinamos firma digital o notaría.",
              },
              {
                n: "3",
                t: "RUT e Inicio en SII",
                d: "Obtenemos RUT tributario, acreditación de actividad y habilitación de facturación electrónica.",
              },
              {
                n: "4",
                t: "Listo para operar",
                d: "Te ayudamos a pasar directo a tu plan contable desde $10.000 (sin mov.) o $20.000/mes.",
              },
            ].map((step) => (
              <div key={step.n} className="bg-white rounded-2xl p-6 border border-slate-200">
                <span className="w-9 h-9 rounded-lg bg-[#0F1724] text-[#F5B43B] font-extrabold text-sm flex items-center justify-center mb-3">
                  {step.n}
                </span>
                <h3 className="font-extrabold text-[#0F1724]">{step.t}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detalle transparente INAPI */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#C9820B] mb-2">
            <Award className="w-4 h-4" />
            Propiedad Industrial · INAPI Chile
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1724] mb-4">
            Transparencia total en el Registro de Marcas
          </h2>
          <p className="text-slate-600 mb-6">
            Antes de gastar en tasas fiscales, hacemos un estudio de factibilidad para revisar si existen
            marcas similares registradas en tu clase de Niza. Así proteges tu inversión desde el inicio.
          </p>

          <div className="bg-[#0F1724] text-white rounded-2xl p-6 sm:p-8 border border-[#E8A020]/40 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400 uppercase font-bold">Nuestros Honorarios</div>
                <div className="text-2xl font-extrabold text-[#F5B43B] mt-1">$189.000</div>
                <div className="text-xs text-slate-300 mt-1">1 clase · Factibilidad + ingreso + seguimiento</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400 uppercase font-bold">Tasas Fiscales INAPI</div>
                <div className="text-2xl font-extrabold text-white mt-1">1 UTM + 2 UTM</div>
                <div className="text-xs text-slate-300 mt-1">1 UTM al ingresar y 2 UTM solo si se aprueba</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400 uppercase font-bold">Diario Oficial</div>
                <div className="text-2xl font-extrabold text-white mt-1">~$15k – $35k</div>
                <div className="text-xs text-slate-300 mt-1">Publicación obligatoria según extensión</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-300 pt-2">
              <Info className="w-4 h-4 text-[#F5B43B] shrink-0 mt-0.5" />
              <span>
                El registro de marca ante INAPI dura 10 años renovables en todo Chile y te protege legalmente
                frente a copias de nombre comercial o logotipo.
              </span>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola Impulso Crecer, quiero verificar factibilidad y registrar mi marca ante INAPI ($189.000 honorarios)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E8A020] hover:bg-[#F5B43B] text-[#0B1220] font-extrabold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Consultar disponibilidad de mi marca por WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
            {[
              "Asesoría para emprendedores chilenos y extranjeros.",
              "Posibilidad de contratar Pack Empresa + Contabilidad Mensual.",
            ].map((txt) => (
              <div key={txt} className="flex items-center gap-2 bg-[#F6F4EF] p-4 rounded-xl border border-[#E3DDD1]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">{txt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
