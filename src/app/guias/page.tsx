import React from "react";
import { PageBanner } from "@/components/PageBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { fetchGuides } from "@/lib/supabase";

export const revalidate = 60;

export default async function GuiasPage() {
  const guides = await fetchGuides();

  return (
    <>
      <PageBanner
        eyebrow="Centro de Ayuda · Pymes y Extranjeros"
        title="Guías prácticas y"
        highlight="Preguntas Frecuentes (FAQ)"
        description="Respuestas claras sobre F29 sin movimiento, cómo elegir plan contable, crear empresa en Chile, registrar marcas ante INAPI y requisitos de visas SERMIG."
        image="/images/hero-inmigracion.jpg"
        waMessage="Hola Impulso Crecer, revisé la sección de Guías/FAQ y quiero hacer una consulta puntual."
        waLabel="Hacer una pregunta por WhatsApp"
      />

      <section className="py-16 bg-[#F6F4EF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <FaqAccordion guides={guides} showControls />
        </div>
      </section>
    </>
  );
}
