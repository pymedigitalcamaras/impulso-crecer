"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Hola Impulso Crecer, estoy en su sitio web y quiero hacer una consulta rápida."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a Impulso Crecer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-4 py-3.5 sm:px-5 rounded-full shadow-2xl shadow-black/40 transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 fill-white/15" />
      <span className="hidden sm:inline text-sm">WhatsApp directo</span>
    </a>
  );
}
