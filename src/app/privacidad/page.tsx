import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Política de Privacidad y Protección de Datos Personales",
  description:
    "Conoce cómo Impulso Crecer protege y trata tus datos personales en Chile conforme a la Ley N° 19.628 y Ley N° 21.719. Derechos ARCOP, bloqueo, confidencialidad contable y migratoria.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <>
      <BreadcrumbJsonLd label="Protección de Datos" path="/privacidad" />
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
              modificaciones introducidas por la{" "}
              <a
                href="https://www.bcn.cl/leychile/navegar?idNorma=1209272"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B3C5D] font-bold underline"
              >
                Ley N° 21.719 sobre Protección de Datos Personales
              </a>{" "}
              de la República de Chile.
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
              Únicamente solicitamos y tratamos los datos que entregas libre y voluntariamente al completar
              nuestros formularios de contacto, usar el cotizador o escribirnos por WhatsApp: nombre, teléfono,
              correo electrónico (opcional), servicio de interés y el mensaje que decidas enviar, junto con la
              fecha de la solicitud y controles técnicos antispam.
            </p>
            <p className="p-4 rounded-lg bg-[#FFF8F2] border-l-4 border-[#F26722] text-sm text-[#2E3532]">
              <strong>Importante sobre seguridad:</strong> Te pedimos <strong>no enviar contraseñas del SII,
              ClaveÚnica, claves bancarias ni documentos confidenciales</strong> a través del formulario público
              de contacto. Toda documentación tributaria o migratoria formal se solicita posteriormente por canal
              directo y confidencial una vez iniciado el servicio.
            </p>
            <p>
              Las calculadoras gratuitas del sitio (IVA, boleta de honorarios y precio de venta) funcionan
              localmente en tu navegador y <strong>no guardan ni transmiten</strong> los valores ingresados.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              3. Finalidad, Base Legal y No Decisiones Automatizadas
            </h2>
            <p>
              Utilizamos tu información exclusivamente para responder consultas, preparar cotizaciones,
              coordinar asesorías y, previa autorización expresa, ejecutar gestiones ante organismos públicos
              chilenos (SII, Registro de Empresas y Sociedades, INAPI, SERMIG, Registro Civil y municipalidades).
            </p>
            <p>
              Al marcar la casilla de autorización y enviar el formulario, otorgas tu consentimiento informado
              para estos fines. <strong>No utilizamos tus datos para tomar decisiones automatizadas con efectos
              jurídicos ni para elaborar perfiles comerciales.</strong>
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              4. Confidencialidad y Comunicación a Terceros
            </h2>
            <p>
              <strong>Impulso Crecer no vende, arrienda ni cede tus datos personales a terceros</strong> con
              fines publicitarios. Solo podemos apoyarnos en proveedores técnicos de infraestructura, correo o
              alojamiento web necesarios para operar el sitio, bajo medidas de seguridad, o comunicar datos cuando
              exista una obligación legal expresa.
            </p>
            <p>
              Si decides escribirnos por <strong>WhatsApp</strong>, el tratamiento efectuado por dicha plataforma
              se rige además por sus propias políticas y condiciones de servicio.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              5. Derechos del Titular (ARCOP y Bloqueo)
            </h2>
            <p>
              De conformidad con la normativa chilena vigente, puedes solicitar en cualquier momento y de forma
              gratuita el ejercicio de tus derechos de <strong>acceso, rectificación, supresión/cancelación,
              oposición, portabilidad y bloqueo</strong>, así como revocar tu consentimiento para tratamientos
              futuros sin afectar la licitud de lo realizado previamente.
            </p>
            <p>
              Para ejercer cualquiera de estos derechos, escribe a{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#0B3C5D] font-semibold underline">
                {SITE_CONFIG.email}
              </a>{" "}
              con el asunto <em>&ldquo;Ejercicio de Derechos de Datos Personales&rdquo;</em> indicando tu nombre,
              el derecho solicitado y antecedentes razonables para verificar tu identidad. Responderemos dentro
              de un plazo máximo de 15 días hábiles.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0B3C5D]">
              6. Conservación, Seguridad y Cookies
            </h2>
            <p>
              Conservamos tus datos solo durante el tiempo necesario para atender tu solicitud, prestar el
              servicio contratado y cumplir plazos legales tributarios aplicables en Chile. Implementamos cifrado
              HTTPS/TLS, cabeceras de seguridad HTTP, credenciales encriptadas en el servidor y protección
              antispam.
            </p>
            <p>
              Para conocer el detalle del almacenamiento local y cookies técnicas, consulta nuestra{" "}
              <Link href="/cookies" className="text-[#0B3C5D] font-bold underline">
                Política de Cookies
              </Link>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E8EC] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#64717A]">
              ¿Tienes dudas sobre el resguardo de tu información?
            </span>
            <div className="flex gap-3">
              <Link
                href="/cookies"
                className="inline-flex items-center px-4 py-2.5 rounded-lg border border-[#CBD5DF] text-[#0B3C5D] text-sm font-bold hover:border-[#0B3C5D]"
              >
                Ver Política de Cookies
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#0B3C5D] hover:bg-[#072A42] text-white text-sm font-bold"
              >
                Ir a Contacto
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
