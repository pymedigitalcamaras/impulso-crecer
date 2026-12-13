import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getSupabaseClient } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cleanPhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 9 && digits.startsWith("9")) return `56${digits}`;
  if (digits.length === 8) return `569${digits}`;
  return digits;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot antispam: si un bot llena el campo oculto "website", responder OK sin enviar correo
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json({
        ok: true,
        emailSent: false,
        storedInDb: false,
        message: "Solicitud recibida correctamente.",
      });
    }

    const nombre = String(body.nombre || "").trim();
    const telefono = String(body.telefono || "").trim();
    const correo = String(body.correo || "").trim();
    const servicio = String(body.servicio || "Asesoría General").trim();
    const mensaje = String(body.mensaje || "").trim();
    const origen = String(body.origen || "web").trim();
    const consent = body.consent === true || body.consent === "accepted";

    if (!nombre || !telefono) {
      return NextResponse.json(
        { ok: false, error: "Por favor ingresa tu nombre y teléfono/WhatsApp." },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        {
          ok: false,
          error: "Debes aceptar la Política de Privacidad y Protección de Datos para continuar.",
        },
        { status: 422 }
      );
    }

    // 1. Enviar correo directo a pymedigitalcamaras@gmail.com (rebota al ARM por IMAP)
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
    const mailTo = process.env.MAIL_TO || smtpUser || "pymedigitalcamaras@gmail.com";

    let emailSent = false;
    let emailError: string | null = null;

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const fechaChile = new Date().toLocaleString("es-CL", {
          timeZone: "America/Santiago",
          dateStyle: "short",
          timeStyle: "short",
        });

        const waDigits = cleanPhoneDigits(telefono);
        const waDirectLink = waDigits ? `https://wa.me/${waDigits}` : "";

        const plainText = [
          "NUEVA CONSULTA WEB — IMPULSO CRECER",
          "----------------------------------------",
          `Empresa: Impulso Crecer (Contabilidad, Empresas, Marcas INAPI e Inmigración)`,
          `Fecha (Chile): ${fechaChile}`,
          `Nombre: ${nombre}`,
          `Teléfono / WhatsApp: ${telefono}`,
          waDirectLink ? `Link WhatsApp cliente: ${waDirectLink}` : "",
          `Correo cliente: ${correo || "No indicado"}`,
          `Servicio de interés: ${servicio}`,
          `Origen: ${origen}`,
          "",
          "Mensaje del cliente:",
          mensaje || "(Sin detalle adicional)",
        ]
          .filter(Boolean)
          .join("\n");

        const htmlBody = `
          <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; color: #1b242c; border: 1px solid #e2e8ec; border-radius: 10px; overflow: hidden;">
            <div style="background: #0b3c5d; color: #ffffff; padding: 18px 22px;">
              <div style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #ff9c66; font-weight: bold;">Impulso Crecer · Sitio Web</div>
              <h2 style="margin: 6px 0 0; font-size: 18px;">Nueva consulta recibida</h2>
            </div>
            <div style="padding: 20px 22px; background: #ffffff;">
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr><td style="padding: 7px 0; color: #64717a; width: 155px;"><strong>Nombre:</strong></td><td style="padding: 7px 0;">${escapeHtml(nombre)}</td></tr>
                <tr><td style="padding: 7px 0; color: #64717a;"><strong>Teléfono / WhatsApp:</strong></td><td style="padding: 7px 0;">${escapeHtml(telefono)}${waDirectLink ? ` · <a href="${waDirectLink}" style="color: #176b47; font-weight: bold;">Abrir WhatsApp</a>` : ""}</td></tr>
                <tr><td style="padding: 7px 0; color: #64717a;"><strong>Correo:</strong></td><td style="padding: 7px 0;">${escapeHtml(correo || "No indicado")}</td></tr>
                <tr><td style="padding: 7px 0; color: #64717a;"><strong>Servicio:</strong></td><td style="padding: 7px 0; color: #0b3c5d; font-weight: bold;">${escapeHtml(servicio)}</td></tr>
                <tr><td style="padding: 7px 0; color: #64717a;"><strong>Fecha (Chile):</strong></td><td style="padding: 7px 0;">${escapeHtml(fechaChile)}</td></tr>
              </table>
              <div style="margin-top: 16px; padding: 14px; background: #f3f7fa; border-left: 3px solid #f26722; border-radius: 4px; font-size: 14px; line-height: 1.5;">
                <strong style="display: block; margin-bottom: 4px; color: #0b3c5d;">Mensaje:</strong>
                ${escapeHtml(mensaje || "(Sin detalle adicional)").replace(/\n/g, "<br/>")}
              </div>
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: `"Impulso Crecer Web" <${smtpUser}>`,
          to: mailTo,
          replyTo: correo && correo.includes("@") ? correo : undefined,
          subject: `[Impulso Crecer] Nueva consulta — ${servicio} — ${nombre}`,
          text: plainText,
          html: htmlBody,
        });

        emailSent = true;
      } catch (err) {
        emailError = err instanceof Error ? err.message : "Error SMTP";
        console.error("SMTP send error:", emailError);
      }
    }

    // 2. Guardar respaldo en Supabase si está configurado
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
      if (!error) storedInDb = true;
    }

    // 3. Enviar lead directo a Senko ARM bajo empresa Impulso Crecer
    let sentToArm = false;
    try {
      const armResp = await fetch(
        process.env.ARM_WEBHOOK_URL || "https://arm.77.216.168.126.sslip.io/api/webhooks/webform/grupo-senko",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-arm-secret": process.env.ARM_WEBHOOK_SECRET || "senko-arm-web-2026",
          },
          body: JSON.stringify({
            company_slug: "impulso-crecer",
            name: nombre,
            phone: telefono,
            email: correo,
            service: servicio,
            message: mensaje,
            source_url: `https://impulso-crecer.vercel.app (${origen})`,
          }),
          signal: AbortSignal.timeout(6000),
        }
      );
      if (armResp.ok) sentToArm = true;
    } catch (armErr) {
      console.error("[ARM webhook impulso-crecer]", armErr);
    }

    if (!emailSent && !storedInDb && !sentToArm) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "No pudimos enviar el correo en este momento. Escríbenos directo por WhatsApp para atención inmediata.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      emailSent,
      storedInDb,
      message:
        "Tu solicitud fue enviada correctamente a nuestro equipo. Si prefieres respuesta inmediata, también puedes abrir WhatsApp.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "No pudimos procesar tu solicitud. Intenta directamente por WhatsApp." },
      { status: 500 }
    );
  }
}
