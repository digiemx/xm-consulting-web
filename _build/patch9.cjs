const fs = require('fs'), F = __dirname + '/site.cjs';
let s = fs.readFileSync(F, 'utf8');
const R = (a, b) => { if (!s.includes(a)) throw new Error('falta: ' + a.slice(0, 80)); s = s.split(a).join(b); };
// componente de reguladores
R("// encabezado de página interior", `// logos de las autoridades (recreados en SVG con relieve)
const REG = [['condusef', 'CONDUSEF, Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros'], ['cnbv', 'CNBV, Comisión Nacional Bancaria y de Valores'], ['banxico', 'Banco de México']];
const regs = (v = '', sigla = false) => \`<ul class="regs\${v ? ' regs--' + v : ''}" aria-label="Autoridades: CONDUSEF, CNBV y Banco de México">\${REG.map(([k, a]) => \`<li class="reg reg--\${k}"><img src="assets/img/reguladores/\${k === 'cnbv' && sigla ? 'cnbv-sigla' : k}.svg" alt="\${a}" loading="lazy"></li>\`).join('')}</ul>\`;

// encabezado de página interior`);
// inicio: héroe
R("rep('<b>04</b> Nosotros', '<b>05</b> Nosotros');", "rep('<b>04</b> Nosotros', '<b>05</b> Nosotros');\nrep('<ul class=\"auth\"><li>CONDUSEF</li><li>CNBV</li><li>Banxico</li></ul>', regs('hero', true));");
// nosotros: bajo el texto de la firma
R(`<span class="t">CONDUSEF, CNBV y Banxico.</span></p>
  </div>`, `<span class="t">CONDUSEF, CNBV y Banxico.</span></p>
    \${regs('intro')}
  </div>`);
// servicios: procedimientos
R("svBlock('procedimientos', '03', 'CONDUSEF · CNBV · Banxico', 'Procedimientos iniciados por la autoridad', 'Contestamos requerimientos y atendemos procedimientos para evitar incumplimientos y minimizar el riesgo de sanción.', `",
  "svBlock('procedimientos', '03', 'Requerimientos y visitas', 'Procedimientos iniciados por la autoridad', 'Contestamos requerimientos y atendemos procedimientos para evitar incumplimientos y minimizar el riesgo de sanción.', `\n    ${regs('sv')}");
fs.writeFileSync(F, s); console.log('ok');
