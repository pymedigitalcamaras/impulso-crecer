import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Política de Privacidad y Protección de Datos Personales | Impulso Crecer",
  description:
    "Conoce cómo Impulso Crecer protege y trata tus datos personales en Chile conforme a la Ley N° 19.628 y Ley N° 21.719. Derechos ARCO, confidencialidad contable y migratoria.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <>
      <PageBanner
        eyebrow="Marco Legal · Protección de Datos Chile"
        title="Política de Privacidad y"
        highlight="Protección de Datos Personales."
        description="En Impulso Crecer resguardamos con estricta confidencialidad tu información comercial, tributaria, societaria y migratoria conforme a la normativa vigente en Chile."
        breadcrumbLabel="Protección de Datos"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="ic-container max-w-4xl space-y-10 text-[15px] text-[#36454F] leading-relaxed">
          <div className="flex items-start gap-3 p-5 rounded-xl bg-[#F3F7FA] border border-[#E2E8EC]">
            <ShieldCheck className="w-5 h-5 text-[#176B47] shrink-0 mt-0.5" />
            <div className="text-sm">
              <strong className="text-[#0B3C5D] block">Última actualización: Diciembre 2026</strong>
              Esta política aplica al sitio web de <strong>Impulso Crecer</strong> y a los canales de
              atención directa asociados ({SITE_CONFIG.whatsappDisplay} y {SITE_CONFIG.email}), en
              conformidad con la <strong>Ley N° 19.628 sobre Protección de la Vida Privada</strong> y las
              disposiciones de la <strong>Ley N° 21.719 sobre Protección de Datos Personales</strong> de la
              República de Chile.
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              1. Responsable del Tratamiento de Datos
            </h2>
            <p>
              El responsable del tratamiento de los datos personales recolectados a través de este sitio web es{" "}
              <strong>Impulso Crecer</strong> (servicios de asesoría contable, tributaria, creación de empresas,
              inscripción de marcas y trámites de gobierno e inmigración en Chile).
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Correo de contacto y privacidad:</strong>{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#0B3C5D] font-semibold underline">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <strong>WhatsApp de atención:</strong> {SITE_CONFIG.whatsappDisplay}
              </li>
              <li>
                <strong>Ámbito territorial:</strong> República de Chile (atención remota nacional e internacional).
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              2. Datos Personales que Recolectamos
            </h2>
            <p>
              Únicamente solicitamos y tratamos los datos que tú nos entregas de forma libre y voluntaria al
              completar nuestros formularios de contacto, usar el cotizador o escribirnos por WhatsApp:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Nombre y apellido.</li>
              <li>Número de teléfono / WhatsApp y correo electrónico.</li>
              <li>Servicio de interés y descripción voluntaria de tu consulta contable, societaria, marcaria o migratoria.</li>
            </ul>
            <p>
              <strong>Las calculadoras en línea</strong> (IVA, boleta de honorarios y precio de venta) se ejecutan
              directamente en tu navegador y <strong>no almacenan ni envían</strong> los montos que simules.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              3. Finalidad del Tratamiento y Secreto Profesional
            </h2>
            <p>Tus datos personales se utilizan exclusivamente para:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Responder tus consultas, preparar cotizaciones y coordinar la prestación de los servicios solicitados.</li>
              <li>Ejecutar, previa autorización expresa del cliente, gestiones ante organismos públicos chilenos (SII, Registro de Empresas y Sociedades, INAPI, SERMIG, Registro Civil y municipalidades).</li>
              <li>Dar seguimiento administrativo, facturación y soporte continuo mientras exista una relación de servicio.</li>
            </ul>
            <p>
              <strong>Impulso Crecer no vende, arrienda ni cede tus datos personales a terceros</strong> con fines
              publicitarios o comerciales. Toda información tributaria, financiera o migratoria se maneja bajo
              estricta confidencialidad profesional.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              4. Derechos del Titular (Derechos ARCOP)
            </h2>
            <p>
              Como titular de tus datos personales tienes derecho en cualquier momento y de forma gratuita a:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li><strong>Acceso:</strong> conocer qué datos tuyos mantenemos y su finalidad.</li>
              <li><strong>Rectificación:</strong> actualizar o corregir datos inexactos o incompletos.</li>
              <li><strong>Cancelación / Supresión:</strong> solicitar la eliminación de tus datos cuando ya no sean necesarios para la finalidad original (salvo obligaciones legales tributarias vigentes).</li>
              <li><strong>Oposición:</strong> oponerte al tratamiento para comunicaciones futuras o revocar tu consentimiento.</li>
              <li><strong>Portabilidad:</strong> solicitar una copia estructurada de los datos personales que nos proporcionaste.</li>
            </ul>
            <p>
              Para ejercer cualquiera de estos derechos, escríbenos a{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#0B3C5D] font-semibold underline">
                {SITE_CONFIG.email}
              </a>{" "}
              con el asunto <em>&ldquo;Ejercicio de Derechos de Datos Personales&rdquo;</em> indicando tu nombre y
              solicitud. Responderemos dentro de un plazo máximo de 15 días hábiles.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              5. Seguridad, Conservación y Cookies
            </h2>
            <p>
              Aplicamos medidas técnicas de resguardo acordes al estándar de la industria: navegación cifrada
              mediante HTTPS/TLS, cabeceras de seguridad HTTP, credenciales encriptadas en el servidor y controles
              antispam en los formularios. Conservamos las consultas únicamente por el tiempo necesario para
              atenderte o cumplir obligaciones legales aplicables en Chile.
            </p>
            <p>
              Este sitio no utiliza cookies publicitarias de rastreo invasivo de terceros; únicamente emplea
              recursos técnicos esenciales para su funcionamiento seguro y correcto.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E8EC] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#64717A]">
              ¿Tienes dudas sobre el resguardo de tu información?
            </span>
            <Link
              href="/contacto"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#0B3C5D] hover:bg-[#072A42] text-white text-sm font-bold"
            >
              Ir a Contacto
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
