import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  image?: string;
  waMessage?: string;
  waLabel?: string;
  breadcrumbLabel?: string;
}

export function PageBanner({
  eyebrow,
  title,
  highlight,
  description,
  waMessage,
  waLabel = "Cotizar por WhatsApp",
  breadcrumbLabel,
}: PageBannerProps) {
  return (
    <section className="bg-[#F3F7FA] border-b border-[#E2E8EC]">
      <div className="ic-container py-10 sm:py-16">
        {breadcrumbLabel && (
          <nav
            aria-label="Ruta de navegación"
            className="flex items-center gap-1.5 text-xs text-[#64717A] mb-5"
          >
            <Link href="/" className="hover:text-[#0B3C5D] font-medium">
              Inicio
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0B3C5D] font-semibold">{breadcrumbLabel}</span>
          </nav>
        )}

        <div className="max-w-3xl">
          <span className="ic-eyebrow mb-4">{eyebrow}</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0B3C5D]">
            {title}{" "}
            {highlight && <span className="text-[#F26722]">{highlight}</span>}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B5862] leading-relaxed max-w-2xl">
            {description}
          </p>
          {waMessage && (
            <div className="mt-6">
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B3C5D] hover:bg-[#072A42] text-white font-bold text-sm transition-colors"
              >
                <span>{waLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
