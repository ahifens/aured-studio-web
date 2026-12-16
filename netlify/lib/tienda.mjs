// Venta de plantillas: piezas compartidas por las funciones de Netlify.
//
//   catálogo  → precios y nombres de assets/js/data.js (una sola fuente: lo que ve el cliente es lo que se cobra)
//   stripe    → llamadas a la API de Stripe sin dependencias
//   ventas    → registro de cada compra en Netlify Blobs (enlace, caducidad, descargas usadas)
//   almacén   → de dónde sale el .zip (Supabase Storage hoy; se puede cambiar con ALMACEN)
//   email     → envío del enlace con Resend
//
// Variables de entorno (Netlify > Project configuration > Environment variables):
//   STRIPE_SECRET_KEY          sk_live_… / sk_test_… (o clave restringida con escritura en Checkout Sessions)
//   STRIPE_WEBHOOK_SECRET      whsec_… del endpoint /api/stripe-webhook
//   DESCARGA_SECRETO           texto largo al azar: firma los enlaces de descarga
//   DESCARGA_HORAS=48          (opcional) horas que vale el enlace
//   DESCARGA_MAX=3             (opcional) descargas por compra
//   ALMACEN=supabase           (opcional) de dónde salen los .zip
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (sb_secret_… o la antigua service_role), SUPABASE_BUCKET=plantillas
//   RESEND_API_KEY, RESEND_FROM («Aured Studio <hola@auredstudio.es>», dominio verificado en Resend)
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import vm from "node:vm";
import { getStore } from "@netlify/blobs";

export const IVA = 0.21;
const env = k => process.env[k] || "";
export const horas = () => Number(env("DESCARGA_HORAS")) || 48;
export const maxDescargas = () => Number(env("DESCARGA_MAX")) || 3;

