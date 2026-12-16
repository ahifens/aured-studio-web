// Acceso al panel (/admin/) con usuario y contraseña.
// El panel (Sveltia CMS) abre esta página en una ventana emergente como si fuera el login de GitHub.
// Si usuario y contraseña coinciden con las variables de entorno de Netlify, se entrega al panel
// el token de GitHub guardado en PANEL_GITHUB_TOKEN. El token nunca está en el código.
//
// Variables de entorno (Netlify > Project configuration > Environment variables):
//   PANEL_USUARIO, PANEL_CLAVE, PANEL_GITHUB_TOKEN
import { createHash, timingSafeEqual } from "node:crypto";

const igual = (a = "", b = "") => {
  const h = s => createHash("sha256").update(String(s)).digest();
  return timingSafeEqual(h(a), h(b)) && a.length > 0;
};
const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

const pagina = (cuerpo, script = "") => new Response(`<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Acceso · Aured Studio</title>
<style>
  :root{color-scheme:light dark;--ink:#0b0d12;--bg:#f6f7f9;--card:#fff;--line:#e3e6ec;--accent:#2f5bff;--muted:#5b6170;--err:#c2283a}
  @media (prefers-color-scheme:dark){:root{--ink:#eef0f4;--bg:#0b0d12;--card:#141821;--line:#262c38;--muted:#9aa1b0}}
  *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;padding:1.5rem}
  form,.msg{width:100%;max-width:22rem;background:var(--card);border:1px solid var(--line);border-radius:1rem;padding:2rem;display:grid;gap:1rem}
  h1{font-size:1.25rem;margin:0}p{margin:0;color:var(--muted);font-size:.9375rem}
  label{display:grid;gap:.375rem;font-size:.875rem;font-weight:500}
  input{font:inherit;padding:.625rem .75rem;border:1px solid var(--line);border-radius:.5rem;background:transparent;color:inherit}
  input:focus{outline:2px solid var(--accent);outline-offset:1px}
  button{font:inherit;font-weight:600;padding:.7rem;border:0;border-radius:.5rem;background:var(--accent);color:#fff;cursor:pointer}
  .err{color:var(--err);font-size:.875rem}
</style></head><body>${cuerpo}${script}</body></html>`,
  { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-frame-options": "DENY", "referrer-policy": "no-referrer" } });

const formulario = (error = "", usuario = "") => pagina(`
<form method="post" autocomplete="on">
  <h1>Panel de Aured Studio</h1>
  <p>Entra con tu usuario y contraseña.</p>
  ${error ? `<p class="err" role="alert">${esc(error)}</p>` : ""}
  <label>Usuario<input name="usuario" autocomplete="username" required value="${esc(usuario)}" autofocus></label>
  <label>Contraseña<input name="clave" type="password" autocomplete="current-password" required></label>
  <button type="submit">Entrar</button>
</form>`);

export default async (req) => {
  const { PANEL_USUARIO, PANEL_CLAVE, PANEL_GITHUB_TOKEN } = process.env;
  if (!PANEL_USUARIO || !PANEL_CLAVE || !PANEL_GITHUB_TOKEN)
    return pagina(`<div class="msg"><h1>Acceso sin configurar</h1><p>Faltan las variables PANEL_USUARIO, PANEL_CLAVE o PANEL_GITHUB_TOKEN en Netlify.</p></div>`);

  if (req.method !== "POST") return formulario();

  const datos = await req.formData();
  const usuario = String(datos.get("usuario") || "").trim();
  const clave = String(datos.get("clave") || "");
  const okU = igual(usuario.toLowerCase(), PANEL_USUARIO.trim().toLowerCase());
  const okC = igual(clave, PANEL_CLAVE);
  if (!(okU && okC)) {
    await new Promise(r => setTimeout(r, 1200)); // frena los intentos a ciegas
    return formulario("Usuario o contraseña incorrectos.", usuario);
  }

  // Protocolo de login de Decap/Sveltia CMS: la ventana avisa al panel y le entrega el token.
  const origen = new URL(req.url).origin;
  const mensaje = "authorization:github:success:" + JSON.stringify({ provider: "github", token: PANEL_GITHUB_TOKEN });
  return pagina(`<div class="msg"><h1>Listo</h1><p>Ya puedes cerrar esta ventana.</p></div>`, `<script>
(() => {
  const origen = ${JSON.stringify(origen)}, mensaje = ${JSON.stringify(mensaje)};
  if (!window.opener) return;
  window.addEventListener("message", e => {
    if (e.origin !== origen || e.data !== "authorizing:github") return;
    window.opener.postMessage(mensaje, origen);
    setTimeout(() => window.close(), 300);
  });
  window.opener.postMessage("authorizing:github", origen);
})();
</script>`);
};

export const config = {
  path: "/api/panel-acceso",
  // Máximo 10 peticiones por minuto desde la misma IP.
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
