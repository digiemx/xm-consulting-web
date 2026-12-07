// Recreación vectorial de los logos de CONDUSEF, CNBV y Banco de México (texto convertido a trazos)
const ot = require('opentype.js'), fs = require('fs'), sharp = require('sharp');
const F = __dirname + '/logos_ref/fonts/';
const OUT = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/assets/img/reguladores/';
fs.mkdirSync(OUT, { recursive: true });
const font = n => ot.loadSync(F + n);
const MONT = font('montserrat-latin-700-normal.woff'), MARC = font('marcellus-latin-400-normal.woff'), CINZ = font('cinzel-latin-500-normal.woff');

// texto con tracking → {d, w}
function txt(f, s, x, y, size, track = 0, sx = 1) {
  let cx = 0; const parts = [];
  const glyphs = f.stringToGlyphs(s);
  glyphs.forEach((g, i) => {
    const p = g.getPath(0, 0, size);
    p.commands.forEach(c => { ['x', 'x1', 'x2'].forEach(k => { if (k in c) c[k] = x + (c[k] + cx) * sx; }); ['y', 'y1', 'y2'].forEach(k => { if (k in c) c[k] = y + c[k]; }); });
    parts.push(p.toPathData(2));
    cx += g.advanceWidth * size / f.unitsPerEm + (i < glyphs.length - 1 ? track : 0);
  });
  return { d: parts.join(''), w: cx * sx };
}
const centered = (f, s, cxm, y, size, track = 0, sx = 1) => { const w = txt(f, s, 0, 0, size, track, sx).w; return txt(f, s, cxm - w / 2, y, size, track, sx); };

// relieve: brillo especular + canto (extrusión) + sombra suave; k = unidades por px
const bevel = (id, k) => `<filter id="${id}" x="-15%" y="-15%" width="130%" height="140%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceAlpha" stdDeviation="${2.2 * k}" result="b"/>
  <feSpecularLighting in="b" surfaceScale="${3 * k}" specularConstant=".75" specularExponent="22" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="42"/></feSpecularLighting>
  <feComposite in="s" in2="SourceAlpha" operator="in" result="sp"/>
  <feOffset in="SourceAlpha" dy="${2.4 * k}" result="o"/><feFlood flood-color="#03100F" flood-opacity=".45"/><feComposite in2="o" operator="in" result="ex"/>
  <feGaussianBlur in="SourceAlpha" stdDeviation="${7 * k}" result="sb"/><feOffset in="sb" dy="${9 * k}" result="so"/><feFlood flood-color="#03100F" flood-opacity=".28"/><feComposite in2="so" operator="in" result="sh"/>
  <feMerge><feMergeNode in="sh"/><feMergeNode in="ex"/><feMergeNode in="SourceGraphic"/><feMergeNode in="sp"/></feMerge>
</filter>`;

