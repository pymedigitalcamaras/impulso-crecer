"use client";

import React, { useMemo, useState } from "react";
import { Minus, Plus, Search, ArrowRight } from "lucide-react";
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
            <Search className="w-4 h-4 text-[#64717A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca tu duda (ej: F29, sin movimiento, INAPI, visa SERMIG, extranjero)..."
              className="w-full pl-11 pr-4 py-3 rounded-lg border border-[#CBD5DF] bg-white text-sm text-[#1B242C] focus:outline-none focus:border-[#0B3C5D]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors border ${
                  selectedCat === cat
                    ? "bg-[#0B3C5D] text-white border-[#0B3C5D]"
                    : "bg-white text-[#4B5862] border-[#E2E8EC] hover:border-[#0B3C5D]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Estilo editorial limpio con líneas finas (como Senko / NAE) */}
      <div className="bg-white rounded-2xl border border-[#E2E8EC] divide-y divide-[#E2E8EC] px-6">
        {filtered.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-[#4B5862] text-sm">
              No encontramos una respuesta para &ldquo;{query}&rdquo;. Consúltanos directo y te orientamos.
            </p>
            <a
              href={buildWhatsAppUrl(`Hola Impulso Crecer, tengo esta consulta: ${query}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B3C5D] text-white text-sm font-bold"
            >
              Preguntar por WhatsApp
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ) : (
          filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full text-left py-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="block font-mono-label text-[10.5px] font-semibold uppercase tracking-wider text-[#D9551A] mb-1">
                      {item.categoria}
                    </span>
                    <h3 className="text-[15.5px] sm:text-base font-bold text-[#0B3C5D]">
                      {item.pregunta}
                    </h3>
                  </div>
                  <span className="text-[#D9551A] shrink-0">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-5 text-sm text-[#4B5862] leading-relaxed">
                    <p>{item.respuesta}</p>
                    <a
                      href={buildWhatsAppUrl(
                        `Hola Impulso Crecer, leí sobre "${item.pregunta}" y quiero asesoría.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3C5D] hover:text-[#F26722]"
                    >
                      Consultar mi caso por WhatsApp
                      <ArrowRight className="w-3.5 h-3.5" />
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
