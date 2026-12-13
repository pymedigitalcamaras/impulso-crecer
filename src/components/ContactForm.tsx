"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";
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
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot antispam
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const waFollowUp = buildWhatsAppUrl(
    `Hola Impulso Crecer, soy ${nombre || "un cliente interesado"}. Tel: ${telefono}. Servicio: ${servicio}. ${
      mensaje ? `Detalle: ${mensaje}` : ""
    }`
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!consent) {
      setError("Debes aceptar la Política de Privacidad y Protección de Datos para enviar tu solicitud.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          telefono,
          correo,
          servicio,
          mensaje,
          consent,
          website,
          origen: "contacto-web",
        }),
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
      <div className="bg-[#F3F7FA] rounded-2xl p-8 border border-[#E2E8EC] text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#1E9E5A]/15 text-[#1E9E5A] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-extrabold text-[#0B3C5D]">¡Recibimos tu solicitud, {nombre}!</h3>
        <p className="text-sm text-[#4B5862]">{feedback}</p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={waFollowUp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#176B47] hover:bg-[#10593A] text-white font-bold text-sm"
          >
            Abrir WhatsApp ahora
            <ArrowRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setMensaje("");
            }}
            className="px-5 py-3 rounded-lg border border-[#CBD5DF] text-xs font-bold text-[#0B3C5D]"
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
      className="bg-white rounded-2xl border border-[#E2E8EC] p-6 sm:p-8 space-y-4"
    >
      {/* Campo Honeypot invisible para frenar spam automático */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="ic-website">Sitio web</label>
        <input
          id="ic-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#2E3532] mb-1.5">
            Nombre completo *
          </label>
          <input
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Camila Rojas"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#1B242C] focus:outline-none focus:border-[#0B3C5D]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#2E3532] mb-1.5">
            WhatsApp / Celular *
          </label>
          <input
            type="tel"
            required
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Ej: +56 9 1234 5678"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#1B242C] focus:outline-none focus:border-[#0B3C5D]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#2E3532] mb-1.5">
            Correo electrónico
          </label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="tu@correo.cl"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#1B242C] focus:outline-none focus:border-[#0B3C5D]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#2E3532] mb-1.5">
            Servicio de interés *
          </label>
          <select
            value={servicio}
            onChange={(e) => setServicio(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#1B242C] bg-white focus:outline-none focus:border-[#0B3C5D]"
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
        <label className="block text-xs font-semibold text-[#2E3532] mb-1.5">
          Cuéntanos brevemente tu necesidad
        </label>
        <textarea
          rows={3}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Ej: Necesito contabilidad para mi SpA / Quiero registrar mi marca / Consulta SERMIG..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5DF] text-sm text-[#1B242C] focus:outline-none focus:border-[#0B3C5D]"
        />
        <p className="mt-1 text-[11px] text-[#64717A]">
          Por seguridad, no envíes contraseñas del SII, ClaveÚnica ni datos bancarios por este formulario.
        </p>
      </div>

      {/* Consentimiento Ley 19.628 / 21.719 Chile */}
      <label className="flex items-start gap-2.5 text-xs text-[#4B5862] leading-relaxed cursor-pointer pt-1">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-[#0B3C5D] shrink-0"
        />
        <span>
          Autorizo a <strong>Impulso Crecer</strong> a tratar mis datos únicamente para responder
          esta solicitud conforme a la{" "}
          <Link href="/privacidad" className="text-[#0B3C5D] font-bold underline hover:text-[#F26722]">
            Política de Privacidad y Protección de Datos Personales
          </Link>{" "}
          (Ley N° 19.628 / 21.719).
        </span>
      </label>

      {error && (
        <p className="text-xs font-semibold text-red-700 bg-red-50 border-l-4 border-red-600 px-3 py-2">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0B3C5D] hover:bg-[#072A42] text-white font-bold text-sm transition-colors disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          {loading ? "Enviando..." : "Enviar solicitud"}
        </button>
        <a
          href={waFollowUp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F26722] hover:bg-[#D9551A] text-white font-bold text-sm transition-colors"
        >
          <span>Ir directo a WhatsApp</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </form>
  );
}