// ---------------- CONDUSEF ----------------
function condusef() {
  const W = 420, H = 240;
  const t = centered(MONT, 'CONDUSEF', 214, 128, 34, 2.2);
  const sph = (id, cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="50 4 324 236">
<defs>
  <radialGradient id="cg1" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#9BE09A"/><stop offset=".42" stop-color="#4DB453"/><stop offset="1" stop-color="#23873A"/></radialGradient>
  <radialGradient id="cg2" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#A9E6A7"/><stop offset=".45" stop-color="#56BC5B"/><stop offset="1" stop-color="#2A913F"/></radialGradient>
  ${bevel('c3', .9)}<filter id="cs" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0E4A1E" flood-opacity=".35"/></filter>
</defs>
<g filter="url(#c3)">${sph('cg1', 152, 112, 92)}${sph('cg1', 268, 104, 92)}
<g filter="url(#cs)">${sph('cg2', 212, 124, 70)}</g>
<path d="${t.d}" fill="#fff"/></g>
</svg>`;
  return svg;
}

// ---------------- CNBV ----------------
function cnbv() {
  const cx = 150, cy = 150, R = 140, T = 30, gap = 3.5;
  const pt = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const bars = [];
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI / 3 * i, a1 = Math.PI / 3 * (i + 1);
    const o0 = pt(R, a0), o1 = pt(R, a1), i0 = pt(R - T / Math.cos(Math.PI / 6), a0), i1 = pt(R - T / Math.cos(Math.PI / 6), a1);
    const sh = (p, q, d) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * d / L, p[1] + (q[1] - p[1]) * d / L]; };
    // corte diagonal: el extremo inicial va recortado por fuera, el final por dentro (look de "aspas")
    const A = sh(o0, o1, gap + T * .55), B = sh(o1, o0, gap), C = sh(i1, i0, gap + T * .55), D = sh(i0, i1, gap);
    bars.push(`<path d="M${A.map(n => n.toFixed(1))}L${B.map(n => n.toFixed(1))}L${C.map(n => n.toFixed(1))}L${D.map(n => n.toFixed(1))}Z" fill="url(#hb${i % 2})"/>`);
  }
  const g = centered(MARC, 'CNBV', cx, cy + 27, 78, -1, .86);
  const lines = ['COMISIÓN', 'NACIONAL', 'BANCARIA Y', 'DE VALORES'].map((s, i) => txt(MARC, s, 320, 78 + i * 62, 60, 1.5, .92).d).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 740 330">
<defs>
  ${bevel('n3', 1.1)}<linearGradient id="hb0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8CC3CC"/><stop offset=".55" stop-color="#3E9EA6"/><stop offset="1" stop-color="#1F7E88"/></linearGradient>
  <linearGradient id="hb1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A8A93"/><stop offset=".5" stop-color="#5AAFB8"/><stop offset="1" stop-color="#9ACCD3"/></linearGradient>
</defs>
<g filter="url(#n3)">${bars.join('\n')}
<path d="${g.d}" fill="#7B8990" stroke="#7B8990" stroke-width="4" stroke-linejoin="round"/>
<path d="${lines}" fill="#7B8990"/></g>
</svg>`;
}

// ---------------- BANCO DE MÉXICO ----------------
function banxico() {
  const ink = 'url(#bxg)';
  // M (atrás): piernas gruesas con remates, V central (brazo fino izq., grueso der.)
  const M = [
    'M156 58 H192 L132 500 H94 Z', 'M136 48 H196 V72 H136 Z', 'M62 492 H150 V516 H62 Z',
    'M458 58 H494 L562 500 H522 Z', 'M432 48 H512 V72 H432 Z', 'M498 492 H588 V516 H498 Z',
    'M440 58 H486 L334 302 H306 Z', 'M252 126 H274 L330 286 L316 302 Z'
  ];
  // B (delante)
  const B = [
    'M178 0 H350 C402 0 444 20 462 54 L430 62 C416 38 390 26 350 26 H250 V424 H372 C448 424 500 386 500 314 C500 246 452 206 352 204 L334 172 C474 168 546 228 546 314 C546 404 478 452 372 452 H178 V424 H206 V26 H178 Z'
  ];
  const mask = `<mask id="bxm" maskUnits="userSpaceOnUse" x="0" y="-20" width="700" height="560"><rect x="0" y="-20" width="700" height="560" fill="#fff"/>${B.map(d => `<path d="${d}" fill="#000" stroke="#000" stroke-width="22" stroke-linejoin="round"/>`).join('')}</mask>`;
  const sz = 80, szs = 44, tr = 6;
  const w1 = txt(CINZ, 'BANCO', 0, 0, sz, tr).w, w2 = txt(CINZ, 'DE', 0, 0, szs, 3).w, w3 = txt(CINZ, 'MÉXICO', 0, 0, sz, tr).w;
  const gapw = 16, total = w1 + w2 + w3 + gapw * 2, VW = Math.max(700, total + 40), x0 = VW / 2 - total / 2;
  const word = txt(CINZ, 'BANCO', x0, 650, sz, tr).d + txt(CINZ, 'DE', x0 + w1 + gapw, 622, szs, 3).d + txt(CINZ, 'MÉXICO', x0 + w1 + w2 + gapw * 2, 650, sz, tr).d;
  const dx = (VW - 650) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -30 ${VW + 40} 710">
<defs>${mask}<linearGradient id="bxg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3A3E"/><stop offset=".5" stop-color="#0B1416"/><stop offset="1" stop-color="#1C2B2F"/></linearGradient>${bevel('bx', 1.6)}</defs>
<g filter="url(#bx)"><g transform="translate(${dx} 0)" fill="${ink}"><g mask="url(#bxm)">${M.map(d => `<path d="${d}"/>`).join('')}</g>${B.map(d => `<path d="${d}"/>`).join('')}</g>
<path d="${word}" fill="${ink}"/></g>
</svg>`;
}

const all = { condusef: condusef(), cnbv: cnbv(), banxico: banxico() };
(async () => {
  for (const [k, s] of Object.entries(all)) {
    fs.writeFileSync(OUT + k + '.svg', s);
    await sharp(Buffer.from(s), { density: 144 }).flatten({ background: '#fff' }).resize({ height: 280 }).png().toFile(__dirname + '/logos_ref/out-' + k + '.png');
  }
  console.log('ok');
})();
// variante compacta de CNBV (solo hexágono + siglas) para espacios chicos
setTimeout(() => {
  const s = fs.readFileSync(OUT + 'cnbv.svg', 'utf8').replace('viewBox="-10 -10 740 330"', 'viewBox="-6 -6 312 322"').replace(/<path d="[^"]+" fill="#7B8990"\/><\/g>/, '</g>');
  fs.writeFileSync(OUT + 'cnbv-sigla.svg', s);
}, 500);
