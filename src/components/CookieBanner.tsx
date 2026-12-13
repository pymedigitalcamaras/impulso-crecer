"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";

type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  version: string;
  savedAt: string;
};

const STORAGE_KEY = "impulso-crecer-cookie-preferences-v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function save(analyticsValue: boolean, marketingValue: boolean) {
    const prefs: CookiePreferences = {
      necessary: true,
      analytics: analyticsValue,
      marketing: marketingValue,
      version: "2026-12",
      savedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Continuar navegación si el navegador bloquea almacenamiento local.
    }
    setVisible(false);
    setCustomizing(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Aviso de privacidad y preferencias de cookies"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-xl z-[60] bg-white border border-[#CBD5DF] rounded-2xl shadow-2xl shadow-[#0B3C5D]/20 p-5 text-[#1B242C]"
    >
      <div className="flex items-start gap-3">
        <span className="w-9 h-9 rounded-lg bg-[#E8F0F6] text-[#0B3C5D] flex items-center justify-center shrink-0 mt-0.5">
          <ShieldCheck className="w-5 h-5" />
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <strong className="text-sm font-extrabold text-[#0B3C5D]">
              Protección de datos y cookies (Ley 19.628 / 21.719)
            </strong>
            {customizing && (
              <button
                type="button"
                onClick={() => setCustomizing(false)}
                aria-label="Cerrar configuración"
                className="p-1 text-[#64717A] hover:text-[#0B3C5D]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="text-xs text-[#4B5862] mt-1 leading-relaxed">
            Usamos almacenamiento técnico esencial para el funcionamiento del sitio. No instalamos
            cookies publicitarias invasivas. Puedes revisar nuestra{" "}
            <Link href="/privacidad" className="text-[#0B3C5D] font-bold underline">
              Política de Privacidad
            </Link>{" "}
            y{" "}
            <Link href="/cookies" className="text-[#0B3C5D] font-bold underline">
              Política de Cookies
            </Link>
            .
          </p>
        </div>
      </div>

      {customizing && (
        <div className="mt-4 pt-3 border-t border-[#E2E8EC] space-y-2.5 text-xs">
          <label className="flex items-start gap-2.5">
            <input type="checkbox" checked disabled className="mt-0.5 accent-[#0B3C5D]" />
            <span>
              <strong className="text-[#0B3C5D] block">Esenciales / Técnicas (Siempre activas)</strong>
              <span className="text-[#64717A]">Necesarias para seguridad, formularios y navegación básica.</span>
            </span>
          </label>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-0.5 accent-[#0B3C5D]"
            />
            <span>
              <strong className="text-[#0B3C5D] block">Analíticas de medición</strong>
              <span className="text-[#64717A]">Para medir visitas agregadas y mejorar contenidos SEO.</span>
            </span>
          </label>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="mt-0.5 accent-[#0B3C5D]"
            />
            <span>
              <strong className="text-[#0B3C5D] block">Marketing y campañas</strong>
              <span className="text-[#64717A]">Actualmente inactivas en este sitio.</span>
            </span>
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => save(false, false)}
          className="px-3.5 py-2 rounded-lg border border-[#CBD5DF] text-xs font-bold text-[#2E3532] hover:border-[#0B3C5D]"
        >
          Solo necesarias
        </button>
        {customizing ? (
          <button
            type="button"
            onClick={() => save(analytics, marketing)}
            className="px-4 py-2 rounded-lg bg-[#0B3C5D] hover:bg-[#072A42] text-xs font-bold text-white"
          >
            Guardar preferencias
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCustomizing(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0B3C5D]/30 text-xs font-bold text-[#0B3C5D] hover:bg-[#F3F7FA]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Configurar
          </button>
        )}
        <button
          type="button"
          onClick={() => save(true, true)}
          className="px-4 py-2 rounded-lg bg-[#F26722] hover:bg-[#D9551A] text-xs font-bold text-white"
        >
          Aceptar
        </button>
      </div>
    </aside>
  );
}
