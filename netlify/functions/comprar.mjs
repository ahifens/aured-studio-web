// Comprar una plantilla: recibe el formulario de la web y manda al cliente a Stripe Checkout.
// Precio y nombre salen de assets/js/data.js (nunca del navegador). Solo se venden las plantillas con `venta: true`.
// Tras pagar, Stripe vuelve a /descarga.html?sesion=… y avisa a /api/stripe-webhook.
import { catalogo, archivoDe, centimosConIva, stripe, origenDe, almacenConfigurado, esc, IVA } from "../lib/tienda.mjs";

const IDIOMAS_STRIPE = ["es", "en", "fr", "de", "ja"]; // Checkout no tiene catalán: usa el idioma del navegador

const error = (mensaje, origen, estado = 400) => new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>No se pudo iniciar el pago · Aured Studio</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#FAFAF7;color:#0A0B10;font:16px/1.5 system-ui,sans-serif;padding:1.5rem}
div{max-width:28rem;display:grid;gap:1rem}a{color:#2A4BF2}</style></head>
<body><div><h1>No se pudo iniciar el pago</h1><p>${esc(mensaje)}</p><p><a href="${esc(origen)}/plantillas.html">Volver a las plantillas</a></p></div></body></html>`,
  { status: estado, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });

export default async (req) => {
  const origen = origenDe(req);
  if (req.method !== "POST") return Response.redirect(`${origen}/plantillas.html`, 303);
  if (!process.env.STRIPE_SECRET_KEY || !almacenConfigurado() || !process.env.DESCARGA_SECRETO)
    return error("La tienda todavía no está abierta. Escríbenos y te la enviamos a mano.", origen, 503);

  const f = await req.formData().catch(() => null);
  const slug = String(f?.get("plantilla") || "");
  if (f?.get("acepto") !== "si")
    return error("Para recibir la plantilla al momento hay que aceptar que, una vez descargada, no hay derecho de desistimiento.", origen);

  let p;
  try { p = (await catalogo(origen)).find(x => x.slug === slug); }
  catch (e) { return error("No se pudo leer el catálogo. Inténtalo de nuevo en un minuto.", origen, 502); }
  if (!p || !p.venta || !(Number(p.precio) > 0)) return error("Esa plantilla no está a la venta ahora mismo.", origen, 404);

  const idioma = String(f.get("idioma") || "");
  const meta = { tipo: "plantilla", plantilla: p.slug, nombre: p.nombre, archivo: archivoDe(p), acepto_desistimiento: new Date().toISOString() };
  const datos = {
    mode: "payment",
    locale: IDIOMAS_STRIPE.includes(idioma) ? idioma : "auto",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": String(centimosConIva(p.precio)),
    "line_items[0][price_data][product_data][name]": `Plantilla ${p.nombre}`,
    "line_items[0][price_data][product_data][description]": `${p.resumen || ""} IVA (${Math.round(IVA * 100)} %) incluido. Descarga inmediata (.zip).`.trim(),
    success_url: `${origen}/descarga.html?sesion={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origen}/plantillas.html?compra=cancelada`,
    "custom_text[submit][message]": "Recibirás el enlace de descarga al momento en esta pantalla y por email. Contenido digital: al descargarlo no hay derecho de desistimiento."
  };
  // Facturas automáticas de Stripe (tienen coste en Stripe): solo si se activan con STRIPE_FACTURAS=si.
  if (process.env.STRIPE_FACTURAS === "si") datos["invoice_creation[enabled]"] = "true";
  for (const [k, v] of Object.entries(meta)) {
    datos[`metadata[${k}]`] = v;
    datos[`payment_intent_data[metadata][${k}]`] = v;
  }
  try {
    const sesion = await stripe("checkout/sessions", { metodo: "POST", datos });
    return Response.redirect(sesion.url, 303);
  } catch (e) {
    console.error("Stripe Checkout:", e.message);
    return error("Stripe no respondió. Inténtalo de nuevo en un minuto.", origen, 502);
  }
};

export const config = {
  path: "/api/comprar",
  rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
