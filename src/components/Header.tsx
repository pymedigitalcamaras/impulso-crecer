"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, Calculator } from "lucide-react";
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

  const waGeneral = buildWhatsAppUrl(
    "Hola Impulso Crecer, quiero asesoría y cotizar sus servicios."
  );

  return (
    <header className="sticky top-0 z-50 bg-[#0B1220]/95 backdrop-blur-md border-b border-white/10">
      {/* Top micro bar on desktop */}
      <div className="hidden lg:block bg-[#070C16] border-b border-white/5 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Atención 100% online en todo Chile
            </span>
            <span className="text-slate-600">|</span>
            <span>Contabilidad desde $10.000 · Creación de Empresas · Marcas INAPI · SERMIG</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hover:text-[#F5B43B] transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F5B43B] hover:underline"
            >
              WhatsApp {SITE_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Inicio Impulso Crecer">
          <ImpulsoLogo variant="dark" compact />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg text-[13.5px] font-semibold transition-colors ${
                  active
                    ? "bg-[#E8A020]/15 text-[#F5B43B]"
                    : "text-slate-200 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden xl:flex items-center gap-2.5">
          <Link
            href="/herramientas"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 text-xs font-bold text-slate-200 hover:border-[#E8A020] hover:text-[#F5B43B] transition-colors"
          >
            <Calculator className="w-3.5 h-3.5" />
            Calculadoras
          </Link>
          <a
            href={waGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8A020] hover:bg-[#F5B43B] text-[#0B1220] text-sm font-extrabold shadow-lg shadow-[#E8A020]/20 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Contratar ahora
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex xl:hidden items-center gap-2">
          <a
            href={waGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#E8A020] text-[#0B1220] text-xs font-extrabold"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="p-2 rounded-lg border border-white/15 text-white hover:bg-white/10"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="xl:hidden bg-[#0F1724] border-t border-white/10 px-4 py-4 space-y-1.5 shadow-2xl">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  active
                    ? "bg-[#E8A020]/15 text-[#F5B43B]"
                    : "text-slate-200 hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-3 border-t border-white/10 flex flex-col gap-2">
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#E8A020] text-[#0B1220] font-extrabold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Hablar por WhatsApp ({SITE_CONFIG.whatsappDisplay})
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-center text-xs text-slate-400 py-1"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
