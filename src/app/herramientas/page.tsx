import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { InteractiveTools } from "@/components/InteractiveTools";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Calculadora de IVA 19%, Boleta de Honorarios 15,25% y Cotizador Chile",
  description:
    "Usa gratis nuestras herramientas contables de Chile: Cotizador rápido de plan contable, Calculadora de IVA 19% (Neto a Bruto), Boleta de Honorarios 15,25% Ley 21.133 y Precio de Venta.",
  alternates: { canonical: "/herramientas" },
};

export default function HerramientasPage() {
  return (
    <>
      <BreadcrumbJsonLd label="Herramientas y Calculadoras" path="/herramientas" />
      <PageBanner
        eyebrow="Herramientas Gratuitas para Emprendedores"
        title="Calculadoras Chile y"
        highlight="Cotizador de Plan Contable."
        description="Simula tu plan ideal en 3 pasos, calcula IVA (19%), boletas de honorarios (15,25% Ley 21.133) y define el precio de venta correcto de tus productos o servicios."
        waMessage="Hola Impulso Crecer, usé las calculadoras de la web y quiero hacer una consulta."
        waLabel="Consultar dudas por WhatsApp"
        breadcrumbLabel="Herramientas y Calculadoras"
      />

      <section className="py-16 bg-white">
        <div className="ic-container">
          <InteractiveTools />
        </div>
      </section>
    </>
  );
}
