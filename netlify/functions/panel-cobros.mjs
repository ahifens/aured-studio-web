// Cobros del panel (/admin/cobros/): todos los pagos de plantillas, agrupados por plantilla.
//
// Los datos salen de Stripe (pagos completados de Stripe Checkout). Cada pago de una plantilla debe
// llevar en Checkout los metadatos `plantilla` (slug, p. ej. «nucleo»); si no, se usa el nombre de
// la línea de pedido. Solo responde a quien tenga la sesión del panel (el mismo token de GitHub que
// entrega /api/panel-acceso), así nadie de fuera puede ver los cobros.
//
// Variables de entorno (Netlify > Project configuration > Environment variables):
//   PANEL_GITHUB_TOKEN  (ya existe: sirve para comprobar la sesión del panel)
//   STRIPE_SECRET_KEY   (clave de Stripe; la comparte con la venta de plantillas, que necesita escribir en
//                        «Checkout Sessions»: una clave restringida rk_… con ese permiso sirve para las dos)
import { createHash, timingSafeEqual } from "node:crypto";

const IVA = 0.21;

const igual = (a = "", b = "") => {
  const h = s => createHash("sha256").update(String(s)).digest();
  return timingSafeEqual(h(a), h(b)) && a.length > 0;
};

const json = (datos, estado = 200) => new Response(JSON.stringify(datos), {
  status: estado,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

// Inicio del periodo pedido (hora de Madrid aproximada con UTC: suficiente para un resumen).
const desde = periodo => {
  const ahora = new Date();
  if (periodo === "mes") return Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), 1) / 1000;
  if (periodo === "anio") return Date.UTC(ahora.getUTCFullYear(), 0, 1) / 1000;
  return 0; // todo
};

async function sesionesPagadas(clave, gte) {
  const todas = [];
  let despues = "";
  for (let pagina = 0; pagina < 50; pagina++) { // tope: 5.000 pagos por consulta
    const q = new URLSearchParams({ limit: "100", status: "complete" });
    q.append("expand[]", "data.line_items");
    if (gte) q.set("created[gte]", String(gte));
    if (despues) q.set("starting_after", despues);
    const r = await fetch(`https://api.stripe.com/v1/checkout/sessions?${q}`, {
      headers: { authorization: `Bearer ${clave}` }
    });
    if (!r.ok) {
      const e = await r.json().catch(() => ({}));
      throw new Error(e?.error?.message || `Stripe respondió ${r.status}`);
    }
    const { data, has_more } = await r.json();
    todas.push(...data.filter(s => s.payment_status === "paid"));
    if (!has_more || !data.length) break;
    despues = data[data.length - 1].id;
  }
  return todas;
}

// Agrupa por plantilla: unidades, precio base por unidad (sin IVA) y total cobrado (con IVA).
export function agrupar(sesiones) {
  const filas = new Map();
  for (const s of sesiones) {
    const lineas = s.line_items?.data || [];
    const unidades = lineas.reduce((n, l) => n + (l.quantity || 0), 0) || 1;
    const clave = (s.metadata?.plantilla || lineas[0]?.description || "Sin nombre").trim();
    const total = (s.amount_total || 0) / 100;
    // Si Stripe separa el IVA, se usa su base; si no, el total ya lo incluye y se calcula la base.
    const base = s.total_details?.amount_tax ? (s.amount_subtotal || 0) / 100 : total / (1 + IVA);
    const f = filas.get(clave) || { plantilla: clave, unidades: 0, base: 0, total: 0, ultimo: 0 };
    f.unidades += unidades;
    f.base += base;
    f.total += total;
    f.ultimo = Math.max(f.ultimo, s.created || 0);
    filas.set(clave, f);
  }
  const redondeo = n => Math.round(n * 100) / 100;
  return [...filas.values()]
    .map(f => ({ ...f, precioUnidad: redondeo(f.base / f.unidades), base: redondeo(f.base), total: redondeo(f.total) }))
    .sort((a, b) => b.total - a.total);
}

export default async (req) => {
  const { PANEL_GITHUB_TOKEN, STRIPE_SECRET_KEY } = process.env;
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!PANEL_GITHUB_TOKEN || !igual(token, PANEL_GITHUB_TOKEN)) {
    await new Promise(r => setTimeout(r, 800));
    return json({ error: "Sesión no válida. Vuelve a entrar al panel." }, 401);
  }
  if (!STRIPE_SECRET_KEY) return json({ configurado: false, filas: [] });

  const periodo = new URL(req.url).searchParams.get("periodo") || "todo";
  try {
    const sesiones = await sesionesPagadas(STRIPE_SECRET_KEY, desde(periodo));
    return json({
      configurado: true,
      modoPrueba: STRIPE_SECRET_KEY.includes("_test_"),
      iva: IVA,
      periodo,
      pagos: sesiones.length,
      filas: agrupar(sesiones)
    });
  } catch (e) {
    return json({ configurado: true, error: `No se pudieron leer los cobros de Stripe: ${e.message}` }, 502);
  }
};

export const config = {
  path: "/api/panel-cobros",
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