export const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
export const json = (datos, estado = 200) => new Response(JSON.stringify(datos), {
  status: estado,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
export const igual = (a = "", b = "") => {
  const h = s => createHash("sha256").update(String(s)).digest();
  return timingSafeEqual(h(a), h(b)) && String(a).length > 0;
};

/* ---------- Catálogo ---------- */
// Se lee el data.js publicado con la propia web, así el precio cobrado es siempre el que se ve.
export async function catalogo(origen) {
  const r = await fetch(new URL("/assets/js/data.js", origen), { headers: { "cache-control": "no-cache" } });
  if (!r.ok) throw new Error(`No se pudo leer el catálogo (${r.status})`);
  const ctx = { window: {} };
  vm.runInNewContext(await r.text(), ctx, { timeout: 200 });
  return ctx.window.AURED?.plantillas || [];
}
export const archivoDe = p => p.archivo || `${p.slug}.zip`;
// Céntimos con IVA a partir del precio sin IVA de data.js.
export const centimosConIva = precio => Math.round(Number(precio) * (1 + IVA) * 100);

/* ---------- Stripe ---------- */
export async function stripe(ruta, { metodo = "GET", datos } = {}) {
  const r = await fetch(`https://api.stripe.com/v1/${ruta}`, {
    method: metodo,
    headers: {
      authorization: `Bearer ${env("STRIPE_SECRET_KEY")}`,
      ...(datos ? { "content-type": "application/x-www-form-urlencoded" } : {})
    },
    body: datos ? new URLSearchParams(datos) : undefined
  });
  const cuerpo = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(cuerpo?.error?.message || `Stripe respondió ${r.status}`);
  return cuerpo;
}

// Comprueba la firma Stripe-Signature (t=…,v1=…) sobre el cuerpo tal cual llegó.
export function firmaStripeValida(cuerpo, cabecera, secreto, tolerancia = 300) {
  if (!cabecera || !secreto) return false;
  const partes = cabecera.split(",").map(p => p.split("="));
  const t = partes.find(([k]) => k === "t")?.[1];
  const firmas = partes.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!t || !firmas.length || Math.abs(Date.now() / 1000 - Number(t)) > tolerancia) return false;
  const esperada = createHmac("sha256", secreto).update(`${t}.${cuerpo}`).digest("hex");
  return firmas.some(f => f.length === esperada.length && timingSafeEqual(Buffer.from(f), Buffer.from(esperada)));
}

/* ---------- Enlaces ---------- */
// El enlace personal es el id de la compra + su firma. No se puede adivinar ni modificar.
const firma = id => createHmac("sha256", env("DESCARGA_SECRETO")).update(`descarga:${id}`).digest("base64url").slice(0, 32);
export const tokenDe = id => `${id}.${firma(id)}`;
export function idDeToken(token = "") {
  const i = token.lastIndexOf(".");
  if (i < 1 || !env("DESCARGA_SECRETO")) return null;
  const id = token.slice(0, i);
  return igual(token.slice(i + 1), firma(id)) ? id : null;
}
export const enlaceDe = (origen, id) => new URL(`/api/descargar/${tokenDe(id)}`, origen).href;

/* ---------- Ventas (Netlify Blobs) ---------- */
const store = () => getStore({ name: "ventas-plantillas", consistency: "strong" });

export const leerVenta = id => store().get(id, { type: "json" });

// Crea el registro de la compra si no existe (lo llaman el webhook y la página de descarga; gana el primero).
export async function asegurarVenta(sesion, catalogoActual = []) {
  const s = store();
  const previa = await s.get(sesion.id, { type: "json" });
  if (previa) return previa;
  const slug = sesion.metadata?.plantilla || "";
  const p = catalogoActual.find(x => x.slug === slug);
  const ahora = Date.now();
  const venta = {
    id: sesion.id,
    plantilla: slug,
    nombre: p?.nombre || sesion.metadata?.nombre || slug,
    archivo: sesion.metadata?.archivo || (p ? archivoDe(p) : `${slug}.zip`),
    email: sesion.customer_details?.email || sesion.customer_email || "",
    total: (sesion.amount_total || 0) / 100,
    creada: ahora,
    caduca: ahora + horas() * 3600e3,
    max: maxDescargas(),
    usos: 0,
    descargas: [],
    emails: []
  };
  const { modified } = await s.setJSON(sesion.id, venta, { onlyIfNew: true });
  return modified ? venta : await s.get(sesion.id, { type: "json" });
}

// Cambia una venta sin pisar otra escritura a la vez (reintenta si alguien la tocó entre medias).
export async function cambiarVenta(id, cambio) {
  const s = store();
  for (let i = 0; i < 5; i++) {
    const actual = await s.getWithMetadata(id, { type: "json" });
    if (!actual) return null;
    const nueva = cambio(structuredClone(actual.data));
    if (!nueva) return actual.data;
    const { modified } = await s.setJSON(id, nueva, { onlyIfMatch: actual.etag });
    if (modified) return nueva;
  }
  throw new Error("La venta está ocupada, vuelve a intentarlo.");
}

export async function listarVentas() {
  const s = store();
  const { blobs } = await s.list();
  const ventas = await Promise.all(blobs.map(b => s.get(b.key, { type: "json" })));
  return ventas.filter(Boolean).sort((a, b) => b.creada - a.creada);
}

export const estadoVenta = v => ({
  caducada: Date.now() > v.caduca,
  agotada: v.usos >= v.max,
  quedan: Math.max(0, v.max - v.usos)
});

/* ---------- Almacén de los .zip ---------- */
// Cada almacén devuelve una URL de un solo uso (corta) para el archivo. Para añadir Google Drive u otro,
// basta con una entrada nueva aquí y poner ALMACEN=<nombre> en Netlify.
const ALMACENES = {
  async supabase(archivo, nombreDescarga) {
    // Solo la raíz del proyecto (https://xxxx.supabase.co), aunque se pegue con /rest/v1/ al final.
    const base = env("SUPABASE_URL").trim().replace(/\/+$/, "").replace(/\/(rest|storage)\/v1$/, ""), clave = env("SUPABASE_SERVICE_ROLE_KEY");
    const bucket = env("SUPABASE_BUCKET") || "plantillas";
    if (!base || !clave) throw new Error("Supabase no está configurado");
    const ruta = archivo.split("/").map(encodeURIComponent).join("/");
    const r = await fetch(`${base}/storage/v1/object/sign/${encodeURIComponent(bucket)}/${ruta}`, {
      method: "POST",
      // Claves nuevas de Supabase (sb_secret_…) van solo en «apikey»; la antigua service_role (JWT) también en Authorization.
      headers: { apikey: clave, ...(clave.startsWith("sb_") ? {} : { authorization: `Bearer ${clave}` }), "content-type": "application/json" },
      body: JSON.stringify({ expiresIn: 60 })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.signedURL) throw new Error(d.message || d.error || `Supabase respondió ${r.status}`);
    const url = new URL(`${base}/storage/v1${d.signedURL}`);
    url.searchParams.set("download", nombreDescarga);
    return url.href;
  }
};
export const almacenConfigurado = () => {
  const a = env("ALMACEN") || "supabase";
  if (a === "supabase") return Boolean(env("SUPABASE_URL") && env("SUPABASE_SERVICE_ROLE_KEY"));
  return a in ALMACENES;
};
export function urlArchivo(archivo, nombreDescarga) {
  const a = ALMACENES[env("ALMACEN") || "supabase"];
  if (!a) throw new Error(`Almacén desconocido: ${env("ALMACEN")}`);
  return a(archivo, nombreDescarga);
}

/* ---------- Email (Resend) ---------- */
export async function enviarEnlace(venta, origen, { reenvio = false } = {}) {
  if (!env("RESEND_API_KEY") || !env("RESEND_FROM") || !venta.email) return { enviado: false, motivo: "sin configurar o sin email" };
  const enlace = enlaceDe(origen, venta.id);
  const caduca = new Date(venta.caduca).toLocaleString("es-ES", { timeZone: "Europe/Madrid", dateStyle: "long", timeStyle: "short" });
  const pagina = new URL(`/descarga.html?compra=${encodeURIComponent(tokenDe(venta.id))}`, origen).href;
  const asunto = `Tu plantilla ${venta.nombre} de Aured Studio`;
  const texto = `¡Gracias por tu compra!

Descarga ${venta.nombre} aquí:
${enlace}

El enlace es personal: vale hasta el ${caduca} (hora de Madrid) y para ${venta.max} descargas.
Si se te pasa el plazo, responde a este email y te lo renovamos.

Aured Studio · ${new URL(origen).host}`;
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#FAFAF7;font:16px/1.55 system-ui,-apple-system,'Segoe UI',sans-serif;color:#0A0B10">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#fff;border:1px solid #E3E6EC;border-radius:16px">
<tr><td style="padding:32px">
<p style="margin:0 0 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#5B6170">Aured Studio</p>
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.2">${reenvio ? "Aquí tienes de nuevo tu enlace" : "¡Gracias por tu compra!"}</h1>
<p style="margin:0 0 24px">Tu plantilla <strong>${esc(venta.nombre)}</strong> está lista para descargar.</p>
<p style="margin:0 0 24px"><a href="${esc(enlace)}" style="display:inline-block;background:#2A4BF2;color:#fff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:8px">Descargar ${esc(venta.nombre)} (.zip)</a></p>
<p style="margin:0 0 8px;font-size:14px;color:#5B6170">El enlace es personal: vale hasta el <strong>${esc(caduca)}</strong> (hora de Madrid) y para <strong>${venta.max} descargas</strong>.</p>
<p style="margin:0 0 8px;font-size:14px;color:#5B6170">También puedes verlo en <a href="${esc(pagina)}" style="color:#2A4BF2">tu página de descarga</a>.</p>
<p style="margin:0;font-size:14px;color:#5B6170">Si se te pasa el plazo, responde a este email y te lo renovamos.</p>
</td></tr></table></td></tr></table></body></html>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${env("RESEND_API_KEY")}`,
      "content-type": "application/json",
      // Stripe puede repetir el aviso: con esta clave Resend no manda el mismo email dos veces.
      "idempotency-key": `descarga-${venta.id}-${reenvio ? venta.caduca : "compra"}`
    },
    body: JSON.stringify({ from: env("RESEND_FROM"), to: [venta.email], subject: asunto, text: texto, html })
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.message || `Resend respondió ${r.status}`);
  return { enviado: true, id: d.id };
}

// Origen público de la web (auredstudio.es, o la vista previa del PR).
export const origenDe = req => process.env.URL_PUBLICA || new URL(req.url).origin;
