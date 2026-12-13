import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  image: string;
  waMessage?: string;
  waLabel?: string;
}

export function PageBanner({
  eyebrow,
  title,
  highlight,
  description,
  image,
  waMessage,
  waLabel = "Consultar por WhatsApp",
}: PageBannerProps) {
  return (
    <section className="relative bg-[#0B1220] text-white overflow-hidden border-b border-white/10">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/92 to-[#0B1220]/60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#F5B43B] bg-[#E8A020]/15 border border-[#E8A020]/40 px-3.5 py-1.5 rounded-full mb-4">
            {eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {title}{" "}
            {highlight && <span className="text-[#F5B43B]">{highlight}</span>}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {description}
          </p>
          {waMessage && (
            <div className="mt-7">
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#E8A020] hover:bg-[#F5B43B] text-[#0B1220] font-extrabold text-sm shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                {waLabel}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
