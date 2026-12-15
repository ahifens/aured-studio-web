/* Aured Studio — movimiento. Respeta prefers-reduced-motion. */
(() => {
  const d = document, root = d.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Índice para escalonar revelados dentro de cada grupo */
  d.querySelectorAll(".grid, .steps, .faq, .compare, .hero__copy").forEach(g => {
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

  /* Titular: cada palabra emerge de su línea */
  d.querySelectorAll(".display").forEach(h => {
    let i = 0;
    h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(" ");
    h.classList.add("split");
    requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add("is-in")));
  });

  /* Hero */
  const hero = d.querySelector(".hero");
  if (hero) {
    [...d.querySelectorAll(".hero__copy > :not(h1)")].forEach((el, k) => { el.classList.add("hero-in"); el.style.setProperty("--d", 350 + k * 110 + "ms"); });
    const mock = hero.querySelector(".mock"); mock?.classList.add("build");
    mock && [...mock.children].forEach((c, i) => c.style.setProperty("--i", i));

    // Nodos en las intersecciones de la retícula y teselas flotantes
    const fx = d.createElement("div"); fx.className = "hero__fx"; fx.setAttribute("aria-hidden", "true");
    const pts = [[7, 3], [12, 2], [15, 6], [10, 7], [18, 4], [5, 8], [14, 9], [17, 1]];
    fx.innerHTML = pts.map(([x, y], i) => `<i class="hero__node" style="left:${x * 64}px;top:${y * 64}px;animation-delay:${i * 0.75}s"></i>`).join("")
      + '<i class="hero__tile" style="width:180px;height:180px;right:6%;top:12%"></i><i class="hero__tile hero__tile--b" style="width:120px;height:120px;right:14%;top:22%"></i>';
    hero.prepend(fx);

    requestAnimationFrame(() => requestAnimationFrame(() => hero.querySelectorAll(".hero-in, .build, .float-card").forEach(e => e.classList.add("is-in"))));

    // Escritura de la URL
    const url = hero.querySelector(".browser__url");
    if (url) {
      const txt = url.textContent; url.textContent = ""; const caret = d.createElement("span"); caret.className = "caret";
      const t = d.createTextNode(""); url.append(t, caret);
      let n = 0; setTimeout(function type() { t.data = txt.slice(0, ++n); if (n < txt.length) setTimeout(type, 55 + Math.random() * 60); }, 700);
    }

    // Anillo de rendimiento + contador
    const score = hero.querySelector(".score");
    if (score) {
      score.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle class="track" cx="18" cy="18" r="15.9" pathLength="100"/><circle class="bar" cx="18" cy="18" r="15.9" pathLength="100"/></svg><span class="n">0</span>';
      setTimeout(() => countUp(score.querySelector(".n"), 100, 1600, v => Math.round(v)), 1100);
    }

    // Inclinación del navegador con el ratón
    const vis = hero.querySelector(".hero__visual"), br = vis?.querySelector(".browser");
    if (fine && br) {
      hero.addEventListener("pointermove", e => {
        const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        br.style.setProperty("--ry", (-6 + x * 8).toFixed(2) + "deg"); br.style.setProperty("--rx", (2 - y * 6).toFixed(2) + "deg");
      });
      hero.addEventListener("pointerleave", () => { br.style.removeProperty("--ry"); br.style.removeProperty("--rx"); });
    }
  }

  /* Proceso y FinaPocket */
  once(d.querySelectorAll(".steps"), el => el.classList.add("is-in"), { rootMargin: "0px 0px -25% 0px" });
  once(d.querySelectorAll(".product"), el => {
    el.classList.add("is-in");
    const amt = el.querySelector(".phone__amt");
    if (amt) { const f = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" }); countUp(amt, 1250.5, 1400, v => f.format(v) + " €"); }
  });

  /* Tarjetas: foco que sigue al cursor */
  if (fine) d.addEventListener("pointermove", e => {
    const c = e.target.closest?.(".card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });

  /* Filtros: píldora deslizante y tarjetas que reaparecen */
  d.querySelectorAll("[data-filter]").forEach(f => {
    const pill = d.createElement("span"); pill.className = "filters__pill"; pill.setAttribute("aria-hidden", "true"); f.prepend(pill);
    const place = () => { const b = f.querySelector('[aria-pressed="true"]'); if (!b) return;
      pill.style.width = b.offsetWidth + "px"; pill.style.height = b.offsetHeight + "px"; pill.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px)`; };
    place(); addEventListener("resize", place); d.fonts?.ready.then(place);
    f.addEventListener("click", e => {
      if (!e.target.closest("button")) return;
      requestAnimationFrame(place);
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
