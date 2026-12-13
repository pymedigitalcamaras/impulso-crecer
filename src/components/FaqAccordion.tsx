"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, Search, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, type GuideItem } from "@/lib/data";

interface FaqAccordionProps {
  guides: GuideItem[];
  showControls?: boolean;
  limit?: number;
}

const CATEGORIES = [
  "Todas",
  "Contabilidad y SII",
  "Empresas y Marcas",
  "Inmigración y Extranjeros",
  "Trámites de Gobierno",
];

export function FaqAccordion({ guides, showControls = true, limit }: FaqAccordionProps) {
  const [selectedCat, setSelectedCat] = useState("Todas");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(guides[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = guides.filter((g) => {
      const catOk = selectedCat === "Todas" || g.categoria === selectedCat;
      const qOk =
        !q ||
        g.pregunta.toLowerCase().includes(q) ||
        g.respuesta.toLowerCase().includes(q) ||
        g.categoria.toLowerCase().includes(q);
      return catOk && qOk;
    });
    return limit ? list.slice(0, limit) : list;
  }, [guides, selectedCat, query, limit]);

  return (
    <div className="space-y-6">
      {showControls && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca tu duda (ej: F29, sin movimiento, INAPI, visa SERMIG, extranjero)..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F1724] focus:outline-none focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/20"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all border ${
                  selectedCat === cat
                    ? "bg-[#0F1724] text-[#F5B43B] border-[#0F1724]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#E8A020]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <p className="text-slate-600 text-sm">
              No encontramos una guía exacta para &ldquo;{query}&rdquo;. Consúltanos directo y te respondemos en minutos.
            </p>
            <a
              href={buildWhatsAppUrl(`Hola Impulso Crecer, tengo esta consulta: ${query}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E8A020] text-[#0B1220] text-sm font-extrabold"
            >
              <MessageCircle className="w-4 h-4" />
              Preguntar por WhatsApp
            </a>
          </div>
        ) : (
          filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-white transition-all ${
                  isOpen ? "border-[#E8A020] shadow-md" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-wider text-[#B67408] bg-[#FEF3DC] px-2.5 py-0.5 rounded-full mb-1.5">
                      {item.categoria}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F1724]">
                      {item.pregunta}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#E8A020]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    <p>{item.respuesta}</p>
                    <a
                      href={buildWhatsAppUrl(
                        `Hola Impulso Crecer, leí la guía sobre "${item.pregunta}" y quiero asesoría.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9A5E04] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Consultar mi caso por WhatsApp →
                    </a>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
