// Webhook de Stripe: cuando una compra de plantilla queda pagada, genera un enlace de descarga firmado
// y con caducidad (Supabase Storage, bucket privado) y lo envía por Resend al email de la compra.
//
// En Stripe (Developers > Webhooks) crea un endpoint a https://auredstudio.es/api/stripe-webhook con los
// eventos «checkout.session.completed» y «checkout.session.async_payment_succeeded».
//
// Variables de entorno:
//   STRIPE_WEBHOOK_SECRET      secreto de firma del endpoint (whsec_…)
//   SUPABASE_URL               https://<proyecto>.supabase.co
//   SUPABASE_SERVICE_ROLE_KEY  clave service_role (solo en el servidor; nunca en la web)
//   SUPABASE_BUCKET            opcional, por defecto «plantillas» (bucket PRIVADO)
//   RESEND_API_KEY             clave de Resend (re_…)
//   RESEND_FROM                remitente de un dominio verificado, p. ej. «Aured Studio <tienda@auredstudio.es>»
//   RESEND_REPLY_TO            opcional: dirección a la que responder
//   DESCARGA_HORAS             opcional, por defecto 72: validez del enlace del correo
//
// Si algo falla se responde 500 y Stripe reintenta (hasta 3 días). Resend recibe una clave de
// idempotencia por compra, así un reintento no manda el correo dos veces.
import { createHmac, timingSafeEqual } from "node:crypto";
import { json, urlFirmada, nombreArchivo } from "../lib/tienda.mjs";

const TOLERANCIA = 300; // segundos

export function firmaValida(cuerpo, cabecera, secreto, ahora = Date.now() / 1000) {
  if (!cabecera || !secreto) return false;
  const partes = cabecera.split(",").map(p => p.split("="));
  const t = Number(partes.find(([k]) => k === "t")?.[1]);
  if (!t || Math.abs(ahora - t) > TOLERANCIA) return false;
  const esperada = createHmac("sha256", secreto).update(`${t}.${cuerpo}`).digest();
  return partes.filter(([k]) => k === "v1").some(([, v]) => {
    const b = Buffer.from(v || "", "hex");
    return b.length === esperada.length && timingSafeEqual(b, esperada);
  });
}

const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

const TEXTOS = {
  es: {
    asunto: n => `Tu plantilla ${n} · Aured Studio`,
    hola: "¡Gracias por tu compra!",
    cuerpo: n => `Aquí tienes la plantilla <strong>${esc(n)}</strong>.`,
    boton: "Descargar plantilla",
    caduca: h => `El enlace caduca en ${h} horas. Si se te pasa, responde a este correo y te enviamos otro.`,
    pie: "Aured Studio · auredstudio.es"
  },
  en: {
    asunto: n => `Your ${n} template · Aured Studio`,
    hola: "Thanks for your purchase!",
    cuerpo: n => `Here is the <strong>${esc(n)}</strong> template.`,
    boton: "Download template",
    caduca: h => `The link expires in ${h} hours. If it does, reply to this email and we will send you a new one.`,
    pie: "Aured Studio · auredstudio.es"
  }
};
TEXTOS.ca = {
  asunto: n => `La teva plantilla ${n} · Aured Studio`,
  hola: "Gràcies per la teva compra!",
  cuerpo: n => `Aquí tens la plantilla <strong>${esc(n)}</strong>.`,
  boton: "Descarrega la plantilla",
  caduca: h => `L’enllaç caduca d’aquí a ${h} hores. Si se’t passa, respon aquest correu i te n’enviem un altre.`,
  pie: TEXTOS.es.pie
};

export function correo({ nombre, url, horas, idioma }) {
  const tx = TEXTOS[idioma] || TEXTOS.en;
  const html = `<!doctype html><html><body style="margin:0;background:#F6F7F9;font-family:Inter,Segoe UI,Arial,sans-serif;color:#0a0b10">
<div style="max-width:520px;margin:0 auto;padding:40px 24px">
  <h1 style="font-size:22px;margin:0 0 16px">${tx.hola}</h1>
  <p style="font-size:15px;line-height:1.5;margin:0 0 24px">${tx.cuerpo(nombre)}</p>
  <p style="margin:0 0 24px"><a href="${esc(url)}" style="display:inline-block;background:#2A4BF2;color:#fff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:600">${tx.boton}</a></p>
  <p style="font-size:13px;line-height:1.5;color:#555b6e;margin:0 0 32px">${tx.caduca(horas)}</p>
  <p style="font-size:12px;color:#8a90a2;margin:0">${tx.pie}</p>
</div></body></html>`;
  const text = `${tx.hola}\n\n${tx.cuerpo(nombre).replace(/<[^>]+>/g, "")}\n\n${tx.boton}: ${url}\n\n${tx.caduca(horas)}\n\n${tx.pie}`;
  return { asunto: tx.asunto(nombre), html, text };
}

async function enviar({ para, asunto, html, text, idempotencia }) {
  const { RESEND_API_KEY, RESEND_FROM, RESEND_REPLY_TO } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM) throw new Error("Faltan RESEND_API_KEY o RESEND_FROM");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${RESEND_API_KEY}`,
      "content-type": "application/json",
      "idempotency-key": idempotencia
    },
    body: JSON.stringify({ from: RESEND_FROM, to: [para], subject: asunto, html, text, reply_to: RESEND_REPLY_TO || undefined })
  });
  if (!r.ok) throw new Error(`Resend respondió ${r.status}: ${await r.text().catch(() => "")}`);
}

export default async (req) => {
  const cuerpo = await req.text();
  if (!firmaValida(cuerpo, req.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET)) {
    return json({ error: "Firma no válida" }, 400);
  }

  const evento = JSON.parse(cuerpo);
  if (!["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(evento.type)) {
    return json({ recibido: true, ignorado: evento.type });
  }
  const s = evento.data.object;
  // Pagos diferidos (p. ej. transferencia): llegará «async_payment_succeeded» cuando se cobren.
  if (s.payment_status !== "paid") return json({ recibido: true, pendiente: s.id });

  const { plantilla, nombre = plantilla, archivo, idioma } = s.metadata || {};
  const email = s.customer_details?.email || s.customer_email;
  if (!archivo || !email) {
    console.error("stripe-webhook: compra sin archivo o sin email", s.id);
    return json({ recibido: true, error: "Compra sin archivo o sin email: revisar a mano" });
  }

  try {
    const horas = Number(process.env.DESCARGA_HORAS) > 0 ? Number(process.env.DESCARGA_HORAS) : 72;
    const url = await urlFirmada(archivo, horas * 3600, nombreArchivo(archivo));
    const { asunto, html, text } = correo({ nombre, url, horas, idioma });
    await enviar({ para: email, asunto, html, text, idempotencia: `descarga-${s.id}` });
    console.log("stripe-webhook: enlace enviado", s.id, plantilla);
    return json({ recibido: true, enviado: true });
  } catch (e) {
    console.error("stripe-webhook:", s.id, e.message);
    return json({ error: "No se pudo enviar el enlace; Stripe reintentará" }, 500);
  }
};

export const config = {
  path: "/api/stripe-webhook",
  method: ["POST"]
};
