import React from "react";
import { PageBanner } from "@/components/PageBanner";
import { InteractiveTools } from "@/components/InteractiveTools";

export default function HerramientasPage() {
  return (
    <>
      <PageBanner
        eyebrow="Herramientas Gratuitas para Emprendedores"
        title="Calculadoras Chile y"
        highlight="Cotizador de Plan Contable"
        description="Simula tu plan ideal en 3 pasos, calcula IVA (19%), boletas de honorarios (15,25% Ley 21.133) y define el precio de venta correcto de tus productos o servicios."
        image="/images/hero-contabilidad.jpg"
        waMessage="Hola Impulso Crecer, usé las calculadoras de la web y quiero hacer una consulta."
        waLabel="Consultar dudas por WhatsApp"
      />

      <section className="py-16 bg-[#F6F4EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InteractiveTools />
        </div>
      </section>
    </>
  );
}
