import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { buildWhatsAppUrl, type OfferItem } from "@/lib/data";

interface OfferCardProps {
  offer: OfferItem;
  image?: string;
}

export function OfferCard({ offer, image }: OfferCardProps) {
  const waHref = buildWhatsAppUrl(
    `Hola Impulso Crecer, quiero contratar o cotizar: ${offer.titulo} (${offer.precio_texto} ${offer.periodo}).`
  );

  const isPopular = offer.destacado;

  return (
    <article
      className={`bg-white rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 ${
        isPopular
          ? "border-2 border-[#0B3C5D] shadow-lg shadow-[#0B3C5D]/10"
          : "border border-[#E2E8EC] hover:border-[#0B3C5D]/50 hover:shadow-md"
      }`}
    >
      <div>
        {image && (
          <div className="relative aspect-[16/9] bg-[#E8F0F6] overflow-hidden border-b border-[#E2E8EC]">
            <img
              src={image}
              alt={offer.titulo}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        )}

        {isPopular && !image && (
          <div className="bg-[#0B3C5D] text-white text-[11px] font-mono-label font-semibold uppercase tracking-wider px-5 py-2 flex items-center justify-between">
            <span>Plan más elegido</span>
            <span className="text-[#FF9C66]">Recomendado</span>
          </div>
        )}

        <div className="p-6">
          {offer.etiqueta && (!isPopular || image) && (
            <div className="font-mono-label text-[10.5px] font-semibold uppercase tracking-wider text-[#D9551A] mb-2">
              {offer.etiqueta}
            </div>
          )}

          <h3 className="text-[19px] font-extrabold tracking-tight text-[#0B3C5D] leading-snug">
            {offer.titulo}
          </h3>
          {offer.subtitulo && (
            <p className="text-xs text-[#64717A] mt-1">{offer.subtitulo}</p>
          )}

          <div className="mt-4 pb-4 border-b border-[#E2E8EC]">
            <div className="flex items-baseline flex-wrap gap-x-1.5 gap-y-0.5 tabular-nums">
              <span className="text-[28px] font-extrabold tracking-tight text-[#0B3C5D]">
                {offer.precio_texto}
              </span>
              {offer.periodo && (
                <span className="text-xs font-medium text-[#64717A]">{offer.periodo}</span>
              )}
            </div>
            <p className="mt-2.5 text-[13.5px] text-[#4B5862] leading-relaxed">
              {offer.descripcion}
            </p>
          </div>

          <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#2E3532]">
            {offer.incluye.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1E9E5A] shrink-0 mt-0.5 stroke-[2.5]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-bold text-sm transition-colors ${
            isPopular
              ? "bg-[#F26722] hover:bg-[#D9551A] text-white"
              : "bg-[#0B3C5D] hover:bg-[#072A42] text-white"
          }`}
        >
          <span>Contratar por WhatsApp</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        {offer.nota_legal && (
          <p className="mt-2.5 text-[11px] leading-snug text-[#64717A]">{offer.nota_legal}</p>
        )}
      </div>
    </article>
  );
}
