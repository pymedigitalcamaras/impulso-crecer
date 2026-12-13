import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, Clock } from "lucide-react";
import { ImpulsoLogo } from "./ImpulsoLogo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data";

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    "Hola Impulso Crecer, vengo desde la web y necesito orientación sobre sus servicios."
  );

  return (
    <footer className="bg-[#072A42] text-slate-200 border-t border-white/10">
      <div className="ic-container py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <ImpulsoLogo variant="dark" />
          <p className="text-[13.5px] text-slate-300 leading-relaxed max-w-xs">
            Contabilidad mensual desde $10.000, planificación tributaria, creación de empresas,
            registro de marcas INAPI y trámites de gobierno e inmigración en Chile.
          </p>
        </div>

        <div>
          <h3 className="font-mono-label text-[11px] uppercase tracking-wider text-[#FF9C66] font-semibold mb-4">
            Servicios
          </h3>
          <ul className="space-y-2.5 text-[13.5px] text-slate-300">
            <li>
              <Link href="/ofertas" className="hover:text-white transition-colors">
                Ofertas y Planes (Desde $10.000)
              </Link>
            </li>
            <li>
              <Link href="/contabilidad" className="hover:text-white transition-colors">
                Contabilidad y Planificación Tributaria
              </Link>
            </li>
            <li>
              <Link href="/empresas-y-marcas" className="hover:text-white transition-colors">
                Creación de Empresas y Marcas INAPI
              </Link>
            </li>
            <li>
              <Link href="/inmigracion" className="hover:text-white transition-colors">
                Inmigración y Trámites de Gobierno
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono-label text-[11px] uppercase tracking-wider text-[#FF9C66] font-semibold mb-4">
            Herramientas y Guías
          </h3>
          <ul className="space-y-2.5 text-[13.5px] text-slate-300">
            <li>
              <Link href="/herramientas" className="hover:text-white transition-colors">
                Cotizador Rápido de Plan
              </Link>
            </li>
            <li>
              <Link href="/herramientas#calculadoras" className="hover:text-white transition-colors">
                Calculadora de IVA (19%)
              </Link>
            </li>
            <li>
              <Link href="/herramientas#calculadoras" className="hover:text-white transition-colors">
                Calculadora Boleta Honorarios (15,25%)
              </Link>
            </li>
            <li>
              <Link href="/guias" className="hover:text-white transition-colors">
                Guías y FAQ para Extranjeros
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="hover:text-white transition-colors">
                Protección de Datos y Privacidad
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="hover:text-white transition-colors">
                Política de Cookies
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono-label text-[11px] uppercase tracking-wider text-[#FF9C66] font-semibold mb-4">
            Contacto
          </h3>
          <ul className="space-y-3 text-[13.5px]">
            <li>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white font-semibold hover:text-[#FF9C66]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                {SITE_CONFIG.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white break-all"
              >
                <Mail className="w-4 h-4 text-[#FF9C66] shrink-0" />
                {SITE_CONFIG.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2 text-slate-400 text-xs">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.schedule}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="ic-container py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} Impulso Crecer · Chile. Todos los derechos reservados.</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacidad" className="hover:text-white underline underline-offset-4">
              Protección de Datos
            </Link>
            <Link href="/cookies" className="hover:text-white underline underline-offset-4">
              Cookies
            </Link>
            <span>Atención 100% online en todo Chile.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
