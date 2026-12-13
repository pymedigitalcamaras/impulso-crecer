import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { fetchGuides } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Guías y Preguntas Frecuentes: F29, SII, INAPI y Visas SERMIG en Chile",
  description:
    "Resuelve tus dudas sobre declaración F29 sin movimiento, cómo elegir plan contable, crear empresa siendo extranjero en Chile, registrar marcas INAPI y postular a visas SERMIG.",
  alternates: { canonical: "/guias" },
};

export const revalidate = 60;

export default async function GuiasPage() {
  const guides = await fetchGuides();

  return (
    <>
      <BreadcrumbJsonLd label="Guías y FAQ" path="/guias" />
      <FaqJsonLd guides={guides} />
      <PageBanner
        eyebrow="Centro de Ayuda · Pymes y Extranjeros"
        title="Guías prácticas y"
        highlight="Preguntas Frecuentes (FAQ)."
        description="Respuestas claras sobre F29 sin movimiento, cómo elegir plan contable, crear empresa en Chile, registrar marcas ante INAPI y requisitos de visas SERMIG."
        waMessage="Hola Impulso Crecer, revisé la sección de Guías/FAQ y quiero hacer una consulta puntual."
        waLabel="Hacer una pregunta por WhatsApp"
        breadcrumbLabel="Guías y FAQ"
      />

      <section className="py-16 bg-white">
        <div className="ic-container max-w-4xl">
          <FaqAccordion guides={guides} showControls />
        </div>
      </section>
    </>
  );
}
