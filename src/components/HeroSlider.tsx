"use client";

import React, { useCallback, useEffect, useState, type TouchEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { buildWhatsAppUrl, HERO_SLIDES } from "@/lib/data";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const next = useCallback(
    () => setIndex((v) => (v + 1) % HERO_SLIDES.length),
    []
  );
  const previous = () =>
    setIndex((v) => (v - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    if (paused || hovered) return;
    const timer = window.setInterval(next, 7000);
    return () => window.clearInterval(timer);
  }, [next, paused, hovered]);

  const handleTouchStart = (e: TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const dist = touchStart - touchEnd;
    if (dist > 45) next();
    if (dist < -45) previous();
    setTouchStart(null);
    setTouchEnd(null);
  };

  const activeSlide = HERO_SLIDES[index] ?? HERO_SLIDES[0];
  const activeTheme = activeSlide.theme ?? "light";

  return (
    <section
      className={`ic-hero ${activeTheme === "dark" ? "ic-hero-dark" : ""}`}
      aria-roledescription="carrusel"
      aria-label="Servicios principales de Impulso Crecer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {HERO_SLIDES.map((slide, slideIdx) => {
        const isActive = slideIdx === index;
        const theme = slide.theme ?? "light";
        const ctaHref = slide.primaryCta.isWhatsApp
          ? buildWhatsAppUrl(slide.primaryCta.waMessage || "Hola Impulso Crecer, quiero cotizar.")
          : slide.primaryCta.href;

        return (
          <div
            key={slide.id}
            className={`ic-hero-slide ic-hero-slide-${theme} ${isActive ? "active" : ""}`}
            aria-hidden={!isActive}
          >
            <div className="ic-hero-media">
              <img
                src={slide.image}
                alt={slide.tabLabel}
                loading={slideIdx === 0 ? "eager" : "lazy"}
              />
            </div>
            <div className={`ic-hero-overlay ic-hero-overlay-${theme}`} />

            <div className="ic-hero-inner">
              <div className={`ic-hero-copy ic-hero-copy-${theme}`}>
                <span className="ic-hero-eyebrow">{slide.eyebrow}</span>
                <h1>
                  {slide.title} {slide.highlight}
                </h1>
                <p>{slide.description}</p>

                <div className="flex flex-wrap items-center gap-3">
                  {slide.primaryCta.isWhatsApp ? (
                    <a
                      href={ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors w-full sm:w-auto ${
                        theme === "light"
                          ? "bg-[#0B3C5D] hover:bg-[#072A42] text-white"
                          : "bg-[#F26722] hover:bg-[#D9551A] text-white"
                      }`}
                    >
                      <span>{slide.primaryCta.label}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={ctaHref}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors w-full sm:w-auto ${
                        theme === "light"
                          ? "bg-[#0B3C5D] hover:bg-[#072A42] text-white"
                          : "bg-[#F26722] hover:bg-[#D9551A] text-white"
                      }`}
                    >
                      <span>{slide.primaryCta.label}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}

                  <Link
                    href={slide.secondaryCta.href}
                    className={`hidden sm:inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline ${
                      theme === "light" ? "text-[#0B3C5D]" : "text-white/90"
                    }`}
                  >
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controles flotantes compactos idénticos a senko.cl */}
      <div className={`ic-hero-controls ic-hero-controls-${activeTheme}`}>
        <button
          type="button"
          className="ic-hero-arrow"
          onClick={previous}
          aria-label="Diapositiva anterior"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-1.5" aria-label="Seleccionar diapositiva">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`ic-hero-dot ${i === index ? "active" : ""}`}
              aria-label={`Ver diapositiva ${i + 1}`}
            />
          ))}
        </div>

        <span
          className={`hidden md:inline-flex font-mono-label text-[11px] tabular-nums ml-1 ${
            activeTheme === "light" ? "text-[#0B3C5D]" : "text-white/85"
          }`}
        >
          {String(index + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}
        </span>

        <button
          type="button"
          className="ic-hero-arrow"
          onClick={next}
          aria-label="Siguiente diapositiva"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          className="ic-hero-arrow hidden md:grid"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
        >
          {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        </button>
      </div>
    </section>
  );
}
