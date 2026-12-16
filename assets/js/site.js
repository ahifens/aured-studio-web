(() => {
  const d = document, root = d.documentElement;
  root.classList.remove("no-js");

  /* Iconos (trazados Lucide, ISC) */
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    external: '<path d="M7 17 17 7M8 7h9v9"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'
  };
  const icon = (n, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;
  window.auredIcon = icon;
  d.querySelectorAll("[data-icon]").forEach(el => { el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)); });

  const logo = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="13.5" height="13.5" rx="4" fill="var(--color-text-primary)"/><rect x="9" y="9" width="13.5" height="13.5" rx="4" fill="var(--color-accent-default)"/><rect x="9" y="9" width="6" height="6" rx="1.5" fill="var(--paper)"/></svg>`;
  const page = d.body.dataset.page || "";
  const cur = p => (p === page ? ' aria-current="page"' : "");

  /* Cabecera */
  const header = d.querySelector("[data-header]");
  if (header) header.outerHTML = `
  <a class="skip" href="#main">Saltar al contenido</a>
  <header class="header" id="header">
    <div class="container header__in">
      <a class="brand" href="index.html" aria-label="Aured Studio, inicio">${logo}<span class="brand__name">aured <span>studio</span></span></a>
      <nav class="nav" id="nav" aria-label="Principal">
        <a href="index.html#trabajos"${cur("trabajos")}>Trabajos</a>
        <a href="index.html#servicios"${cur("servicios")}>Servicios</a>
        <a href="plantillas.html"${cur("plantillas")}>Plantillas</a>
        <a href="index.html#proceso">Proceso</a>
        <a href="encargar.html"${cur("encargar")}>Encargar</a>
      </nav>
      <div class="header__actions">
        <button class="btn btn--ghost btn--sm theme-btn" type="button" aria-label="Cambiar tema">${icon("sun", "icon sun")}${icon("moon", "icon moon")}</button>
        <a class="btn btn--primary btn--sm" href="encargar.html">Pide presupuesto ${icon("arrow")}</a>
        <button class="btn btn--ghost btn--sm menu-btn" type="button" aria-controls="nav" aria-expanded="false" aria-label="Abrir menú">${icon("menu")}</button>
      </div>
    </div>
  </header>`;

  /* Pie */
  const footer = d.querySelector("[data-footer]");
  const c = (window.AURED || {}).contacto || {};
  if (footer) footer.outerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div style="display:grid;gap:1rem;align-content:start">
          <a class="brand" href="index.html">${logo}<span class="brand__name">aured <span>studio</span></span></a>
          <p class="muted" style="max-width:22rem">Software con criterio. Diseñamos y desarrollamos productos digitales claros, rápidos y fiables.</p>
        </div>
        <div><h4>Estudio</h4><ul><li><a href="index.html#servicios">Servicios</a></li><li><a href="index.html#trabajos">Trabajos</a></li><li><a href="index.html#proceso">Proceso</a></li><li><a href="index.html#finapocket">FinaPocket</a></li></ul></div>
        <div><h4>Contratar</h4><ul><li><a href="encargar.html">Web a medida</a></li><li><a href="plantillas.html">Plantillas</a></li><li><a href="mailto:${c.email}">${c.email}</a></li></ul></div>
        <div><h4>Legal</h4><ul><li><a href="legal.html#aviso">Aviso legal</a></li><li><a href="legal.html#privacidad">Privacidad</a></li><li><a href="legal.html#cookies">Cookies</a></li></ul></div>
      </div>
      <div class="footer__bottom"><span class="footer__copy">© ${new Date().getFullYear()} Aured Studio<a class="footer__panel" href="/admin/" rel="nofollow" aria-label="Panel de gestión" title="Panel de gestión">${logo}</a></span><span class="mono">Hecho a mano en ${c.ciudad}</span></div>
    </div>
  </footer>`;

  /* Tema claro / oscuro */
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  d.querySelector(".theme-btn")?.addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  /* Menú móvil */
  const nav = d.getElementById("nav"), mb = d.querySelector(".menu-btn");
  const setMenu = open => { nav.classList.toggle("is-open", open); mb.setAttribute("aria-expanded", open); };
  mb?.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav?.addEventListener("click", e => e.target.closest("a") && setMenu(false));
  d.addEventListener("keydown", e => e.key === "Escape" && nav?.classList.contains("is-open") && (setMenu(false), mb.focus()));

  /* Cabecera con borde al hacer scroll */
  const hdr = d.getElementById("header");
  const onScroll = () => hdr?.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Revelado */
  const io = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  window.auredReveal = el => io ? io.observe(el) : el.classList.add("is-in");
  d.querySelectorAll(".reveal").forEach(window.auredReveal);

  /* Utilidades para tarjetas */
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const eur = n => n == null ? '<span class="placeholder">precio</span>' : new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

  /* Mosaico: patrón estable a partir de un texto (mismo nombre, mismo dibujo) */
  const seed = str => { let h = 2166136261; for (const ch of String(str)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; };
  window.auredSeed = seed;

  window.auredWorkCard = p => {
    const ext = /^https?:/.test(p.url || "");
    const tag = p.url ? "a" : "article";
    const rnd = seed(p.titulo);
    const ph = Array.from({ length: 24 }, () => `<i${rnd() < .12 ? ' style="background:var(--color-accent-default);border:0"' : ""}></i>`).join("");
    return `
    <${tag} class="case reveal"${p.url ? ` href="${esc(p.url)}"` : ""} data-type="${esc(p.tipo)}"${ext ? ' target="_blank" rel="noopener"' : ""}>
      <div class="case__media">
        <div class="case__frame">${p.imagen ? `<img src="${esc(p.imagen)}" alt="" loading="lazy">` : `<div class="case__ph" aria-hidden="true">${ph}</div>`}</div>
        ${p.url ? `<span class="case__tile" aria-hidden="true">${icon(ext ? "external" : "arrow")}</span>` : ""}
      </div>
      <div class="case__body">
        <div class="case__num"><span class="mono">${esc(p.anio || "")}</span></div>
        <h3 class="case__title">${esc(p.titulo)}${ext ? ' <span class="sr-only">(abre en otra pestaña)</span>' : ""}</h3>
        <span class="case__client">${esc(p.cliente || "")}</span>
        <p>${esc(p.resumen || "")}</p>
        <div class="tags">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}${p.estado ? `<span class="tag tag--accent">${esc(p.estado)}</span>` : ""}${p.ejemplo ? '<span class="tag tag--warning">Ejemplo</span>' : ""}</div>
        ${p.url ? `<span class="case__go">${ext ? `Visitar ${esc(p.dominio || "la web")}` : "Ver más"} ${icon(ext ? "external" : "arrow")}</span>` : ""}
      </div>
    </${tag}>`;
  };

  window.auredTplCard = t => {
    const rnd = seed(t.slug);
    const prev = Array.from({ length: 24 }, (_, i) => {
      const r = rnd();
      const cls = i < 6 ? (i === 0 ? "k" : i === 5 ? "a" : "") : r < .14 ? "k" : r < .24 ? "a" : "";
      return `<i${cls ? ` class="${cls}"` : ""}></i>`;
    }).join("");
    return `
    <article class="tpl reveal" data-type="${esc(t.categoria)}">
      <div class="tpl__prev" aria-hidden="true">${prev}</div>
      <div class="tpl__top"><span>${esc(t.categoria)}</span>${t.ejemplo ? '<span class="tag tag--warning">Ejemplo</span>' : ""}</div>
      <h3>${esc(t.nombre)}</h3>
      <p>${esc(t.resumen)}</p>
      <ul>${t.incluye.map(i => `<li>${icon("check")}${esc(i)}</li>`).join("")}</ul>
      <div class="tpl__foot">
        <div class="tpl__price"><strong>${eur(t.precio)}</strong><span>+ IVA</span></div>
        ${t.venta
          ? `<button class="btn btn--primary btn--sm" type="button" data-comprar="${esc(t.slug)}">Comprar</button>`
          : `<a class="btn btn--primary btn--sm" href="encargar.html?plantilla=${encodeURIComponent(t.slug)}">La quiero</a>`}
      </div>
    </article>`;
  };

  /* Compra de plantillas: confirmación (derecho de desistimiento) y paso a Stripe Checkout por /api/comprar */
  let buyDlg;
  const buyDialog = t => {
    if (!buyDlg) {
      buyDlg = d.createElement("dialog");
      buyDlg.className = "buy";
      buyDlg.setAttribute("aria-labelledby", "buy-title");
      buyDlg.innerHTML = `
        <form method="post" action="/api/comprar">
          <input type="hidden" name="plantilla"><input type="hidden" name="idioma">
          <h2 class="h3" id="buy-title">Comprar plantilla</h2>
          <p class="buy__name"><strong></strong>: <span></span></p>
          <p class="buy__price"><strong></strong> <span>IVA incluido</span></p>
          <ul class="checks">
            <li>${icon("check")}<span>Pago seguro con Stripe (tarjeta, Apple Pay, Google Pay).</span></li>
            <li>${icon("check")}<span>Descarga al momento y enlace por email: vale 48 horas y 3 descargas.</span></li>
          </ul>
          <label class="buy__ok"><input type="checkbox" name="acepto" value="si" required>
            <span>Quiero recibir la plantilla ahora y sé que, al ser contenido digital, una vez descargada pierdo el derecho de desistimiento. Acepto las <a href="legal.html#condiciones" target="_blank" rel="noopener">condiciones de venta</a>.</span></label>
          <div class="buy__actions">
            <button class="btn btn--secondary" type="button" value="cancel" data-close>Cancelar</button>
            <button class="btn btn--accent" type="submit">Ir al pago ${icon("arrow")}</button>
          </div>
        </form>`;
      d.body.append(buyDlg);
      buyDlg.querySelector("[data-close]").addEventListener("click", () => buyDlg.close());
      buyDlg.addEventListener("click", e => { if (e.target === buyDlg) buyDlg.close(); });
      buyDlg.querySelector("form").addEventListener("submit", e => {
        const b = e.target.querySelector('[type="submit"]'); b.disabled = true; b.setAttribute("aria-busy", "true");
      });
    }
    const f = buyDlg.querySelector("form");
    f.reset();
    f.querySelector('[type="submit"]').disabled = false;
    f.plantilla.value = t.slug;
    f.idioma.value = (window.auredI18n && auredI18n.lang) || "es";
    buyDlg.querySelector(".buy__name strong").textContent = t.nombre;
    buyDlg.querySelector(".buy__name span").textContent = t.resumen;
    buyDlg.querySelector(".buy__price strong").textContent = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(Math.round(t.precio * 121) / 100);
    buyDlg.showModal();
  };
  d.addEventListener("click", e => {
    const b = e.target.closest("[data-comprar]"); if (!b) return;
    const t = (window.AURED?.plantillas || []).find(x => x.slug === b.dataset.comprar);
    if (t) buyDialog(t);
  });
  // Al volver de Stripe sin pagar
  if (new URLSearchParams(location.search).get("compra") === "cancelada") {
    const n = d.createElement("p"); n.className = "notice"; n.setAttribute("role", "status");
    n.textContent = "Has cancelado el pago. No se te ha cobrado nada.";
    d.querySelector("#main .container")?.prepend(n);
  }

  /* Mosaico del titular: rellena cada hueco con teselas que encajan */
  const fillMosaic = () => d.querySelectorAll(".mosaic").forEach((m, k) => {
    const cs = getComputedStyle(m), t = parseFloat(cs.gridAutoRows) || 40, g = parseFloat(cs.rowGap) || 6;
    const cols = Math.max(1, Math.floor((m.clientWidth + g) / (t + g))), rows = Math.max(1, Math.floor((m.clientHeight + g) / (t + g)));
    const n = cols * rows; if (m.childElementCount === n) return;
    const rnd = seed("aured" + k);
    m.innerHTML = Array.from({ length: n }, (_, i) => {
      const r = rnd(), c = i % cols;
      // Densidad mayor junto al texto: en «a» a la izquierda, en «b» (rtl) también al principio
      const near = 1 - c / cols;
      const cls = i === 1 + cols ? "u" : r < .1 + near * .18 ? "k" : r < .16 + near * .24 ? "a" : "";
      return cls === "u" ? `<i class="u">${logo}</i>` : `<i${cls ? ` class="${cls}"` : ""}></i>`;
    }).join("");
  });
  if (d.querySelector(".mosaic")) { fillMosaic(); d.fonts?.ready.then(fillMosaic); let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(fillMosaic, 150); }); }

  /* Filtros genéricos: <div class="filters" data-filter="#lista"> */
  d.querySelectorAll("[data-filter]").forEach(f => {
    const list = d.querySelector(f.dataset.filter);
    f.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      f.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      list.querySelectorAll("[data-type]").forEach(card => {
        card.hidden = b.dataset.value !== "todas" && card.dataset.type !== b.dataset.value;
      });
    });
  });
})();
