/* XM Consulting · interacciones, secuencias del Capitán y sus gadgets */
(() => {
  const d = document, html = d.documentElement;
  html.classList.add('js');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo(0, 0);
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => innerWidth <= 760;

  const y = $('#y'); if (y) y.textContent = new Date().getFullYear();

  // ---------- menú móvil ----------
  const burger = $('.burger'), mnav = $('#menu');
  const toggle = open => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mnav.hidden = !open;
    html.style.overflow = open ? 'hidden' : '';
    if (window.lenis) open ? lenis.stop() : lenis.start();
  };
  burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', mnav).forEach(a => a.addEventListener('click', () => toggle(false)));

  // ---------- encabezado ----------
  const hdr = $('.hdr');
  const onScroll = () => hdr.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---------- formulario (abre el correo; conectar a backend al publicar) ----------
  const form = $('.form');
  const qs = new URLSearchParams(location.search).get('servicio');
  if (form && qs && form.servicio) form.servicio.value = qs;
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form), msg = $('.form__msg', form);
    if (!f.get('nombre') || !/^\S+@\S+\.\S+$/.test(f.get('correo') || '')) { msg.textContent = 'Escribe tu nombre y un correo válido.'; return; }
    const body = [...f.entries()].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
    try { location.href = `mailto:contacto@xmc.mx?subject=${encodeURIComponent('Consulta gratuita · ' + (f.get('institucion') || f.get('nombre')))}&body=${encodeURIComponent(body)}`; } catch (err) {}
    msg.textContent = 'Gracias. Si tu correo no se abrió, escríbenos a contacto@xmc.mx o llama al 55 9346 5097.';
  });

  // =========================================================
  //  Secuencias de cuadros (webp con transparencia) en canvas
  // =========================================================
  class Seq {
    constructor(canvas, name, n) {
      this.c = canvas; this.x = canvas.getContext('2d'); this.name = name; this.n = n;
      this.dir = isMobile() ? 'm' : 'd'; this.fr = new Array(n); this.i = 0; this.started = false;
    }
    // cada secuencia viene en un solo binario: [n][n tamaños uint32][webp, webp, ...]
    async one(i) {
      try {
        const bm = await createImageBitmap(new Blob([this.pack[i]], { type: 'image/webp' }));
        if (!this.fr.some(Boolean)) { this.c.width = bm.width; this.c.height = bm.height; }
        this.fr[i] = bm; this.pack[i] = null; this.draw();
      } catch (e) {}
    }
    load() {
      if (this.started) return this.ready; this.started = true;
      // primero el cuadro 0, luego pasadas cada vez más finas: el scroll funciona desde el inicio
      const order = [], seen = new Set();
      for (const step of [Math.max(1, this.n - 1), 8, 4, 2, 1])
        for (let i = 0; i < this.n; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); }
      if (!seen.has(this.n - 1)) order.push(this.n - 1);
      this.ready = (async () => {
        // cuadro 0 suelto (ligero) para que aparezca de inmediato mientras baja el paquete
        try {
          const p = await fetch(`assets/seq/${this.name}-${this.dir}-0.webp`);
          if (p.ok && !this.fr[0]) { const bm = await createImageBitmap(await p.blob()); this.c.width = bm.width; this.c.height = bm.height; this.fr[0] = bm; this.draw(); }
        } catch (e) {}
        try {
          const r = await fetch(`assets/seq/${this.name}-${this.dir}.txt`), b64 = await r.text(), bs = atob(b64), u8 = new Uint8Array(bs.length); for (let q = 0; q < bs.length; q++) u8[q] = bs.charCodeAt(q); const ab = u8.buffer, dv = new DataView(ab);
          const n = dv.getUint32(0, true); let o = 4 + 4 * n; this.pack = [];
          for (let k = 0; k < n; k++) { const len = dv.getUint32(4 + 4 * k, true); this.pack.push(new Uint8Array(ab, o, len)); o += len; }
        } catch (e) { return; }
        await this.one(order[0]);
        for (let k = 1; k < order.length; k += 6) await Promise.all(order.slice(k, k + 6).map(i => this.one(i)));
      })();
      return this.ready;
    }
    set(f) {
      if (this.smooth) { this.t = Math.max(0, Math.min(this.n - 1, f)); if (!this.raf) this.raf = requestAnimationFrame(() => this.tick()); return; }
      const i = Math.max(0, Math.min(this.n - 1, Math.round(f))); if (i !== this.i) { this.i = i; this.draw(); }
    }
    // modo suave: el cuadro persigue al scroll con inercia y mezcla los dos cuadros vecinos
    tick() {
      this.raf = 0; if (this.cur == null) this.cur = this.t;
      const d = this.t - this.cur; this.cur = Math.abs(d) < .01 ? this.t : this.cur + d * .22;
      this.i = Math.floor(this.cur); this.fx = this.cur - this.i; this.draw();
      if (this.cur !== this.t) this.raf = requestAnimationFrame(() => this.tick());
    }
    draw() {
      let k = this.i, a = null;
      for (let s = 0; s < this.n && !a; s++) { a = this.fr[k - s] || this.fr[k + s] || null; }
      if (!a) return;
      this.x.clearRect(0, 0, this.c.width, this.c.height);
      this.x.globalAlpha = 1; this.x.drawImage(a, 0, 0, this.c.width, this.c.height);
      const nx = this.smooth && this.fx > .04 && this.fr[this.i] === a ? this.fr[this.i + 1] : null;
      if (nx) { this.x.globalAlpha = this.fx; this.x.drawImage(nx, 0, 0, this.c.width, this.c.height); this.x.globalAlpha = 1; }
    }
  }
  // carga perezosa: empieza cuando el elemento está a 2 pantallas
  const lazy = (el, fn) => {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: '200% 0px' });
    io.observe(el);
  };

  const home = !!$('.journey');
  const cap = home ? new Seq($('.cap'), 'capitan', 61) : null;
  if (cap) cap.load();
  const gadgets = $$('.gadget').map(g => {
    const s = new Seq($('.gadget__cv', g), g.dataset.seq, +g.dataset.n); s.smooth = true;
    lazy(g, () => s.load());
    return { el: g, s };
  });
  const fly = $('.fly') ? new Seq($('.fly'), 'vuela', 41) : null;
  if (fly) lazy($('.contact'), () => fly.load());

  // ---------- blog: filtros por tema ----------
  const chips = $$('.chip[data-f]');
  chips.forEach(c => c.addEventListener('click', () => {
    const f = c.dataset.f; let n = 0;
    chips.forEach(x => x.setAttribute('aria-pressed', x === c));
    $$('.blog__grid .post').forEach(p => { const ok = f === '*' || p.dataset.cat === f; p.hidden = !ok; if (ok) n++; });
    const big = $('.post--big'); if (big) big.style.gridColumn = f === '*' ? '' : 'auto';
    const e = $('.blog__empty'); if (e) e.hidden = n > 0;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));
  // ---------- índice activo (servicios y artículos) ----------
  const spy = links => {
    const map = new Map(links.map(a => [$(a.getAttribute('href')), a]).filter(([t]) => t));
    if (!map.size) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.remove('on')); map.get(e.target).classList.add('on'); } }), { rootMargin: '-35% 0px -60% 0px' });
    map.forEach((a, t) => io.observe(t));
  };
  spy($$('.svx__nav li a')); spy($$('.art__toc a'));

  // conteo con separador de miles
  const fmt = n => Math.round(n).toLocaleString('en-US');

  if (!window.gsap || !window.ScrollTrigger) { html.classList.remove('js'); $$('.statement__h').forEach(h => h.style.opacity = 1); return; }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  ScrollTrigger.clearScrollMemory('manual');

  // ---------- scroll suave (solo rueda; en táctil queda nativo) ----------
  if (!reduce && window.Lenis) {
    const lenis = window.lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    if (window.lenis) lenis.scrollTo(id === '#inicio' ? 0 : t, { offset: 0, duration: 1.4 });
    else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));

  // texto del statement palabra por palabra
  const sh = $('.statement__h');
  if (sh) sh.innerHTML = sh.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');

  // marcar elementos que aparecen al hacer scroll
  $$('.tag, .h2, .lead, .statement__p, .pts li, .card, .cdata, .form, .num, .gadget__n, .gadget__t, .gadget__d, .post, .sv, .qa__i, .pill3__i, .why__i, .mem, .cbox, .ally__list li, .sine__steps li, .intro__t, .ctp__t, .about__more, .ph').forEach(el => {
    if (!el.closest('.hero') && !el.closest('.gadget') && !el.closest('.pgh') && !el.closest('.arth')) el.classList.add('reveal');
  });

  if (reduce) {
    if (cap) cap.set(60); gadgets.forEach(g => g.s.load().then(() => g.s.set(0)));
    $$('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    $$('.caps li, .scan li').forEach(li => li.classList.add('on'));
    if (fly) fly.load().then(() => fly.set(0));
    return;
  }

  // ---------- páginas interiores: entrada y parallax del Capitán ----------
  if ($('.pgh, .arth')) {
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from('.pgh__ghost', { xPercent: -8, opacity: 0, duration: 1.6 }, 0)
      .from('.crumbs, .pgh__t > span, .arth__t, .pgh__lead, .arth .lead, .pgh__chips li, .arth__m', { y: 40, opacity: 0, duration: 1.1, stagger: .07 }, .1)
      .from('.pgh__pose, .pgh__ph', { y: 120, opacity: 0, duration: 1.5 }, .2)
      .from('.arth .cov', { y: 40, opacity: 0, duration: 1.3 }, .25);
    $$('.pgh__pose, .pgh__ph').forEach(p => gsap.to(p, { yPercent: p.classList.contains('ph') ? 6 : 12, ease: 'none', scrollTrigger: { trigger: p.parentElement, start: 'top top', end: 'bottom top', scrub: true } }));
    $$('.pgh__ghost').forEach(g => gsap.to(g, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: g.parentElement, start: 'top top', end: 'bottom top', scrub: true } }));
  }
  // el Capitán de las bandas aparece al entrar
  $$('.ctab__pose, .capa__pose, .sine__media img').forEach(p => gsap.from(p, { y: 80, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 92%' } }));
  $$('.sine__toast').forEach(t => gsap.from(t, { x: 40, opacity: 0, scale: .9, duration: .9, ease: 'back.out(1.6)', scrollTrigger: { trigger: t, start: 'top 80%' } }));

  // ---------- entrada ----------
  if (home) gsap.set('.stage__cap', { xPercent: -50 });
  if (home) gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.giant span', { yPercent: 70, opacity: 0, duration: 1.4, stagger: .14 }, .1)
    .from('.cap', { y: '18%', opacity: 0, duration: 1.6 }, .25)
    .from('.glow', { scale: .6, opacity: 0, duration: 2, ease: 'power2.out' }, 0)
    .from('.skyline', { y: 80, opacity: 0, duration: 1.8 }, .2)
    .from('.hero__foot > * > *, .scrollhint', { y: 26, opacity: 0, duration: 1, stagger: .07 }, .7);

  // ---------- viaje del héroe ----------
  const J = $('.journey'), capEl = $('.stage__cap'), flash = $('.flash'), threats = $$('.th');
  let jt;
  const buildJourney = () => {
    if (!home) return;
    if (jt) { jt.scrollTrigger.kill(); jt.kill(); }
    const m = isMobile(), W = innerWidth, H = innerHeight;
    gsap.set(capEl, { x: 0, y: 0, scale: 1, opacity: 1 });
    gsap.set(threats, { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
    // punto donde queda el escudo (último cuadro): 66% del ancho, 40% del alto del Capitán
    const r = capEl.getBoundingClientRect();
    const hx = r.left + r.width * .66 - W / 2, hy = r.top + r.height * .40 - H / 2;
    const P = { f: 0 };
    jt = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: J, start: 'top top', end: 'bottom bottom', scrub: .7, invalidateOnRefresh: true }
    });
    jt.set({}, {}, 1)
      // 1 · levanta el escudo
      .to(P, { f: 60, duration: .16, ease: 'power1.inOut', onUpdate: () => cap.set(P.f) }, 0)
      .to('.giant--a', { yPercent: -70, duration: .45 }, 0)
      .to('.giant--b', { yPercent: -35, duration: .45 }, 0)
      .to('.skyline', { y: m ? -40 : -120, duration: .45 }, 0)
      .to('.glow', { scale: 1.25, duration: .45 }, 0)
      .fromTo('.hero__foot', { opacity: 1 }, { opacity: 0, y: m ? -60 : -30, duration: m ? .14 : .3, immediateRender: false }, m ? .04 : .08);
    // 2 · las amenazas chocan contra el escudo y salen despedidas
    threats.forEach((t, i) => {
      // cada amenaza llega frenando, se queda un momento contra el escudo (se lee) y sale despedida
      const side = +t.dataset.from, hit = .2 + i * .095, hold = .035;
      const sx = side * (W * (m ? .75 : .62)), sy = (i % 2 ? 1 : -1) * H * (.18 + (i % 3) * .1);
      jt.fromTo(t, { x: sx, y: sy, opacity: 0, rotation: side * -8, xPercent: -50, yPercent: -50 },
        { x: hx - 24 * side, y: hy + (i - 2) * 10, opacity: 1, rotation: 0, duration: .05, ease: 'power3.out' }, hit - .05)
        .to(t, { x: hx - 34 * side, rotation: side * 3, duration: hold, ease: 'sine.inOut' }, hit)
        .to(t, { x: hx + side * -1 * W * .55, y: hy - H * (.35 + (i % 3) * .15), rotation: side * -40, scale: .75, duration: .07, ease: 'power2.in' }, hit + hold)
        .to(t, { opacity: 0, duration: .03, ease: 'none' }, hit + hold + .03)
        .fromTo(flash, { opacity: 1, scale: .4 }, { opacity: 0, scale: 3.2, duration: .06, ease: 'power2.out', immediateRender: false }, hit)
        .fromTo(capEl, { x: 0 }, { x: side * 7, duration: .015, yoyo: true, repeat: 1, immediateRender: false }, hit);
    });
    // 3 · se hace a un lado del texto · 4 · sale volando hacia arriba
    jt.fromTo(capEl, { x: 0, y: 0, scale: 1, opacity: 1 }, m ? { scale: .62, y: -H * .08, opacity: .8, duration: .22, ease: 'power2.inOut', immediateRender: false }
                   : { x: W * .24, y: 0, scale: .82, opacity: 1, duration: .16, ease: 'power2.inOut', immediateRender: false }, .68)
      .fromTo(capEl, { y: m ? -H * .08 : 0 }, { y: -H * 1.15, duration: .14, ease: 'power2.in', immediateRender: false }, .86);
    gsap.set(flash, { opacity: 0 });
  };
  buildJourney();

  // statement: las palabras se encienden con el scroll
  if (sh) gsap.to('.statement__h .w', {
    opacity: 1, stagger: .06, ease: 'none',
    scrollTrigger: { trigger: '.statement', start: 'top 70%', end: 'center 45%', scrub: true }
  });

  // ---------- apariciones ----------
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .08, overwrite: true })
  });

  // ---------- cifras ----------
  $$('[data-count]').forEach(el => {
    const n = +el.dataset.count; el.textContent = '0';
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to({ v: 0 }, { v: n, duration: 1.8, ease: 'power3.out', onUpdate() { el.textContent = fmt(this.targets()[0].v); } })
    });
  });

  // ---------- gadgets: giran con el scroll ----------
  gadgets.forEach(({ el, s }) => {
    const items = $$('.caps li, .scan li', el), visor = el.classList.contains('gadget--visor');
    const scanLine = $('.hud__scan', el), hud = $('.hud', el);
    const txt = $$('.gadget__n, .gadget__t, .gadget__d, .caps, .scan, .gadget__note', el);
    gsap.from(txt, { y: 40, opacity: 0, stagger: .07, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 55%' } });
    gsap.from($('.gadget__cv', el), { scale: .6, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 60%' } });
    ScrollTrigger.create({
      trigger: el, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate(st) {
        const p = st.progress;
        const f0 = +el.dataset.f0 || 0, f1 = +el.dataset.f1 || s.n - 1; s.set(f0 + Math.min(1, p / .9) * (f1 - f0));
        items.forEach((li, i) => li.classList.toggle('on', p > (visor ? .1 + i * .13 : .12 + i * .25)));
        if (scanLine) gsap.set(scanLine, { y: ((p * 4) % 1) * hud.offsetHeight });
      }
    });
    gsap.to($('.gadget__ghost', el), { xPercent: visor ? 18 : -18, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    const ring = $('.ring', el);
    if (ring) gsap.to(ring, { rotation: 140, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // ---------- servicios: carril horizontal en escritorio ----------
  const mm = gsap.matchMedia();
  if ($('.svc__track')) mm.add('(min-width: 761px)', () => {
    const track = $('.svc__track');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.svc', pin: '.svc__pin', start: 'top top', end: () => '+=' + dist(), scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 }
    });
  });

  // ---------- contacto: el Capitán cruza volando sobre la ciudad ----------
  const flyEl = $('.fly'), flyWrap = $('.fly-wrap');
  if (flyEl) gsap.fromTo(flyWrap, { x: () => -flyWrap.offsetWidth * 1.1, y: 60, rotation: -6 }, {
    x: () => innerWidth + 40, y: -40, rotation: 4, ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top 95%', end: () => isMobile() ? 'top -10%' : 'top -20%', scrub: .9, invalidateOnRefresh: true }
  });
  let flyOn = false, ft = 0;
  if (flyEl) ScrollTrigger.create({ trigger: '.contact', start: 'top bottom', end: 'bottom top', onToggle: st => { flyOn = st.isActive; } });
  gsap.ticker.add((t) => {
    if (!flyOn || !fly) return;
    const f = Math.floor(t * 12) % fly.n; if (f !== ft) { ft = f; fly.set(f); }
    // órbita suave sobre su propio eje: giro en Y, cabeceo, balanceo y flotación desfasados
    if (!reduce) gsap.set(flyEl, { transformPerspective: 1100, rotationY: Math.sin(t * .9) * 16, rotationX: Math.sin(t * .7 + 1.2) * 5, rotation: Math.sin(t * 1.1 + .4) * 3.5, y: Math.sin(t * 1.6) * 10, x: Math.cos(t * .9) * 8 });
  });
  if ($('.skyline--c')) gsap.to('.skyline--c', { y: -60, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true } });

  // ---------- pie ----------
  gsap.from('.ftr__word', { yPercent: 45, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.ftr', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // ---------- palabra del pie: ocupa el ancho exacto ----------
  const fit = () => {
    $$('.ftr__word').forEach(el => { el.style.fontSize = ''; const w = el.clientWidth, sw = el.scrollWidth; if (sw > w) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * w / sw * .98) + 'px'; });
    // las dos palabras del hero comparten tamaño: el de la más ancha cabe en el 94% del ancho
    const g = $$('.giant'); g.forEach(p => p.style.fontSize = '');
    if (!g.length) return;
    const k = Math.min(1, ...g.map(p => p.clientWidth * .94 / p.firstElementChild.offsetWidth));
    if (k < 1) g.forEach(p => p.style.fontSize = (parseFloat(getComputedStyle(p).fontSize) * k) + 'px');
  };
  fit(); if (d.fonts) d.fonts.ready.then(() => { fit(); ScrollTrigger.refresh(); });

  // ---------- recalcular al cambiar el tamaño ----------
  let lastW = innerWidth, rt;
  addEventListener('resize', () => {
    if (innerWidth === lastW) return;   // en móvil la barra del navegador cambia el alto: no reconstruir
    const wasM = lastW <= 760; lastW = innerWidth;
    clearTimeout(rt); rt = setTimeout(() => {
      if (wasM !== isMobile()) location.reload();   // cambian las secuencias (d/m)
      else { fit(); buildJourney(); ScrollTrigger.refresh(); }
    }, 250);
  });
  addEventListener('load', () => {
    if (!location.hash) { if (window.lenis) lenis.scrollTo(0, { immediate: true }); else scrollTo(0, 0); }
    buildJourney(); ScrollTrigger.refresh();
  }, { once: true });
})();


// sin huérfanas: une las dos últimas palabras de textos corridos y subtítulos
(() => {
  const sel = 'p, li, figcaption, dd, dt, h3, h4, .sv__t';
  document.querySelectorAll(sel).forEach(el => {
    if (el.closest('.marq, .giant, .crumbs, .hdr, nav')) return;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n, last = null;
    while ((n = tw.nextNode())) if (n.textContent.trim()) last = n;
    if (!last || last.parentElement.closest('a.btn, .mono')) return;
    const full = last.textContent, t = full.replace(/\s+$/, '');
    const i = t.lastIndexOf(' ');
    if (i < 1) return;
    const tail = t.slice(i + 1), prev = t.slice(0, i).split(' ').pop();
    if ((prev + tail).length > 22) return;
    last.textContent = t.slice(0, i) + ' ' + tail + full.slice(t.length);
    if (el.scrollWidth > el.clientWidth + 1) last.textContent = full;
  });
})();

/* v16: tarjetas de servicios que se enciman; cada una se fija cuando ya se leyó completa */
(()=>{const m=document.querySelector('.svx__main');if(!m)return;const f=()=>{const w=innerWidth>900;[...m.children].forEach((c,i)=>{c.style.top=w?Math.min(110+i*16,innerHeight-c.offsetHeight-24)+'px':''})};addEventListener('resize',f);addEventListener('load',f);document.fonts&&document.fonts.ready.then(f);f()})();
// v19: textos paralelos parejos. Si en una fila de tarjetas/columnas iguales un texto ocupa menos renglones
// que sus hermanos, se angosta lo justo para igualarlos (máx. 2 renglones; con 3 el texto queda deshilachado) y se balancea.
(()=>{
  const lh = e => { const cs = getComputedStyle(e), v = parseFloat(cs.lineHeight); return isNaN(v) ? parseFloat(cs.fontSize) * 1.2 : v; };
  const lines = e => Math.round(e.getBoundingClientRect().height / lh(e));
  const isLeaf = e => { const d = getComputedStyle(e).display; if (d !== 'block' && d !== 'list-item') return false;
    if ([...e.children].some(c => getComputedStyle(c).display !== 'inline')) return false; return e.textContent.trim().length > 12; };
  let done = [];
  const run = () => {
    done.forEach(e => { e.style.maxWidth = ''; e.style.textWrap = ''; }); done = [];
    document.querySelectorAll('ul,ol,div,section').forEach(par => {
      const kids = [...par.children].filter(c => c.offsetWidth > 0);
      if (kids.length < 2) return;
      const sig = k => k.tagName + '.' + k.className; if (!kids.every(k => sig(k) === sig(kids[0]))) return;
      const rows = new Map();
      kids.forEach(k => { const t = Math.round(k.getBoundingClientRect().top / 8); if (!rows.has(t)) rows.set(t, []); rows.get(t).push(k); });
      rows.forEach(row => {
        if (row.length < 2) return;
        const per = row.map(k => { const m = new Map(), c = {}; [...k.querySelectorAll('p,span,small,dd,div')].filter(isLeaf).forEach(e => { const key = e.tagName + '.' + e.className; c[key] = (c[key] || 0) + 1; m.set(key + '#' + c[key], e); }); return m; });
        [...per[0].keys()].filter(key => per.every(m => m.has(key))).forEach(key => {
          const els = per.map(m => m.get(key)), n = els.map(lines), target = Math.max(...n);
          if (target > 2 || n.every(x => x === target)) return;
          els.forEach((e, i) => {
            if (n[i] === target) { e.style.textWrap = 'balance'; done.push(e); return; }
            // el ancho más angosto que aún da 'target' renglones: renglones llenos y parejos
            const W = e.getBoundingClientRect().width; let lo = W * .35, hi = W, best = 0;
            for (let it = 0; it < 10; it++) { const mid = (lo + hi) / 2; e.style.maxWidth = mid + 'px'; if (lines(e) <= target) { best = mid; hi = mid; } else lo = mid; }
            if (best && lines((e.style.maxWidth = Math.ceil(best + 2) + 'px', e)) === target) { e.style.textWrap = 'balance'; done.push(e); } else e.style.maxWidth = '';
          });
        });
      });
    });
  };
  let t; const later = () => { clearTimeout(t); t = setTimeout(run, 150); };
  addEventListener('resize', later); addEventListener('load', later); document.fonts && document.fonts.ready.then(later);
})();
