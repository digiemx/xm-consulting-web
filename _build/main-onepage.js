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
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form), msg = $('.form__msg', form);
    if (!f.get('nombre') || !/^\S+@\S+\.\S+$/.test(f.get('correo') || '')) { msg.textContent = 'Escribe tu nombre y un correo válido.'; return; }
    const body = [...f.entries()].map(([k, v]) => `${k}: ${v}`).join('\n');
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
    // cada secuencia viene en un solo archivo: { n, f: [webp en base64] }
    async one(i) {
      try {
        const b = atob(this.pack[i]), u = new Uint8Array(b.length);
        for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k);
        const bm = await createImageBitmap(new Blob([u], { type: 'image/webp' }));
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
        try { const r = await fetch(`assets/seq/${this.name}-${this.dir}.json`); this.pack = (await r.json()).f; } catch (e) { return; }
        await this.one(order[0]);
        for (let k = 1; k < order.length; k += 6) await Promise.all(order.slice(k, k + 6).map(i => this.one(i)));
      })();
      return this.ready;
    }
    set(f) { const i = Math.max(0, Math.min(this.n - 1, Math.round(f))); if (i !== this.i) { this.i = i; this.draw(); } }
    draw() {
      let k = this.i, a = null;
      for (let s = 0; s < this.n && !a; s++) { a = this.fr[k - s] || this.fr[k + s] || null; }
      if (!a) return;
      this.x.clearRect(0, 0, this.c.width, this.c.height);
      this.x.drawImage(a, 0, 0, this.c.width, this.c.height);
    }
  }
  // carga perezosa: empieza cuando el elemento está a 2 pantallas
  const lazy = (el, fn) => {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: '200% 0px' });
    io.observe(el);
  };

  const cap = new Seq($('.cap'), 'capitan', 61);
  cap.load();
  const gadgets = $$('.gadget').map(g => {
    const s = new Seq($('.gadget__cv', g), g.dataset.seq, +g.dataset.n);
    lazy(g, () => s.load());
    return { el: g, s };
  });
  const fly = new Seq($('.fly'), 'vuela', 41);
  lazy($('.contact'), () => fly.load());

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
  sh.innerHTML = sh.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');

  // marcar elementos que aparecen al hacer scroll
  $$('.tag, .h2, .lead, .statement__p, .pts li, .card, .cdata, .form, .num, .gadget__n, .gadget__t, .gadget__d').forEach(el => {
    if (!el.closest('.hero') && !el.closest('.gadget')) el.classList.add('reveal');
  });

  if (reduce) {
    cap.set(60); gadgets.forEach(g => g.s.load().then(() => g.s.set(0)));
    $$('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    $$('.caps li, .scan li').forEach(li => li.classList.add('on'));
    fly.load().then(() => fly.set(0));
    return;
  }

  // ---------- entrada ----------
  gsap.set('.stage__cap', { xPercent: -50 });
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.giant span', { yPercent: 70, opacity: 0, duration: 1.4, stagger: .14 }, .1)
    .from('.cap', { y: '18%', opacity: 0, duration: 1.6 }, .25)
    .from('.glow', { scale: .6, opacity: 0, duration: 2, ease: 'power2.out' }, 0)
    .from('.skyline', { y: 80, opacity: 0, duration: 1.8 }, .2)
    .from('.hero__foot > * > *, .scrollhint', { y: 26, opacity: 0, duration: 1, stagger: .07 }, .7);

  // ---------- viaje del héroe ----------
  const J = $('.journey'), capEl = $('.stage__cap'), flash = $('.flash'), threats = $$('.th');
  let jt;
  const buildJourney = () => {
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
  gsap.to('.statement__h .w', {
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
        s.set(Math.min(1, p / .9) * (s.n - 1));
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
  mm.add('(min-width: 761px)', () => {
    const track = $('.svc__track');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.svc', pin: '.svc__pin', start: 'top top', end: () => '+=' + dist(), scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 }
    });
  });

  // ---------- contacto: el Capitán cruza volando sobre la ciudad ----------
  const flyEl = $('.fly'), flyWrap = $('.fly-wrap');
  gsap.fromTo(flyWrap, { x: () => -flyWrap.offsetWidth * 1.1, y: 60, rotation: -6 }, {
    x: () => innerWidth + 40, y: -40, rotation: 4, ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top 95%', end: () => isMobile() ? 'top -10%' : 'top -20%', scrub: .9, invalidateOnRefresh: true }
  });
  let flyOn = false, ft = 0;
  ScrollTrigger.create({ trigger: '.contact', start: 'top bottom', end: 'bottom top', onToggle: st => { flyOn = st.isActive; } });
  gsap.ticker.add((t) => {
    if (!flyOn) return;
    const f = Math.floor(t * 12) % fly.n; if (f !== ft) { ft = f; fly.set(f); }
    // órbita suave sobre su propio eje: giro en Y, cabeceo, balanceo y flotación desfasados
    if (!reduce) gsap.set(flyEl, { transformPerspective: 1100, rotationY: Math.sin(t * .9) * 16, rotationX: Math.sin(t * .7 + 1.2) * 5, rotation: Math.sin(t * 1.1 + .4) * 3.5, y: Math.sin(t * 1.6) * 10, x: Math.cos(t * .9) * 8 });
  });
  gsap.to('.skyline--c', { y: -60, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true } });

  // ---------- pie ----------
  gsap.from('.ftr__word', { yPercent: 45, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.ftr', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // ---------- palabra del pie: ocupa el ancho exacto ----------
  const fit = () => {
    $$('.ftr__word').forEach(el => { el.style.fontSize = ''; const w = el.clientWidth, sw = el.scrollWidth; if (sw > w) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * w / sw * .98) + 'px'; });
    // las dos palabras del hero comparten tamaño: el de la más ancha cabe en el 94% del ancho
    const g = $$('.giant'); g.forEach(p => p.style.fontSize = '');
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
