// main.js: cada módulo solo corre si su sección existe (sitio multipágina)
const fs = require('fs'), F = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/assets/js/main.js';
let s = fs.readFileSync(__dirname + '/main-onepage.js', 'utf8');
const R = (a, b) => { if (!s.includes(a)) throw new Error('falta: ' + a.slice(0, 70)); s = s.split(a).join(b); };
// formulario
R("  const form = $('.form');\n  form.addEventListener('submit', e => {", "  const form = $('.form');\n  const qs = new URLSearchParams(location.search).get('servicio');\n  if (form && qs && form.servicio) form.servicio.value = qs;\n  if (form) form.addEventListener('submit', e => {");
R("    const body = [...f.entries()]", "    const body = [...f.entries()].filter(([, v]) => v)");
// secuencias opcionales
R("  const cap = new Seq($('.cap'), 'capitan', 61);\n  cap.load();", "  const home = !!$('.journey');\n  const cap = home ? new Seq($('.cap'), 'capitan', 61) : null;\n  if (cap) cap.load();");
R("  const fly = new Seq($('.fly'), 'vuela', 41);\n  lazy($('.contact'), () => fly.load());", "  const fly = $('.fly') ? new Seq($('.fly'), 'vuela', 41) : null;\n  if (fly) lazy($('.contact'), () => fly.load());");
// filtros del blog e índice activo (no dependen de GSAP)
R("  // conteo con separador de miles", `  // ---------- blog: filtros por tema ----------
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

  // conteo con separador de miles`);
// statement
R("  const sh = $('.statement__h');\n  sh.innerHTML", "  const sh = $('.statement__h');\n  if (sh) sh.innerHTML");
// reveal de piezas nuevas
R("$$('.tag, .h2, .lead, .statement__p, .pts li, .card, .cdata, .form, .num, .gadget__n, .gadget__t, .gadget__d').forEach(el => {\n    if (!el.closest('.hero') && !el.closest('.gadget')) el.classList.add('reveal');",
  "$$('.tag, .h2, .lead, .statement__p, .pts li, .card, .cdata, .form, .num, .gadget__n, .gadget__t, .gadget__d, .post, .sv, .qa__i, .pill3__i, .why__i, .mem, .cbox, .ally__list li, .sine__steps li, .intro__t, .ctp__t, .about__more, .ph').forEach(el => {\n    if (!el.closest('.hero') && !el.closest('.gadget') && !el.closest('.pgh') && !el.closest('.arth')) el.classList.add('reveal');");
// reduced motion
R("    cap.set(60); gadgets", "    if (cap) cap.set(60); gadgets");
R("    fly.load().then(() => fly.set(0));\n    return;", "    if (fly) fly.load().then(() => fly.set(0));\n    return;");
// entrada: páginas interiores + inicio
R("  // ---------- entrada ----------\n  gsap.set('.stage__cap', { xPercent: -50 });\n  gsap.timeline(", `  // ---------- páginas interiores: entrada y parallax del Capitán ----------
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
  if (home) gsap.timeline(`);
// viaje del héroe
R("  const buildJourney = () => {\n    if (jt)", "  const buildJourney = () => {\n    if (!home) return;\n    if (jt)");
R("  // statement: las palabras se encienden con el scroll\n  gsap.to(", "  // statement: las palabras se encienden con el scroll\n  if (sh) gsap.to(");
// servicios horizontal
R("  mm.add('(min-width: 761px)', () => {\n    const track = $('.svc__track');", "  if ($('.svc__track')) mm.add('(min-width: 761px)', () => {\n    const track = $('.svc__track');");
// vuelo
R("  const flyEl = $('.fly'), flyWrap = $('.fly-wrap');\n  gsap.fromTo(flyWrap,", "  const flyEl = $('.fly'), flyWrap = $('.fly-wrap');\n  if (flyEl) gsap.fromTo(flyWrap,");
R("  ScrollTrigger.create({ trigger: '.contact', start: 'top bottom', end: 'bottom top', onToggle: st => { flyOn = st.isActive; } });\n  gsap.ticker.add((t) => {\n    if (!flyOn) return;",
  "  if (flyEl) ScrollTrigger.create({ trigger: '.contact', start: 'top bottom', end: 'bottom top', onToggle: st => { flyOn = st.isActive; } });\n  gsap.ticker.add((t) => {\n    if (!flyOn || !fly) return;");
R("  gsap.to('.skyline--c',", "  if ($('.skyline--c')) gsap.to('.skyline--c',");
// palabras gigantes solo existen en el inicio
R("    const g = $$('.giant'); g.forEach(p => p.style.fontSize = '');\n    const k", "    const g = $$('.giant'); g.forEach(p => p.style.fontSize = '');\n    if (!g.length) return;\n    const k");

// sin huérfanas (ver nowidow.js)
s += '\n' + fs.readFileSync(__dirname + '/nowidow.js', 'utf8');
fs.writeFileSync(F, s); console.log('ok');
