"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Percent,
  Receipt,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";

function formatCLP(value: number): string {
  if (!Number.isFinite(value)) return "$0";
  return "$" + Math.round(value).toLocaleString("es-CL");
}

type ToolTab = "cotizador" | "iva" | "honorarios" | "margen";

export function InteractiveTools() {
  const [tab, setTab] = useState<ToolTab>("cotizador");

  const [tieneMovimiento, setTieneMovimiento] = useState<"no" | "bajo" | "medio" | "alto">("bajo");
  const [trabajadores, setTrabajadores] = useState<"0" | "1-2" | "3-6" | "7+">("0");
  const [necesitaExtra, setNecesitaExtra] = useState<string[]>([]);

  const recommendation = useMemo(() => {
    if (tieneMovimiento === "no" && trabajadores === "0") {
      return {
        plan: "Plan Sin Movimiento",
        precio: "$10.000 / mes",
        motivo:
          "Mantén tu sociedad al día ante el SII declarando F29 sin movimiento sin pagar de más.",
      };
    }
    if (tieneMovimiento === "bajo" && trabajadores === "0") {
      return {
        plan: "Plan Impulso Inicial",
        precio: "$20.000 / mes",
        motivo:
          "Ideal para clientes pequeños y microempresas con bajo volumen documental mensual.",
      };
    }
    if (
      (tieneMovimiento === "medio" || trabajadores === "1-2") &&
      tieneMovimiento !== "alto" &&
      trabajadores !== "7+" &&
      trabajadores !== "3-6"
    ) {
      return {
        plan: "Plan Pyme Crecer",
        precio: "$50.000 / mes",
        motivo:
          "Contabilidad completa, F29, pre-balance, control de PPM y gestión laboral básica.",
      };
    }
    return {
      plan: "Plan Empresa Pro",
      precio: "$100.000 / mes",
      motivo:
        "Pensado para operaciones consolidadas con nómina y planificación tributaria preventiva.",
    };
  }, [tieneMovimiento, trabajadores]);

  const toggleExtra = (label: string) => {
    setNecesitaExtra((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const cotizadorWaUrl = buildWhatsAppUrl(
    `Hola Impulso Crecer, usé el Cotizador Web y me recomendó el ${recommendation.plan} (${recommendation.precio}). Movimiento: ${tieneMovimiento}, Trabajadores: ${trabajadores}${
      necesitaExtra.length ? `. Adicionales: ${necesitaExtra.join(", ")}` : ""
    }.`
  );

  // IVA 19%
  const [ivaAmount, setIvaAmount] = useState<string>("100000");
  const [ivaMode, setIvaMode] = useState<"neto-a-bruto" | "bruto-a-neto">("neto-a-bruto");

  const ivaCalc = useMemo(() => {
    const raw = parseFloat(ivaAmount.replace(/[^0-9.]/g, "")) || 0;
    if (ivaMode === "neto-a-bruto") {
      return { neto: raw, iva: raw * 0.19, bruto: raw * 1.19 };
    }
    const neto = raw / 1.19;
    return { neto, iva: raw - neto, bruto: raw };
  }, [ivaAmount, ivaMode]);

  // Honorarios 15,25%
  const RETENCION = 0.1525;
  const [honAmount, setHonAmount] = useState<string>("500000");
  const [honMode, setHonMode] = useState<"liquido-a-bruto" | "bruto-a-liquido">("liquido-a-bruto");

  const honCalc = useMemo(() => {
    const raw = parseFloat(honAmount.replace(/[^0-9.]/g, "")) || 0;
    if (honMode === "liquido-a-bruto") {
      const bruto = raw / (1 - RETENCION);
      return { bruto, retencion: bruto - raw, liquido: raw };
    }
    const retencion = raw * RETENCION;
    return { bruto: raw, retencion, liquido: raw - retencion };
  }, [honAmount, honMode]);

  // Precio de Venta y Margen
  const [costoNeto, setCostoNeto] = useState<string>("15000");
  const [margenPct, setMargenPct] = useState<string>("40");
  const [comisionPct, setComisionPct] = useState<string>("2.95");

  const margenCalc = useMemo(() => {
    const costo = parseFloat(costoNeto.replace(/[^0-9.]/g, "")) || 0;
    const margen = Math.min(90, Math.max(0, parseFloat(margenPct) || 0)) / 100;
    const comision = Math.min(25, Math.max(0, parseFloat(comisionPct) || 0)) / 100;
    const ventaNeta = costo * (1 + margen);
    const precioConIva = ventaNeta * 1.19;
    const precioFinalConComision = comision < 1 ? precioConIva / (1 - comision) : precioConIva;
    return {
      ventaNeta,
      ivaDebito: ventaNeta * 0.19,
      gananciaNeta: ventaNeta - costo,
      precioFinalConComision,
    };
  }, [costoNeto, margenPct, comisionPct]);

  return (
    <div
      id="calculadoras"
      className="bg-white rounded-2xl border border-[#E2E8EC] shadow-sm overflow-hidden"
    >
      {/* Tabs limpias estilo NAE */}
      <div className="bg-[#F3F7FA] border-b border-[#E2E8EC] p-2.5 grid grid-cols-2 lg:grid-cols-4 gap-2">
        {[
          { id: "cotizador", label: "Cotizador de Plan", icon: SlidersHorizontal },
          { id: "iva", label: "Calculadora IVA (19%)", icon: Percent },
          { id: "honorarios", label: "Boleta Honorarios", icon: Receipt },
          { id: "margen", label: "Precio de Venta", icon: TrendingUp },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as ToolTab)}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                active
                  ? "bg-[#0B3C5D] text-white shadow-sm"
                  : "bg-white text-[#2E3532] border border-[#E2E8EC] hover:border-[#0B3C5D]/40 hover:text-[#0B3C5D]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-8">
        {tab === "cotizador" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#0B3C5D] mb-2.5">
                  01 · ¿Cuál es el movimiento mensual de tu empresa?
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: "no", label: "Sin movimiento", sub: "0 ventas / inactiva" },
                    { id: "bajo", label: "Bajo movimiento", sub: "Cliente pequeño / partiendo" },
                    { id: "medio", label: "PyME activa", sub: "Facturación constante" },
                    { id: "alto", label: "Empresa consolidada", sub: "Alto volumen mensual" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTieneMovimiento(opt.id as typeof tieneMovimiento)}
                      className={`text-left p-3.5 rounded-xl border transition-all ${
                        tieneMovimiento === opt.id
                          ? "border-[#0B3C5D] bg-[#E8F0F6]/70 ring-1 ring-[#0B3C5D]"
                          : "border-[#E2E8EC] hover:border-[#0B3C5D]/40 bg-white"
                      }`}
                    >
                      <div className="text-sm font-bold text-[#0B3C5D]">{opt.label}</div>
                      <div className="text-xs text-[#64717A] mt-0.5">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#0B3C5D] mb-2.5">
                  02 · ¿Cuántos trabajadores con contrato tienes?
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {(["0", "1-2", "3-6", "7+"] as const).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setTrabajadores(num)}
                      className={`py-2.5 px-3 rounded-lg border text-sm font-bold transition-colors ${
                        trabajadores === num
                          ? "border-[#0B3C5D] bg-[#0B3C5D] text-white"
                          : "border-[#E2E8EC] text-[#2E3532] hover:border-[#0B3C5D]/40"
                      }`}
                    >
                      {num === "0" ? "Ninguno" : num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#0B3C5D] mb-2.5">
                  03 · Servicios adicionales (Opcional)
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Crear Empresa",
                    "Inscribir Marca (INAPI)",
                    "Planificación Tributaria",
                    "Inmigración / SERMIG",
                  ].map((extra) => {
                    const selected = necesitaExtra.includes(extra);
                    return (
                      <button
                        key={extra}
                        type="button"
                        onClick={() => toggleExtra(extra)}
                        className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-colors ${
                          selected
                            ? "bg-[#E8F0F6] border-[#0B3C5D] text-[#0B3C5D]"
                            : "bg-white border-[#E2E8EC] text-[#4B5862] hover:border-[#0B3C5D]/40"
                        }`}
                      >
                        {selected ? "✓ " : "+ "}
                        {extra}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0B3C5D] text-white rounded-2xl p-6">
              <div className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-wider text-[#FF9C66] mb-2">
                <CheckCircle2 className="w-4 h-4" />
                Plan recomendado
              </div>
              <h3 className="text-2xl font-extrabold">{recommendation.plan}</h3>
              <div className="text-3xl font-extrabold text-white mt-2 tabular-nums">
                {recommendation.precio}
              </div>
              <p className="text-sm text-slate-200 mt-3 leading-relaxed">
                {recommendation.motivo}
              </p>

              {necesitaExtra.length > 0 && (
                <div className="mt-4 p-3 rounded-lg bg-white/10 text-xs text-slate-100">
                  <strong className="text-[#FF9C66]">Adicionales:</strong>{" "}
                  {necesitaExtra.join(" · ")}
                </div>
              )}

              <a
                href={cotizadorWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#F26722] hover:bg-[#D9551A] text-white font-bold text-sm transition-colors"
              >
                <span>Contratar este plan por WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <p className="mt-2.5 text-[11px] text-slate-300 text-center">
                Se abre WhatsApp con tu simulación ya lista.
              </p>
            </div>
          </div>
        )}

        {tab === "iva" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h3 className="text-xl font-extrabold text-[#0B3C5D] flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#F26722]" />
                  Calculadora de IVA Chile (19%)
                </h3>
                <p className="text-sm text-[#64717A] mt-1">
                  Calcula al instante valor neto, IVA 19% y total bruto para tus facturas o boletas.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIvaMode("neto-a-bruto")}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold border ${
                    ivaMode === "neto-a-bruto"
                      ? "bg-[#0B3C5D] text-white border-[#0B3C5D]"
                      : "bg-[#F3F7FA] text-[#2E3532] border-[#E2E8EC]"
                  }`}
                >
                  Sumar IVA (Neto → Bruto)
                </button>
                <button
                  type="button"
                  onClick={() => setIvaMode("bruto-a-neto")}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold border ${
                    ivaMode === "bruto-a-neto"
                      ? "bg-[#0B3C5D] text-white border-[#0B3C5D]"
                      : "bg-[#F3F7FA] text-[#2E3532] border-[#E2E8EC]"
                  }`}
                >
                  Desglosar IVA (Bruto → Neto)
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4B5862] mb-1.5">
                  {ivaMode === "neto-a-bruto"
                    ? "Ingresa el monto Neto (CLP)"
                    : "Ingresa el monto Bruto con IVA (CLP)"}
                </label>
                <input
                  type="number"
                  min={0}
                  value={ivaAmount}
                  onChange={(e) => setIvaAmount(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[#CBD5DF] text-lg font-bold text-[#0B3C5D] tabular-nums focus:outline-none focus:border-[#0B3C5D]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F3F7FA] rounded-xl p-6 border border-[#E2E8EC] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#DCE4EA]">
                <span className="text-sm font-semibold text-[#4B5862]">Valor Neto</span>
                <span className="text-xl font-extrabold text-[#0B3C5D] tabular-nums">
                  {formatCLP(ivaCalc.neto)}
                </span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-[#DCE4EA]">
                <span className="text-sm font-semibold text-[#4B5862]">IVA (19%)</span>
                <span className="text-xl font-extrabold text-[#D9551A] tabular-nums">
                  {formatCLP(ivaCalc.iva)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-base font-extrabold text-[#0B3C5D]">Total Bruto</span>
                <span className="text-3xl font-extrabold text-[#0B3C5D] tabular-nums">
                  {formatCLP(ivaCalc.bruto)}
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === "honorarios" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h3 className="text-xl font-extrabold text-[#0B3C5D] flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-[#F26722]" />
                  Calculadora Boleta de Honorarios (15,25%)
                </h3>
                <p className="text-sm text-[#64717A] mt-1">
                  Calcula cuánto emitir o cuánto recibirás líquido con la retención vigente (Ley 21.133).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setHonMode("liquido-a-bruto")}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold border ${
                    honMode === "liquido-a-bruto"
                      ? "bg-[#0B3C5D] text-white border-[#0B3C5D]"
                      : "bg-[#F3F7FA] text-[#2E3532] border-[#E2E8EC]"
                  }`}
                >
                  Pacté un monto Líquido
                </button>
                <button
                  type="button"
                  onClick={() => setHonMode("bruto-a-liquido")}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold border ${
                    honMode === "bruto-a-liquido"
                      ? "bg-[#0B3C5D] text-white border-[#0B3C5D]"
                      : "bg-[#F3F7FA] text-[#2E3532] border-[#E2E8EC]"
                  }`}
                >
                  Emito por monto Bruto
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4B5862] mb-1.5">
                  {honMode === "liquido-a-bruto"
                    ? "¿Cuánto quieres recibir líquido? (CLP)"
                    : "¿Por qué monto bruto emitirás la boleta? (CLP)"}
                </label>
                <input
                  type="number"
                  min={0}
                  value={honAmount}
                  onChange={(e) => setHonAmount(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[#CBD5DF] text-lg font-bold text-[#0B3C5D] tabular-nums focus:outline-none focus:border-[#0B3C5D]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F3F7FA] rounded-xl p-6 border border-[#E2E8EC] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#DCE4EA]">
                <span className="text-sm font-semibold text-[#4B5862]">Monto Bruto de Boleta</span>
                <span className="text-2xl font-extrabold text-[#0B3C5D] tabular-nums">
                  {formatCLP(honCalc.bruto)}
                </span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-[#DCE4EA]">
                <span className="text-sm font-semibold text-[#4B5862]">Retención SII (15,25%)</span>
                <span className="text-xl font-extrabold text-[#D9551A] tabular-nums">
                  - {formatCLP(honCalc.retencion)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-base font-extrabold text-[#0B3C5D]">Líquido a Recibir</span>
                <span className="text-3xl font-extrabold text-[#1E9E5A] tabular-nums">
                  {formatCLP(honCalc.liquido)}
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === "margen" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#0B3C5D] flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#F26722]" />
                  Calculadora de Precio de Venta y Margen
                </h3>
                <p className="text-sm text-[#64717A] mt-1">
                  Define a cuánto vender sumando tu margen, el IVA 19% y la comisión de tarjeta.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#4B5862] mb-1">Costo Neto ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={costoNeto}
                    onChange={(e) => setCostoNeto(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#CBD5DF] font-bold text-[#0B3C5D] tabular-nums focus:outline-none focus:border-[#0B3C5D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4B5862] mb-1">Margen (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    value={margenPct}
                    onChange={(e) => setMargenPct(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#CBD5DF] font-bold text-[#0B3C5D] tabular-nums focus:outline-none focus:border-[#0B3C5D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4B5862] mb-1">Comisión POS (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    step="0.1"
                    value={comisionPct}
                    onChange={(e) => setComisionPct(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#CBD5DF] font-bold text-[#0B3C5D] tabular-nums focus:outline-none focus:border-[#0B3C5D]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F3F7FA] rounded-xl p-6 border border-[#E2E8EC] space-y-3.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#4B5862] font-medium">Precio Neto + Ganancia</span>
                <span className="font-bold text-[#0B3C5D] tabular-nums">
                  {formatCLP(margenCalc.ventaNeta)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#4B5862] font-medium">IVA Débito (19%)</span>
                <span className="font-bold text-[#D9551A] tabular-nums">
                  {formatCLP(margenCalc.ivaDebito)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm pb-3 border-b border-[#DCE4EA]">
                <span className="text-[#4B5862] font-medium">Ganancia Neta por unidad</span>
                <span className="font-extrabold text-[#1E9E5A] tabular-nums">
                  {formatCLP(margenCalc.gananciaNeta)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <div>
                  <div className="text-sm font-extrabold text-[#0B3C5D]">Precio Sugerido Público</div>
                  <div className="text-[11px] text-[#64717A]">Incluye IVA 19% + comisión tarjeta</div>
                </div>
                <span className="text-3xl font-extrabold text-[#0B3C5D] tabular-nums">
                  {formatCLP(margenCalc.precioFinalConComision)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
