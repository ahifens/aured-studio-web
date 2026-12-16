// El enlace personal: /api/descargar/<código>. Comprueba caducidad y descargas que quedan,
// suma una y redirige al .zip con una URL del almacén que vale 60 segundos.
import { idDeToken, leerVenta, cambiarVenta, estadoVenta, urlArchivo, origenDe, esc } from "../lib/tienda.mjs";

const aviso = (titulo, texto, origen, estado) => new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(titulo)} · Aured Studio</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#FAFAF7;color:#0A0B10;font:16px/1.5 system-ui,sans-serif;padding:1.5rem}
div{max-width:28rem;display:grid;gap:1rem}a{color:#2A4BF2}@media(prefers-color-scheme:dark){body{background:#0A0B10;color:#FAFAF7}a{color:#6F86FF}}</style></head>
<body><div><h1>${esc(titulo)}</h1><p>${texto}</p><p><a href="${esc(origen)}/">Ir a Aured Studio</a></p></div></body></html>`,
  { status: estado, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer", "x-robots-tag": "noindex" } });

export default async (req, context) => {
  const origen = origenDe(req);
  const token = context.params?.token || new URL(req.url).pathname.split("/").pop();
  const id = idDeToken(token);
  const contacto = `Responde al email de tu compra y te lo renovamos.`;
  if (!id) return aviso("Enlace no válido", "Este enlace de descarga no es correcto. Copia el enlace completo del email.", origen, 404);

  let venta = await leerVenta(id);
  if (!venta) return aviso("Enlace no válido", "No encontramos esta compra.", origen, 404);
  const e = estadoVenta(venta);
  if (e.caducada) return aviso("Este enlace ha caducado", `El enlace valía ${Math.round((venta.caduca - venta.creada) / 3600e3)} horas. ${contacto}`, origen, 410);
  if (e.agotada) return aviso("Ya no quedan descargas", `Este enlace ya se ha usado ${venta.max} veces. ${contacto}`, origen, 410);

  // Primero se pide la URL al almacén: si falla, no se gasta una descarga.
  let url;
  try { url = await urlArchivo(venta.archivo, `aured-${venta.plantilla}.zip`); }
  catch (err) {
    console.error("Almacén:", err.message);
    return aviso("No se pudo preparar la descarga", `Inténtalo de nuevo en unos minutos. Si sigue fallando, ${contacto.toLowerCase()}<br><small style="opacity:.6">Detalle: ${esc(err.message)}</small>`, origen, 503);
  }
  let contada = false;
  await cambiarVenta(id, v => {
    contada = false; // por si se reintenta
    const s = estadoVenta(v);
    if (s.caducada || s.agotada) return null;
    contada = true;
    return { ...v, usos: v.usos + 1, descargas: [...(v.descargas || []), Date.now()] };
  });
  if (!contada) return aviso("Ya no quedan descargas", contacto, origen, 410);
  return new Response(null, { status: 302, headers: { location: url, "cache-control": "no-store", "referrer-policy": "no-referrer" } });
};

export const config = {
  path: "/api/descargar/:token",
  rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
