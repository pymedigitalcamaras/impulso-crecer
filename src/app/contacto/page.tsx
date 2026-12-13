import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto y Cotización Contable, Empresarial y Migratoria en Chile",
  description:
    "Contáctanos por WhatsApp (+56 9 6644 0037) o formulario directo para cotizar contabilidad desde $10.000, creación de empresas, registro de marcas INAPI o trámites SERMIG.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <>
      <BreadcrumbJsonLd label="Contacto" path="/contacto" />
      <PageBanner
        eyebrow="Contacto Directo · Impulso Crecer"
        title="Hablemos de tu empresa,"
        highlight="marca o trámite hoy."
        description="Atención directa sin intermediarios en todo Chile. Escríbenos por WhatsApp para respuesta inmediata o déjanos tu solicitud en el formulario."
        waMessage="Hola Impulso Crecer, quiero hablar con un asesor ahora."
        waLabel={`WhatsApp ${SITE_CONFIG.whatsappDisplay}`}
        breadcrumbLabel="Contacto"
      />

      <section className="py-16 bg-white">
        <div className="ic-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="bg-[#F3F7FA] rounded-2xl p-6 sm:p-8 space-y-5 border border-[#E2E8EC]">
              <h2 className="text-xl font-extrabold text-[#0B3C5D]">Canales de Atención Directa</h2>

              <a
                href={buildWhatsAppUrl("Hola Impulso Crecer, quiero cotizar sus servicios.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white hover:border-[#0B3C5D] border border-[#E2E8EC] transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-[#176B47]/10 text-[#176B47] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs text-[#64717A] font-semibold">WhatsApp Directo</div>
                  <div className="text-base font-extrabold text-[#0B3C5D]">
                    {SITE_CONFIG.whatsappDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white hover:border-[#0B3C5D] border border-[#E2E8EC] transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-[#F26722]/10 text-[#D9551A] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs text-[#64717A] font-semibold">Correo Electrónico</div>
                  <div className="text-sm font-bold text-[#0B3C5D] break-all">
                    {SITE_CONFIG.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3 text-xs text-[#4B5862] pt-1">
                <Clock className="w-4 h-4 text-[#0B3C5D] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.schedule}</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-[#176B47]">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Tus datos son confidenciales y se usan solo para evaluar tu solicitud.</span>
              </div>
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
