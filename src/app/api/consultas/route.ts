import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nombre = String(body.nombre || "").trim();
    const telefono = String(body.telefono || "").trim();
    const correo = String(body.correo || "").trim();
    const servicio = String(body.servicio || "Asesoría General").trim();
    const mensaje = String(body.mensaje || "").trim();
    const origen = String(body.origen || "web").trim();

    if (!nombre || !telefono) {
      return NextResponse.json(
        { ok: false, error: "Por favor ingresa tu nombre y teléfono/WhatsApp." },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();
    let storedInDb = false;

    if (client) {
      const { error } = await client.from("ic_consultas").insert([
        {
          nombre,
          telefono,
          correo: correo || null,
          servicio,
          mensaje: mensaje || null,
          origen,
        },
      ]);

      if (!error) {
        storedInDb = true;
      }
    }

    return NextResponse.json({
      ok: true,
      storedInDb,
      message: storedInDb
        ? "Solicitud registrada correctamente. También puedes agilizar tu atención abriendo WhatsApp."
        : "Datos preparados correctamente. Haz clic en WhatsApp para atención inmediata.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "No pudimos procesar tu solicitud. Intenta directamente por WhatsApp." },
      { status: 500 }
    );
  }
}
