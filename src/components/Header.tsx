"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ImpulsoLogo } from "./ImpulsoLogo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data";

const NAV_ITEMS = [
  { label: "Inicio", href: "/" },
  { label: "Ofertas", href: "/ofertas" },
  { label: "Contabilidad", href: "/contabilidad" },
  { label: "Empresas y Marcas", href: "/empresas-y-marcas" },
  { label: "Inmigración", href: "/inmigracion" },
  { label: "Herramientas", href: "/herramientas" },
  { label: "Guías y FAQ", href: "/guias" },
  { label: "Contacto", href: "/contacto" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    "Hola Impulso Crecer, quiero cotizar contabilidad o asesoría para mi empresa."
  );

  return (
    <header className="sticky top-0 z-50 h-16 md:h-[72px] border-b border-[#E2E8EC] bg-white/95 backdrop-blur-md">
      <div className="ic-container flex h-full items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Impulso Crecer — Inicio">
          <ImpulsoLogo variant="light" compact />
        </Link>

        {/* Navegación escritorio limpia estilo NAE Plataforma */}
        <nav aria-label="Navegación principal" className="hidden xl:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                  active
                    ? "bg-[#E8F0F6] text-[#0B3C5D]"
                    : "text-[#2E3532] hover:text-[#0B3C5D] hover:bg-[#F3F7FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA limpio único */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F26722] hover:bg-[#D9551A] px-5 py-2.5 text-[13px] font-bold text-white transition-colors"
          >
            Cotizar ahora
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Acciones móvil */}
        <div className="flex xl:hidden items-center gap-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#F26722] px-3.5 py-2 text-xs font-bold text-white"
          >
            Cotizar
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="p-2 rounded-lg text-[#0B3C5D] hover:bg-[#F3F7FA]"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {open && (
        <div className="xl:hidden bg-white border-b border-[#E2E8EC] px-4 py-4 space-y-1 shadow-xl">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                  active
                    ? "bg-[#E8F0F6] text-[#0B3C5D]"
                    : "text-[#2E3532] hover:bg-[#F3F7FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#E2E8EC]">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F26722] px-4 py-3 text-sm font-bold text-white"
            >
              Hablar por WhatsApp ({SITE_CONFIG.whatsappDisplay})
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
