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
  :root{color-scheme:light dark;--ink:#0a0b10;--bg:#f6f7f9;--card:#fff;--line:#e3e6ec;--accent:#2a4bf2;--muted:#5b6170;--err:#c2283a}
  @media (prefers-color-scheme:dark){:root{--accent:#4064ff;--ink:#f6f7f9;--bg:#0b0d12;--card:#141821;--line:#262c38;--muted:#9aa1b0}}
  *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;padding:1.5rem}
  form,.msg{width:100%;max-width:22rem;background:var(--card);border:1px solid var(--line);border-radius:1rem;padding:2rem;display:grid;gap:1rem}
  h1{font-size:1.25rem;margin:0}p{margin:0;color:var(--muted);font-size:.9375rem}
  label{display:grid;gap:.375rem;font-size:.875rem;font-weight:500}
  input{font:inherit;padding:.625rem .75rem;border:1px solid var(--line);border-radius:.5rem;background:transparent;color:inherit}
  input:focus{outline:2px solid var(--accent);outline-offset:1px}
  button{font:inherit;font-weight:600;padding:.7rem;border:0;border-radius:.5rem;background:var(--accent);color:#fff;cursor:pointer}
  .err{color:var(--err);font-size:.875rem}
  .clave{position:relative;display:block}
  .clave input{width:100%;padding-right:3rem}
  .ver{position:absolute;inset:.25rem .25rem .25rem auto;width:2.5rem;padding:0;display:grid;place-items:center;background:transparent;color:var(--ink);border-radius:.375rem}
  .ver:hover{background:color-mix(in srgb,var(--accent) 10%,transparent)}
  .ver:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
  .ver svg{width:1.375rem;height:1.375rem;overflow:visible}
  /* Icono propio: las teselas de la marca. Oculta = la tesela azul tapa los puntos; visible = se retira a la esquina */
  .ver .velo{fill:var(--accent);transform-box:view-box;transform-origin:21px 21px;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
  .ver .pt{fill:currentColor;transition:opacity .2s .1s}
  .ver[aria-pressed="false"] .pt{opacity:0}
  .ver[aria-pressed="true"] .velo{transform:scale(.36)}
  @media (prefers-reduced-motion:reduce){.ver .velo,.ver .pt{transition:none}}
</style></head><body>${cuerpo}${script}</body></html>`,
  { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-frame-options": "DENY", "referrer-policy": "no-referrer" } });

const formulario = (error = "", usuario = "") => pagina(`
<form method="post" autocomplete="on">
  <h1>Panel de Aured Studio</h1>
  <p>Entra con tu usuario y contraseña.</p>
  ${error ? `<p class="err" role="alert">${esc(error)}</p>` : ""}
  <label>Usuario<input name="usuario" autocomplete="username" required value="${esc(usuario)}" autofocus></label>
  <label>Contraseña<span class="clave"><input id="clave" name="clave" type="password" autocomplete="current-password" required>
    <button class="ver" type="button" aria-controls="clave" aria-pressed="false" aria-label="Mostrar contraseña" title="Mostrar contraseña">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="15" height="15" rx="4" fill="none" stroke="currentColor" stroke-width="1.75"/>
        <circle class="pt" cx="6.25" cy="9.5" r="1.25"/><circle class="pt" cx="9.5" cy="9.5" r="1.25"/><circle class="pt" cx="12.75" cy="9.5" r="1.25"/>
        <rect class="velo" x="7" y="7" width="14" height="14" rx="4"/>
      </svg>
    </button></span></label>
  <button type="submit">Entrar</button>
</form>`, `<script>
(() => {
  const b = document.querySelector(".ver"), i = document.getElementById("clave");
  b.addEventListener("click", () => {
    const ver = i.type === "password";
    i.type = ver ? "text" : "password";
    b.setAttribute("aria-pressed", ver);
    b.title = b.ariaLabel = ver ? "Ocultar contraseña" : "Mostrar contraseña";
    b.setAttribute("aria-label", b.title);
    i.focus({ preventScroll: true });
  });
})();
</script>`);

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
