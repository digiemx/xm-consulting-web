const fs = require('fs'), A = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/assets/';
let s = fs.readFileSync(A + 'js/main.js', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('no ' + a); s = s.replace(a, b); };
rep("scrollTrigger: { trigger: '.contact', start: 'top 85%', end: 'bottom 40%', scrub: .9, invalidateOnRefresh: true }",
    "scrollTrigger: { trigger: '.contact', start: 'top 95%', end: () => isMobile() ? 'top -10%' : 'top -20%', scrub: .9, invalidateOnRefresh: true }");
rep("p > (visor ? .08 + i * .12 : .12 + i * .25)", "p > (visor ? .1 + i * .13 : .12 + i * .25)");
rep("  // ---------- recalcular al cambiar el tamaño ----------",
`  // ---------- palabra del pie: ocupa el ancho exacto ----------
  const fit = () => $$('.ftr__word').forEach(el => { el.style.fontSize = ''; const w = el.clientWidth, sw = el.scrollWidth; if (sw > w) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * w / sw * .98) + 'px'; });
  fit(); if (d.fonts) d.fonts.ready.then(() => { fit(); ScrollTrigger.refresh(); });

  // ---------- recalcular al cambiar el tamaño ----------`);
rep("else { buildJourney(); ScrollTrigger.refresh(); }", "else { fit(); buildJourney(); ScrollTrigger.refresh(); }");
fs.writeFileSync(A + 'js/main.js', s);
let c = fs.readFileSync(A + 'css/styles.css', 'utf8');
c = c.replace('.fly{position:absolute;left:0;top:7%;', '.fly{position:absolute;left:0;top:12%;');
c = c.replace('text-transform:uppercase;font-size:9.4vw;line-height:.85;', 'text-transform:uppercase;font-size:9.4vw;overflow:hidden;line-height:.85;');
fs.writeFileSync(A + 'css/styles.css', c);
console.log('ok');
