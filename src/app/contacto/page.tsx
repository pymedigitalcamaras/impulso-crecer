import React from "react";
import { Clock, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data";

export default function ContactoPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contacto Directo · Impulso Crecer"
        title="Hablemos de tu empresa,"
        highlight="marca o trámite hoy"
        description="Atención directa sin intermediarios en todo Chile. Escríbenos por WhatsApp para respuesta inmediata o déjanos tu solicitud en el formulario."
        image="/images/hero-empresas-marcas.jpg"
        waMessage="Hola Impulso Crecer, quiero hablar con un asesor ahora."
        waLabel={`WhatsApp ${SITE_CONFIG.whatsappDisplay}`}
      />

      <section className="py-16 bg-[#F6F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#0F1724] text-white rounded-2xl p-6 sm:p-8 space-y-5 border border-[#E8A020]/30">
              <h2 className="text-xl font-extrabold">Canales de Atención Directa</h2>

              <a
                href={buildWhatsAppUrl("Hola Impulso Crecer, quiero cotizar sus servicios.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs text-slate-400 font-semibold">WhatsApp Directo</div>
                  <div className="text-base font-extrabold text-white">
                    {SITE_CONFIG.whatsappDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#E8A020]/20 text-[#F5B43B] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 font-semibold">Correo Electrónico</div>
                  <div className="text-sm font-bold text-white break-all">{SITE_CONFIG.email}</div>
                </div>
              </a>

              <div className="flex items-start gap-3 text-xs text-slate-300 pt-1">
                <Clock className="w-4 h-4 text-[#F5B43B] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.schedule}</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-emerald-400">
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
