// reemplaza la cuadrícula del equipo por un organigrama por niveles (correr una vez)
const fs = require('fs');
const F = __dirname + '/site.cjs';
let s = fs.readFileSync(F, 'utf8');

const a = s.indexOf('const TEAM = [');
const b = s.indexOf('];', a) + 2;
const newTeam = `// organigrama por niveles (según cargo). g: h/m = avatar provisional hasta tener fotos
const ORG = [
  ['Dirección', [['Jonathan', 'Director General (CEO)', 'h'], ['Edgar', 'Socio Administrador', 'h']]],
  ['Direcciones de área', [['Roberto', 'Director Jurídico “B”', 'h'], ['Lander', 'Director de Cumplimiento Normativo', 'h']]],
  ['Gerencias', [['Juan', 'Gerente Jurídico “B”', 'h'], ['Karla', 'Gerente de Compliance', 'm'], ['Lesli', 'Gerente de Innovación Tecnológica', 'm'], ['Karla A.', 'Gerente de Relaciones Corporativas', 'm']]],
  ['Coordinación y equipo', [['Luis Iván', 'Coordinador de Soluciones Tecnológicas', 'h'], ['Sergio', 'Enlace de Dirección General', 'h'], ['Estefani Daniela', 'Abogada Junior “A”', 'm'], ['Dilan', 'Abogado Junior “B”', 'h'], ['Jessica', 'Recepción', 'm']]]
];
const AV = {
  h: '<svg viewBox="0 0 64 64"><circle cx="32" cy="24" r="11"/><path d="M10 64c1.5-14 10.5-21 22-21s20.5 7 22 21z"/></svg>',
  m: '<svg viewBox="0 0 64 64"><path d="M32 10c-9 0-14.5 6.5-14.5 15 0 6.5 1 12-3.5 16.5 5 1.8 10.3 1 14-.9A11 11 0 0 0 32 41.5c1.4 0 2.8-.3 4-.9 3.7 1.9 9 2.7 14 .9-4.5-4.5-3.5-10-3.5-16.5C46.5 16.5 41 10 32 10z"/><path d="M10 64c1.5-13 10-19.5 22-19.5S52.5 51 54 64z"/></svg>'
};
// para poner la foto real: cambiar el <span class="mem__av …"> por <img class="mem__av" src="assets/img/equipo/nombre.webp" alt="Nombre">
const memCard = ([n, r, g]) => \`<li class="mem"><span class="mem__av mem__av--\${g}" aria-hidden="true">\${AV[g]}</span><div class="mem__t"><b>\${n}</b><span class="mem__r">\${r}</span></div></li>\`;`;
s = s.slice(0, a) + newTeam + s.slice(b);

const c = s.indexOf('  <ul class="team__grid">');
const d = s.indexOf('</ul>', c) + 5;
const newUl = `  <div class="org">
    \${ORG.map(([lvl, ps], i) => \`<div class="org__lvl org__lvl--\${i + 1}">
      <p class="org__k mono">\${lvl}</p>
      <ul class="org__row" style="--n:\${ps.length}">\${ps.map(memCard).join('')}</ul>
    </div>\`).join('\\n    ')}
  </div>`;
s = s.slice(0, c) + newUl + s.slice(d);
fs.writeFileSync(F, s);
console.log('ok');
