"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl, HERO_SLIDES } from "@/lib/data";

const AUTOPLAY_MS = 6500;

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[active];
  const primaryHref = slide.primaryCta.isWhatsApp
    ? buildWhatsAppUrl(slide.primaryCta.waMessage || "Hola Impulso Crecer, necesito asesoría.")
    : slide.primaryCta.href;

  const goPrev = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative bg-[#0B1220] text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background images crossfade */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((item, idx) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.tabLabel}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              idx === active ? "opacity-45 scale-100" : "opacity-0 scale-105"
            }`}
          />
        ))}
        {/* Deep NAE-inspired navy vignette for high legibility on desktop and mobile */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/88 to-[#0B1220]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-[#0B1220]/40" />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8A020]/15 border border-[#E8A020]/40 text-[#F5B43B] text-xs font-bold uppercase tracking-wider mb-5">
            <ShieldCheck className="w-3.5 h-3.5" />
            {slide.eyebrow}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1] text-white">
            {slide.title}{" "}
            <span className="text-[#F5B43B]">{slide.highlight}</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed">
            {slide.description}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
            <a
              href={primaryHref}
              target={slide.primaryCta.isWhatsApp ? "_blank" : undefined}
              rel={slide.primaryCta.isWhatsApp ? "noopener noreferrer" : undefined}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#E8A020] hover:bg-[#F5B43B] text-[#0B1220] font-extrabold text-sm sm:text-base shadow-xl shadow-[#E8A020]/25 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              {slide.primaryCta.label}
            </a>

            <Link
              href={slide.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm sm:text-base backdrop-blur-sm transition-all"
            >
              {slide.secondaryCta.label}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mini badge + arrows */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {slide.badgeText}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Diapositiva anterior"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Siguiente diapositiva"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive bottom slider tabs (NAE style — clean on desktop and mobile) */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {HERO_SLIDES.map((item, idx) => {
            const isCurrent = idx === active;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`text-left px-4 py-3 rounded-xl border transition-all ${
                  isCurrent
                    ? "bg-[#18253E]/90 border-[#E8A020] text-white shadow-lg"
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#F5B43B]">0{idx + 1}</span>
                  <span
                    className={`h-1.5 rounded-full transition-all ${
                      isCurrent ? "w-8 bg-[#E8A020]" : "w-2 bg-white/20"
                    }`}
                  />
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold leading-snug line-clamp-1">
                  {item.tabLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
