// Utilidades compartidas de la venta de plantillas (las usan comprar, stripe-webhook y descarga).
// Sin dependencias: Stripe, Supabase y Resend se llaman por su API REST con fetch.
import vm from "node:vm";

export const IVA = 0.21;

export const json = (datos, estado = 200) => new Response(JSON.stringify(datos), {
  status: estado,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

// Catálogo: la única fuente es assets/js/data.js (lo que se edita y lo que ve el cliente).
// Se lee de la propia web publicada para que precios y archivos no se dupliquen en ningún otro sitio.
let cache = { origen: "", hasta: 0, plantillas: [] };
export async function catalogo(origen) {
  if (cache.origen === origen && Date.now() < cache.hasta) return cache.plantillas;
  const r = await fetch(`${origen}/assets/js/data.js`, { headers: { "cache-control": "no-cache" } });
  if (!r.ok) throw new Error(`No se pudo leer el catálogo (${r.status})`);
  const window = {};
  vm.runInNewContext(await r.text(), { window }, { timeout: 200 });
  const plantillas = Array.isArray(window.AURED?.plantillas) ? window.AURED.plantillas : [];
  cache = { origen, hasta: Date.now() + 60_000, plantillas };
  return plantillas;
}

// Stripe: llamada REST con formulario codificado (anidado con corchetes, como pide su API).
export async function stripe(metodo, ruta, datos) {
  const { STRIPE_SECRET_KEY } = process.env;
  if (!STRIPE_SECRET_KEY) throw new Error("Falta STRIPE_SECRET_KEY");
  const cuerpo = new URLSearchParams();
  const meter = (pref, v) => {
    if (v === undefined || v === null) return;
    if (typeof v === "object") for (const [k, x] of Object.entries(v)) meter(pref ? `${pref}[${k}]` : k, x);
    else cuerpo.append(pref, String(v));
  };
  meter("", datos);
  const r = await fetch(`https://api.stripe.com/v1/${ruta}`, {
    method: metodo,
    headers: { authorization: `Bearer ${STRIPE_SECRET_KEY}`, "content-type": "application/x-www-form-urlencoded" },
    body: metodo === "GET" ? undefined : cuerpo
  });
  const res = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(res?.error?.message || `Stripe respondió ${r.status}`);
  return res;
}

// Supabase Storage (bucket privado): URL firmada que caduca en `segundos`.
// `nombre` fuerza la descarga con ese nombre de archivo.
export async function urlFirmada(ruta, segundos, nombre) {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_BUCKET = "plantillas" } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new Error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY");
  const base = SUPABASE_URL.replace(/\/+$/, "");
  const objeto = ruta.split("/").map(encodeURIComponent).join("/");
  const r = await fetch(`${base}/storage/v1/object/sign/${encodeURIComponent(SUPABASE_BUCKET)}/${objeto}`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      "content-type": "application/json"
    },
    body: JSON.stringify({ expiresIn: Math.max(60, Math.round(segundos)) })
  });
  const res = await r.json().catch(() => ({}));
  if (!r.ok || !res.signedURL) throw new Error(res?.message || res?.error || `Supabase respondió ${r.status}`);
  const url = new URL(`${base}/storage/v1${res.signedURL}`);
  if (nombre) url.searchParams.set("download", nombre);
  return url.toString();
}

export const nombreArchivo = ruta => ruta.split("/").pop() || "plantilla.zip";
