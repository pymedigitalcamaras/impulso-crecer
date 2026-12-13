"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Hola Impulso Crecer, estoy en su sitio web y quiero cotizar un servicio."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp"
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 inline-flex items-center gap-2.5 bg-[#176B47] hover:bg-[#10593A] text-white rounded-full px-4 py-3.5 sm:px-5 shadow-xl shadow-black/25 transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:flex flex-col leading-tight text-left">
        <strong className="text-[13px] font-bold">WhatsApp</strong>
        <small className="text-[10px] opacity-85 font-normal">Cotice ahora</small>
      </span>
    </a>
  );
}
