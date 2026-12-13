import React from "react";
import { Check, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, type OfferItem } from "@/lib/data";

interface OfferCardProps {
  offer: OfferItem;
  dark?: boolean;
}

export function OfferCard({ offer, dark = false }: OfferCardProps) {
  const waHref = buildWhatsAppUrl(
    `Hola Impulso Crecer, quiero contratar o cotizar: ${offer.titulo} (${offer.precio_texto} ${offer.periodo}).`
  );

  const isPopular = offer.destacado;

  return (
    <article
      className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 ${
        isPopular
          ? "bg-[#0F1724] text-white border-2 border-[#E8A020] shadow-2xl shadow-[#0F1724]/25 lg:-translate-y-1.5"
          : dark
          ? "bg-[#141F33] text-white border border-white/10 hover:border-[#E8A020]/60"
          : "bg-white text-[#131C2B] border border-slate-200 hover:border-[#E8A020] hover:shadow-xl shadow-sm"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          {offer.etiqueta ? (
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                isPopular
                  ? "bg-[#E8A020] text-[#0B1220]"
                  : dark
                  ? "bg-[#E8A020]/15 text-[#F5B43B]"
                  : "bg-[#FEF3DC] text-[#9A5E04]"
              }`}
            >
              {isPopular && <Sparkles className="w-3 h-3" />}
              {offer.etiqueta}
            </span>
          ) : (
            <span />
          )}
        </div>

        <h3 className="text-xl font-extrabold tracking-tight">{offer.titulo}</h3>
        {offer.subtitulo && (
          <p
            className={`text-xs font-medium mt-1 ${
              isPopular || dark ? "text-slate-300" : "text-slate-500"
            }`}
          >
            {offer.subtitulo}
          </p>
        )}

        <div className="mt-5 pb-5 border-b border-current/10">
          <div className="flex items-baseline flex-wrap gap-x-1.5 gap-y-0.5 tabular-nums">
            <span
              className={`text-3xl font-extrabold tracking-tight ${
                isPopular ? "text-[#F5B43B]" : dark ? "text-[#F5B43B]" : "text-[#0F1724]"
              }`}
            >
              {offer.precio_texto}
            </span>
            {offer.periodo && (
              <span
                className={`text-xs font-semibold ${
                  isPopular || dark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {offer.periodo}
              </span>
            )}
          </div>
          <p
            className={`mt-2.5 text-sm leading-relaxed ${
              isPopular || dark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {offer.descripcion}
          </p>
        </div>

        <ul className="mt-5 space-y-2.5 text-sm">
          {offer.incluye.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  isPopular || dark
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span className={isPopular || dark ? "text-slate-200" : "text-slate-700"}>
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-extrabold text-sm transition-all ${
            isPopular
              ? "bg-[#E8A020] hover:bg-[#F5B43B] text-[#0B1220] shadow-lg shadow-[#E8A020]/25"
              : dark
              ? "bg-white/10 hover:bg-[#E8A020] text-white hover:text-[#0B1220]"
              : "bg-[#0F1724] hover:bg-[#E8A020] text-white hover:text-[#0B1220]"
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          Contratar por WhatsApp
        </a>
        {offer.nota_legal && (
          <p
            className={`mt-2.5 text-[11px] leading-snug text-center ${
              isPopular || dark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {offer.nota_legal}
          </p>
        )}
      </div>
    </article>
  );
}
