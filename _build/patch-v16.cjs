// v16: menos "microdiseño": sin numeritos, menú corto, CTA WhatsApp, sin cifras en home, poses sin repetir
const fs = require('fs');
const F = __dirname + '/site.cjs';
let s = fs.readFileSync(F, 'utf8');
const R = (a, b) => { if (!s.includes(a)) throw new Error('falta: ' + a.slice(0, 80)); s = s.split(a).join(b); };

// menú: sin Blog ni XM Capacita (se quedan en la home y el pie)
R("    ${NAV.map(([h, t]) =>", "    ${NAV.filter(([h]) => h !== 'blog.html').map(([h, t]) =>");
R("    <a href=\"${CAPACITA}\" ${ext}>XM Capacita<span class=\"ext\" aria-hidden=\"true\">↗</span></a>\n", "");
R("  <a class=\"btn btn--sm hdr__cta\" href=\"contacto.html\">Consulta gratuita</a>",
  "  <a class=\"btn btn--sm hdr__cta hdr__wa\" href=\"https://wa.me/525612632088\" ${ext} aria-label=\"Escríbenos por WhatsApp al 56 1263 2088\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z\"/></svg>WhatsApp</a>");
R("  ${[...NAV, ['contacto.html', 'Contacto']].map(", "  ${[...NAV.filter(([h]) => h !== 'blog.html'), ['contacto.html', 'Contacto']].map(");
R("  <a href=\"${CAPACITA}\" ${ext}>XM Capacita <span class=\"ext\" aria-hidden=\"true\">↗</span></a>\n  <p class=\"mnav__tel\">", "  <p class=\"mnav__tel\">");

// limpieza final de cada página
R("for (const p of pages) fs.writeFileSync(S + p.file, page(p));",
`const POSE_SINE = { 'servicios.html': ['alerta', 570, 900], 'contacto.html': ['lupa', 609, 900] };
const clean = (p, h) => {
  h = h.replace(/<b>(?:0\d|\+)<\/b>\s?/g, '')
    .replace(/(<p class="(?:card__n|pill3__n) mono">(?:(?!<\/p>)[\s\S])*?)(?:0\d|\+)<\/p>/g, '$1</p>')
    .replace(/Gadget 0\d · /g, '')
    .replace('family=Geist+Mono', 'family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&family=Geist+Mono');
  if (p.file === 'index.html') h = h.replace(/<!-- =+ CIFRAS =+ -->\s*<section class="nums"[\s\S]*?<\/section>\s*/, '');
  const ps = POSE_SINE[p.file];
  if (ps) h = h.replace('<img src="assets/img/poses/celular.webp" alt="" width="599" height="1000"', \`<img class="sine__pose--\${ps[0]}" src="assets/img/poses/\${ps[0]}.webp" alt="" width="\${ps[1]}" height="\${ps[2]}"\`);
  return h;
};
for (const p of pages) fs.writeFileSync(S + p.file, clean(p, page(p)));`);

fs.writeFileSync(F, s);
console.log('ok');
