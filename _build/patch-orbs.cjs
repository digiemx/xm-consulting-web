// v11: orbes flotantes con iconos + tarjeta XM sola (correr una vez)
const fs = require('fs');
const F = __dirname + '/site.cjs';
let s = fs.readFileSync(F, 'utf8');
const R = (a, b) => { if (!s.includes(a)) throw new Error('falta: ' + a.slice(0, 80)); s = s.split(a).join(b); };

// helper
R("// encabezado de página interior: título, ruta y una pose del Capitán",
`// orbes de vidrio con iconos que flotan alrededor del Capitán: [icono, x%, y%, tamaño px, retraso s]
const orbs = (cls, list) => \`<div class="orbs orbs--\${cls}" aria-hidden="true">\${list.map(([ic, x, y, z, d]) => \`<span class="orb" style="--x:\${x}%;--y:\${y}%;--z:\${z}px;--d:-\${d}s">\${gi(ic)}</span>\`).join('')}</div>\`;
const ORB = {
  svc: [['documento', 6, 30, 78, 0], ['balanza', 14, 74, 66, 1.4], ['escudo', 88, 22, 60, .7], ['autoridad', 95, 62, 74, 2.1], ['grafica', 34, 14, 50, 2.8]],
  card: [['equipo', 10, 22, 70, .3], ['chat', 88, 16, 58, 1.6], ['check', 92, 78, 64, 2.4], ['escudo', 14, 82, 52, 1]],
  sine: [['campana', 12, 34, 70, .5], ['alerta', 88, 22, 60, 1.7], ['documento', 90, 64, 66, 2.6], ['reloj', 10, 76, 54, 1.2]],
  side: [['pregunta', 22, 30, 50, .4], ['idea', 30, 74, 42, 1.8]]
};

// encabezado de página interior: título, ruta y una pose del Capitán`);

// pgh: parámetro orb
R("const pgh = ({ crumbs, t1, t2, lead, pose, obj, ghost, extra = '', mod = '', ph = null }) =>",
  "const pgh = ({ crumbs, t1, t2, lead, pose, obj, ghost, extra = '', mod = '', ph = null, orb = '' }) =>");
R("  ${pose ? `<img class=\"pgh__pose\"", "  ${orb ? orbs(orb, ORB[orb]) : ''}\n  ${pose ? `<img class=\"pgh__pose\"");
R("pose: 'aterriza'", "pose: 'aterriza', orb: 'svc'");

// banda de consulta: tarjeta sola + orbes
R("${pose === 'mano-tarjeta' ? `<img class=\"ctab__pose ctab__pose--hand\" src=\"assets/img/obj/mano-tarjeta.webp\" alt=\"\" width=\"849\" height=\"1100\" loading=\"lazy\">`",
  "${pose === 'tarjeta' ? `${orbs('card', ORB.card)}<img class=\"ctab__pose ctab__pose--obj ctab__pose--card\" src=\"assets/img/obj/tarjeta.webp\" alt=\"\" width=\"1400\" height=\"1050\" loading=\"lazy\">`");
R("${ctaBand('mano-tarjeta')}", "${ctaBand('tarjeta')}");

// SINE
R('      <div class="sine__ping"><i></i><i></i><i></i></div>', '      <div class="sine__ping"><i></i><i></i><i></i></div>\n      ${orbs(\'sine\', ORB.sine)}');

// lateral de artículos
R('      <img src="assets/img/poses/piensa.webp" alt="" width="339" height="734" loading="lazy">', '      ${orbs(\'side\', ORB.side)}<img src="assets/img/poses/piensa.webp" alt="" width="339" height="734" loading="lazy">');

fs.writeFileSync(F, s);
console.log('ok');
