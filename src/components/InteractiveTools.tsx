"use client";

import React, { useMemo, useState } from "react";
import {
  Calculator,
  CheckCircle2,
  MessageCircle,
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

  // 1. Cotizador Rápido de Plan Contable
  const [tieneMovimiento, setTieneMovimiento] = useState<"no" | "bajo" | "medio" | "alto">("bajo");
  const [trabajadores, setTrabajadores] = useState<"0" | "1-2" | "3-6" | "7+">("0");
  const [necesitaExtra, setNecesitaExtra] = useState<string[]>([]);

  const recommendation = useMemo(() => {
    if (tieneMovimiento === "no" && trabajadores === "0") {
      return {
        plan: "Plan Sin Movimiento",
        precio: "$10.000 / mes",
        motivo: "Ideal para mantener tu sociedad al día ante el SII sin pagar de más mientras no facturas.",
      };
    }
    if (tieneMovimiento === "bajo" && trabajadores === "0") {
      return {
        plan: "Plan Impulso Inicial",
        precio: "$20.000 / mes",
        motivo: "Perfecto para clientes pequeños y microempresas con bajo movimiento documental.",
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
        motivo: "Nuestro plan más elegido: contabilidad completa, F29, pre-balance y apoyo laboral.",
      };
    }
    return {
      plan: "Plan Empresa Pro",
      precio: "$100.000 / mes",
      motivo: "Recomendado para operaciones de mayor volumen, equipo de trabajo y planificación tributaria.",
    };
  }, [tieneMovimiento, trabajadores]);

  const toggleExtra = (label: string) => {
    setNecesitaExtra((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const cotizadorWaUrl = buildWhatsAppUrl(
    `Hola Impulso Crecer, usé el Cotizador Web y me recomendó el ${recommendation.plan} (${recommendation.precio}). Movimiento: ${tieneMovimiento}, Trabajadores: ${trabajadores}${
      necesitaExtra.length ? `. También me interesa: ${necesitaExtra.join(", ")}` : ""
    }.`
  );

  // 2. Calculadora de IVA Chile (19%)
  const [ivaAmount, setIvaAmount] = useState<string>("100000");
  const [ivaMode, setIvaMode] = useState<"neto-a-bruto" | "bruto-a-neto">("neto-a-bruto");

  const ivaCalc = useMemo(() => {
    const raw = parseFloat(ivaAmount.replace(/[^0-9.]/g, "")) || 0;
    if (ivaMode === "neto-a-bruto") {
      const neto = raw;
      const iva = neto * 0.19;
      return { neto, iva, bruto: neto + iva };
    }
    const bruto = raw;
    const neto = bruto / 1.19;
    const iva = bruto - neto;
    return { neto, iva, bruto };
  }, [ivaAmount, ivaMode]);

  // 3. Calculadora Boleta de Honorarios (15,25% vigente Ley 21.133)
  const RETENCION = 0.1525;
  const [honAmount, setHonAmount] = useState<string>("500000");
  const [honMode, setHonMode] = useState<"liquido-a-bruto" | "bruto-a-liquido">("liquido-a-bruto");

  const honCalc = useMemo(() => {
    const raw = parseFloat(honAmount.replace(/[^0-9.]/g, "")) || 0;
    if (honMode === "liquido-a-bruto") {
      const liquido = raw;
      const bruto = liquido / (1 - RETENCION);
      const retencion = bruto - liquido;
      return { bruto, retencion, liquido };
    }
    const bruto = raw;
    const retencion = bruto * RETENCION;
    const liquido = bruto - retencion;
    return { bruto, retencion, liquido };
  }, [honAmount, honMode]);

  // 4. Calculadora Precio de Venta y Margen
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
    const gananciaNeta = ventaNeta - costo;
    const ivaDebito = ventaNeta * 0.19;
    return { ventaNeta, ivaDebito, precioConIva, precioFinalConComision, gananciaNeta };
  }, [costoNeto, margenPct, comisionPct]);

  return (
    <div
      id="calculadoras"
      className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5 overflow-hidden"
    >
      {/* Tabs Header */}
      <div className="bg-[#0F1724] p-3 sm:p-4 grid grid-cols-2 lg:grid-cols-4 gap-2">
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
              className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                active
                  ? "bg-[#E8A020] text-[#0B1220] shadow-md"
                  : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Body */}
      <div className="p-6 sm:p-8">
        {tab === "cotizador" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#C9820B] mb-2">
                  Paso 1 · ¿Cuál es el movimiento mensual de tu empresa?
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
                          ? "border-[#E8A020] bg-[#FEF9EE] ring-1 ring-[#E8A020]"
                          : "border-slate-200 hover:border-slate-300 bg-white"
                      }`}
                    >
                      <div className="text-sm font-bold text-[#0F1724]">{opt.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#C9820B] mb-2">
                  Paso 2 · ¿Cuántos trabajadores con contrato tienes?
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {(["0", "1-2", "3-6", "7+"] as const).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setTrabajadores(num)}
                      className={`py-2.5 px-3 rounded-xl border text-sm font-bold transition-all ${
                        trabajadores === num
                          ? "border-[#E8A020] bg-[#0F1724] text-[#F5B43B]"
                          : "border-slate-200 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {num === "0" ? "Ninguno" : num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#C9820B] mb-2">
                  Paso 3 · ¿También necesitas alguno de estos servicios? (Opcional)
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
                        className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                          selected
                            ? "bg-[#E8A020]/15 border-[#E8A020] text-[#9A5E04]"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300"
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

            {/* Recommendation Result Box */}
            <div className="lg:col-span-5 bg-[#0F1724] text-white rounded-2xl p-6 border border-[#E8A020]/40 shadow-xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5B43B] mb-2">
                <CheckCircle2 className="w-4 h-4" />
                Plan recomendado para ti
              </div>
              <h3 className="text-2xl font-extrabold">{recommendation.plan}</h3>
              <div className="text-3xl font-extrabold text-[#F5B43B] mt-2 tabular-nums">
                {recommendation.precio}
              </div>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                {recommendation.motivo}
              </p>

              {necesitaExtra.length > 0 && (
                <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200">
                  <strong className="text-[#F5B43B]">Servicios adicionales incluidos en tu consulta:</strong>{" "}
                  {necesitaExtra.join(" · ")}
                </div>
              )}

              <a
                href={cotizadorWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#E8A020] hover:bg-[#F5B43B] text-[#0B1220] font-extrabold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Contratar este plan por WhatsApp
              </a>
              <p className="mt-2.5 text-[11px] text-slate-400 text-center">
                Se abrirá WhatsApp con tu diagnóstico ya escrito. Sin compromiso.
              </p>
            </div>
          </div>
        )}

        {tab === "iva" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h3 className="text-xl font-extrabold text-[#0F1724] flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#E8A020]" />
                  Calculadora de IVA Chile (19%)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Calcula al instante el valor neto, el 19% de IVA y el total bruto para tus facturas o boletas.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIvaMode("neto-a-bruto")}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border ${
                    ivaMode === "neto-a-bruto"
                      ? "bg-[#0F1724] text-[#F5B43B] border-[#0F1724]"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                >
                  Sumar IVA (Neto → Bruto)
                </button>
                <button
                  type="button"
                  onClick={() => setIvaMode("bruto-a-neto")}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border ${
                    ivaMode === "bruto-a-neto"
                      ? "bg-[#0F1724] text-[#F5B43B] border-[#0F1724]"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                >
                  Desglosar IVA (Bruto → Neto)
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  {ivaMode === "neto-a-bruto" ? "Ingresa el monto Neto (CLP)" : "Ingresa el monto Bruto con IVA (CLP)"}
                </label>
                <input
                  type="number"
                  min={0}
                  value={ivaAmount}
                  onChange={(e) => setIvaAmount(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-300 text-lg font-bold text-[#0F1724] tabular-nums focus:outline-none focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/20"
                  placeholder="Ej: 100000"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F6F4EF] rounded-2xl p-6 border border-[#E3DDD1] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-300/60">
                <span className="text-sm font-semibold text-slate-600">Valor Neto</span>
                <span className="text-xl font-extrabold text-[#0F1724] tabular-nums">
                  {formatCLP(ivaCalc.neto)}
                </span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-300/60">
                <span className="text-sm font-semibold text-slate-600">IVA (19%)</span>
                <span className="text-xl font-extrabold text-[#C9820B] tabular-nums">
                  {formatCLP(ivaCalc.iva)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-base font-extrabold text-[#0F1724]">Total Bruto</span>
                <span className="text-3xl font-extrabold text-[#0F1724] tabular-nums">
                  {formatCLP(ivaCalc.bruto)}
                </span>
              </div>
              <p className="text-xs text-slate-500 pt-2">
                ¿Necesitas ayuda declarando tu F29 mensual sin errores?{" "}
                <a
                  href={buildWhatsAppUrl("Hola Impulso Crecer, quiero asesoría para mi F29 e IVA mensual.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#9A5E04] underline"
                >
                  Consúltanos por WhatsApp →
                </a>
              </p>
            </div>
          </div>
        )}

        {tab === "honorarios" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h3 className="text-xl font-extrabold text-[#0F1724] flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-[#E8A020]" />
                  Calculadora Boleta de Honorarios (15,25%)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Calcula exactamente cuánto emitir o cuánto recibirás líquido con la tasa de retención vigente (Ley 21.133).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setHonMode("liquido-a-bruto")}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border ${
                    honMode === "liquido-a-bruto"
                      ? "bg-[#0F1724] text-[#F5B43B] border-[#0F1724]"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                >
                  Pacté un monto Líquido
                </button>
                <button
                  type="button"
                  onClick={() => setHonMode("bruto-a-liquido")}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border ${
                    honMode === "bruto-a-liquido"
                      ? "bg-[#0F1724] text-[#F5B43B] border-[#0F1724]"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                >
                  Emito por monto Bruto
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  {honMode === "liquido-a-bruto"
                    ? "¿Cuánto quieres recibir líquido en tu cuenta? (CLP)"
                    : "¿Por qué monto bruto emitirás la boleta? (CLP)"}
                </label>
                <input
                  type="number"
                  min={0}
                  value={honAmount}
                  onChange={(e) => setHonAmount(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-300 text-lg font-bold text-[#0F1724] tabular-nums focus:outline-none focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/20"
                  placeholder="Ej: 500000"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F6F4EF] rounded-2xl p-6 border border-[#E3DDD1] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-300/60">
                <span className="text-sm font-semibold text-slate-600">Monto Bruto de la Boleta</span>
                <span className="text-2xl font-extrabold text-[#0F1724] tabular-nums">
                  {formatCLP(honCalc.bruto)}
                </span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-300/60">
                <span className="text-sm font-semibold text-slate-600">Retención SII (15,25%)</span>
                <span className="text-xl font-extrabold text-[#C9820B] tabular-nums">
                  - {formatCLP(honCalc.retencion)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-base font-extrabold text-[#0F1724]">Monto Líquido a Recibir</span>
                <span className="text-3xl font-extrabold text-emerald-700 tabular-nums">
                  {formatCLP(honCalc.liquido)}
                </span>
              </div>
              <p className="text-xs text-slate-500 pt-2">
                ¿Emitiendo muchas boletas al año? Evaluemos si te conviene pasar a empresa (SpA / EIRL) y ahorrar impuestos.{" "}
                <a
                  href={buildWhatsAppUrl("Hola Impulso Crecer, quiero evaluar si me conviene crear una empresa en vez de boletear.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#9A5E04] underline"
                >
                  Evaluar por WhatsApp →
                </a>
              </p>
            </div>
          </div>
        )}

        {tab === "margen" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#0F1724] flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#E8A020]" />
                  Calculadora de Precio de Venta y Margen
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Calcula a cuánto vender tu producto o servicio sin perder plata con el IVA ni las comisiones de tarjeta.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Costo Neto ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={costoNeto}
                    onChange={(e) => setCostoNeto(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold tabular-nums focus:outline-none focus:border-[#E8A020]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Margen (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    value={margenPct}
                    onChange={(e) => setMargenPct(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold tabular-nums focus:outline-none focus:border-[#E8A020]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">Comisión POS (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    step="0.1"
                    value={comisionPct}
                    onChange={(e) => setComisionPct(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold tabular-nums focus:outline-none focus:border-[#E8A020]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F6F4EF] rounded-2xl p-6 border border-[#E3DDD1] space-y-3.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 font-medium">Precio Neto + Ganancia</span>
                <span className="font-bold text-[#0F1724] tabular-nums">{formatCLP(margenCalc.ventaNeta)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 font-medium">IVA Débito (19%)</span>
                <span className="font-bold text-[#C9820B] tabular-nums">{formatCLP(margenCalc.ivaDebito)}</span>
              </div>
              <div className="flex items-center justify-between text-sm pb-3 border-b border-slate-300/60">
                <span className="text-slate-600 font-medium">Ganancia Neta por unidad</span>
                <span className="font-extrabold text-emerald-700 tabular-nums">{formatCLP(margenCalc.gananciaNeta)}</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <div>
                  <div className="text-sm font-extrabold text-[#0F1724]">Precio Sugerido al Público</div>
                  <div className="text-[11px] text-slate-500">Incluye IVA 19% + comisión pago electrónico</div>
                </div>
                <span className="text-3xl font-extrabold text-[#0F1724] tabular-nums">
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
