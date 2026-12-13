import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, ShieldCheck, Clock } from "lucide-react";
import { ImpulsoLogo } from "./ImpulsoLogo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data";

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    "Hola Impulso Crecer, vengo desde la web y necesito orientación sobre sus servicios."
  );

  return (
    <footer className="bg-[#0B1220] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <ImpulsoLogo variant="dark" showSubtitle />
          <p className="text-sm text-slate-400 leading-relaxed">
            Asesoría contable, tributaria, creación de empresas, inscripción de marcas ante
            INAPI y trámites de gobierno e inmigración en Chile. Atención ágil y sin letra chica.
          </p>
          <div className="inline-flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            Atención remota en todo Chile
          </div>
        </div>

        {/* Servicios */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F5B43B] mb-4">
            Servicios Principales
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/ofertas" className="hover:text-white transition-colors">
                Ofertas y Planes (Desde $10.000)
              </Link>
            </li>
            <li>
              <Link href="/contabilidad" className="hover:text-white transition-colors">
                Contabilidad Mensual y F29
              </Link>
            </li>
            <li>
              <Link href="/contabilidad#planificacion" className="hover:text-white transition-colors">
                Planificación Tributaria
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

        {/* Herramientas y Guías */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F5B43B] mb-4">
            Recursos Gratuitos
          </h3>
          <ul className="space-y-2.5 text-sm">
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
                Calculadora Boleta de Honorarios (15,25%)
              </Link>
            </li>
            <li>
              <Link href="/guias" className="hover:text-white transition-colors">
                Guías y FAQ para Extranjeros y Pymes
              </Link>
            </li>
          </ul>
        </div>

        {/* Contacto directo */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F5B43B] mb-4">
            Contacto Directo
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-white font-semibold hover:text-[#F5B43B] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                {SITE_CONFIG.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#E8A020] shrink-0" />
                {SITE_CONFIG.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2.5 text-slate-400 text-xs">
              <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.schedule}</span>
            </li>
          </ul>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8A020] hover:bg-[#F5B43B] text-[#0B1220] font-extrabold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Escribir por WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Impulso Crecer · Chile. Todos los derechos reservados.</p>
          <p>Asesoría Contable, Financiera, Empresarial y Trámites de Gobierno.</p>
        </div>
      </div>
    </footer>
  );
}
