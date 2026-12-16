/* Aured Studio — movimiento («Mosaico»). Respeta prefers-reduced-motion. */
(() => {
  const d = document, root = d.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Índice para escalonar revelados dentro de cada grupo */
  d.querySelectorAll(".grid, .svc, .process, .faq, .shelf, .perks").forEach(g => {
    [...g.children].forEach((c, i) => c.style.setProperty("--i", i));
  });
  d.querySelectorAll(".phone__bar span").forEach((s, i) => s.style.setProperty("--i", i));

  /* Barra de progreso de lectura */
  const bar = d.createElement("div"); bar.className = "scroll-progress"; bar.setAttribute("aria-hidden", "true"); d.body.prepend(bar);
  let ticking = false;
  const prog = () => { const h = root.scrollHeight - innerHeight; bar.style.setProperty("--p", h > 0 ? scrollY / h : 0); ticking = false; };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(prog); } }, { passive: true }); prog();

  if (reduced) return;
  root.classList.add("motion-ready");

  const once = (els, fn, opts = { rootMargin: "0px 0px -12% 0px" }) => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), opts);
    els.forEach(el => io.observe(el));
  };
  const countUp = (el, to, ms, fmt) => {
    const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 4; el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  /* Titulares: cada palabra emerge de su línea */
  const split = h => {
    let i = 0;
    h.innerHTML = h.innerHTML.trim().split(/\s+(?![^<]*>)/).map(w => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(" ");
    h.classList.add("split");
  };
  d.querySelectorAll(".page-head .display").forEach(h => { split(h); requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add("is-in"))); });

  /* Portada: las líneas entran desde lados opuestos y el mosaico se monta tesela a tesela */
  const hero = d.querySelector(".hero");
  if (hero) {
    hero.querySelectorAll(".hero__top, .hero__row > *").forEach((el, k) => { el.classList.add("hero-in"); el.style.setProperty("--d", 500 + k * 110 + "ms"); });
    const build = () => hero.querySelectorAll(".mosaic").forEach(m => [...m.children].forEach((t, i) => t.style.setProperty("--i", i % 40)));
    build();
    requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add("is-in")));

    // Las teselas se encienden al pasar el cursor
    if (fine) {
      const lit = new Map();
      hero.addEventListener("pointermove", e => {
        const t = e.target.closest?.(".mosaic i"); if (!t || t.classList.contains("lit")) return;
        t.classList.add("lit"); clearTimeout(lit.get(t));
        lit.set(t, setTimeout(() => t.classList.remove("lit"), 700));
      }, { passive: true });
    }
    // Y de vez en cuando, alguna cambia sola
    let idle = setInterval(() => {
      if (d.hidden) return;
      const all = hero.querySelectorAll(".mosaic i:not(.k):not(.a):not(.u)");
      const t = all[Math.floor(Math.random() * all.length)]; if (!t) return;
      t.classList.add("lit"); setTimeout(() => t.classList.remove("lit"), 900);
    }, 1400);
    addEventListener("pagehide", () => clearInterval(idle));
  }

  /* Proceso: el logo se monta fase a fase */
  once(d.querySelectorAll(".process"), el => el.classList.add("is-in"), { rootMargin: "0px 0px -20% 0px" });

  /* Dos caminos: las dos teselas se acercan hasta solaparse */
  once(d.querySelectorAll(".paths"), el => el.classList.add("is-in"), { rootMargin: "0px 0px -20% 0px" });

  /* FinaPocket */
  once(d.querySelectorAll(".product"), el => {
    el.classList.add("is-in");
    const amt = el.querySelector(".phone__amt");
    if (amt) { const f = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" }); countUp(amt, 1250.5, 1400, v => f.format(v) + " €"); }
  });

  /* Llamada final: el logo gira al entrar */
  once(d.querySelectorAll(".finale"), el => el.classList.add("is-in"));

  /* Casos: la imagen se desplaza un poco con el scroll */
  const frames = () => d.querySelectorAll(".case__frame img");
  let pt = false;
  const par = () => { frames().forEach(img => { const r = img.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; img.style.translate = `0 ${(k * -18).toFixed(1)}px`; }); pt = false; };
  addEventListener("scroll", () => { if (!pt) { pt = true; requestAnimationFrame(par); } }, { passive: true });

  /* Filtros: los casos reaparecen */
  d.querySelectorAll("[data-filter]").forEach(f => {
    f.addEventListener("click", e => {
      if (!e.target.closest("button")) return;
      let k = 0;
      d.querySelector(f.dataset.filter)?.querySelectorAll("[data-type]").forEach(c => {
        if (c.hidden) return; c.classList.remove("pop"); void c.offsetWidth; c.style.setProperty("--k", k++); c.classList.add("pop");
      });
    });
  });

  /* Formulario por pasos: entra desde el lado correcto */
  d.addEventListener("click", e => {
    const b = e.target.closest("[data-next], [data-prev]"); if (!b) return;
    const s = d.querySelector(".fstep.is-active"); if (!s) return;
    s.classList.remove("from-left", "from-right"); void s.offsetWidth;
    s.classList.add(b.matches("[data-next]") ? "from-right" : "from-left");
  });
})();
