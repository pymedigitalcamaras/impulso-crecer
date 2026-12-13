"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data";

const SERVICE_OPTIONS = [
  "Plan Sin Movimiento ($10.000/mes)",
  "Plan Impulso Inicial ($20.000/mes)",
  "Plan Pyme Crecer ($50.000/mes)",
  "Plan Empresa Pro ($100.000/mes)",
  "Creación de Empresas (Desde $69.900)",
  "Inscripción de Marcas INAPI ($189.000)",
  "Planificación Tributaria / Diagnóstico ($49.000+)",
  "Inmigración y Trámites de Gobierno (SERMIG / Extranjeros)",
  "Otra consulta general",
];

export function ContactForm() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [servicio, setServicio] = useState(SERVICE_OPTIONS[1]);
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const waFollowUp = buildWhatsAppUrl(
    `Hola Impulso Crecer, soy ${nombre || "un cliente interesado"}. Tel: ${telefono}. Servicio de interés: ${servicio}. ${
      mensaje ? `Detalle: ${mensaje}` : ""
    }`
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, telefono, correo, servicio, mensaje, origen: "contacto-web" }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Ocurrió un error al enviar.");
      } else {
        setDone(true);
        setFeedback(data.message);
      }
    } catch {
      setError("No se pudo conectar. Puedes escribirnos directamente por WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="bg-[#0F1724] text-white rounded-2xl p-8 border border-[#E8A020]/50 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-extrabold">¡Gracias, {nombre}!</h3>
        <p className="text-sm text-slate-300">{feedback}</p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={waFollowUp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-extrabold text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Abrir WhatsApp ahora
          </a>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setMensaje("");
            }}
            className="px-5 py-3.5 rounded-xl border border-white/20 text-xs font-bold text-slate-300 hover:text-white"
          >
            Enviar otra consulta
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-lg shadow-slate-900/5 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Nombre completo *
          </label>
          <input
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Camila Rojas"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1724] focus:outline-none focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/20"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            WhatsApp / Celular *
          </label>
          <input
            type="tel"
            required
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Ej: +56 9 1234 5678"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1724] focus:outline-none focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Correo electrónico
          </label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="tu@correo.cl"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1724] focus:outline-none focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/20"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Servicio de interés *
          </label>
          <select
            value={servicio}
            onChange={(e) => setServicio(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1724] bg-white focus:outline-none focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/20"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Cuéntanos brevemente tu caso
        </label>
        <textarea
          rows={3}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Ej: Recién creé mi SpA y necesito contabilidad mensual / Quiero registrar mi marca / Necesito visa temporal..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F1724] focus:outline-none focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/20"
        />
      </div>

      {error && (
        <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0F1724] hover:bg-[#1C2A42] text-white font-extrabold text-sm transition-colors disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          {loading ? "Enviando..." : "Enviar solicitud"}
        </button>
        <a
          href={waFollowUp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#E8A020] hover:bg-[#F5B43B] text-[#0B1220] font-extrabold text-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Ir directo a WhatsApp
        </a>
      </div>
    </form>
  );
}
