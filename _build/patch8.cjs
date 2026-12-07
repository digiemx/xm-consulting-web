// iconos glass + fotos CC0 en servicios, nosotros y contacto
const fs = require('fs'), F = __dirname + '/site.cjs';
let s = fs.readFileSync(F, 'utf8');
const R = (a, b) => { if (!s.includes(a)) throw new Error('falta: ' + a.slice(0, 80)); s = s.split(a).join(b); };
// qa: icono por pregunta
R("const qa = items => `<div class=\"qa\">${items.map(([q, a]) => `<div class=\"qa__i\"><h3>${q}</h3>",
  "const qa = items => `<div class=\"qa\">${items.map(([q, a, ic = 'pregunta']) => `<div class=\"qa__i\">${gi(ic, 'l s')}<h3>${q}</h3>");
// bloque de servicio: icono + foto opcional
R("const svBlock = (id, n, k, t, lead, inner) => `\n  <article class=\"sv\" id=\"${id}\">\n    <header class=\"sv__h\">\n",
  "const svBlock = (id, n, k, t, lead, inner, ph = '') => `\n  <article class=\"sv\" id=\"${id}\">\n    <header class=\"sv__h\">\n      ${gi(SVIC[id], 'l')}\n");
R("      ${lead ? `<p class=\"sv__lead\">${lead}</p>` : ''}\n    </header>\n    ${inner}",
  "      ${lead ? `<p class=\"sv__lead\">${lead}</p>` : ''}\n    </header>\n    ${ph}\n    ${inner}");
R("['¿Tienes un equipo encargado del cumplimiento?', 'Lo asesoramos para que domine cómo y cuándo presentar los reportes regulatorios, aplicando las mejores prácticas.']",
  "['¿Tienes un equipo encargado del cumplimiento?', 'Lo asesoramos para que domine cómo y cuándo presentar los reportes regulatorios, aplicando las mejores prácticas.', 'equipo']");
R("Deja todo en nuestras manos y olvídate del riesgo de ser sancionado.']", "Deja todo en nuestras manos y olvídate del riesgo de ser sancionado.', 'check']");
R("para la contratación y operación de tu producto o servicio financiero.']", "para la contratación y operación de tu producto o servicio financiero.', 'idea']");
R("de todos los documentos con los que contratas y operas.']", "de todos los documentos con los que contratas y operas.', 'lupa']");
R("y sean autorizados para iniciar operaciones.']\n  ]))}", "y sean autorizados para iniciar operaciones.', 'check']\n  ]), photo('manos-acuerdo', 'Firma de un acuerdo entre dos personas sobre una mesa', '', 'ph--sv'))}");
R("para atender cada etapa del procedimiento.']", "para atender cada etapa del procedimiento.', 'alerta']");
R("el medio de defensa más adecuado para anularla.']", "el medio de defensa más adecuado para anularla.', 'balanza']");
R("        </ol>\n      </div>\n    </div>`)}", "        </ol>\n      </div>\n    </div>`, photo('torres-vidrio', 'Torres corporativas de vidrio vistas desde abajo', '', 'ph--sv', 1600, 1200))}");
// evaluación: icono del visor
R('<p class="tag mono"><b>+</b> Evaluación express · Visor XM</p>', "${gi('visor')}\n    <p class=\"tag mono\"><b>+</b> Evaluación express · Visor XM</p>");
// nosotros: foto en el héroe en lugar de pose
R("pose: 'brazos', ghost: 'Nosotros', mod: 'pgh--about' })}", "ghost: 'Nosotros', mod: 'pgh--about pgh--photo', ph: ['equipo-analiza', 'Consultores analizando información en una laptop', `${gi('escudo', 's')}<span>Firma boutique<br><b>CONDUSEF · CNBV · Banxico</b></span>`] })}");
R(`<section class="intro" aria-label="Quiénes somos">
  <p class="tag mono">La firma</p>
  <p class="intro__t">Somos una firma boutique altamente especializada en asesorar a las Instituciones Financieras del Sistema Financiero Mexicano sujetas a la supervisión de <span class="t">CONDUSEF, CNBV y Banxico.</span></p>
</section>`, `<section class="intro intro--ph" aria-label="Quiénes somos">
  <div>
    <p class="tag mono">La firma</p>
    <p class="intro__t">Somos una firma boutique altamente especializada en asesorar a las Instituciones Financieras del Sistema Financiero Mexicano sujetas a la supervisión de <span class="t">CONDUSEF, CNBV y Banxico.</span></p>
  </div>
  \${photo('cdmx-bellas-artes', 'Palacio de Bellas Artes y edificios del centro de la Ciudad de México en un día soleado', \`\${gi('ubicacion', 's')}<span>Ciudad de México</span>\`, 'ph--intro', 1800, 1350)}
</section>`);
R('<div class="pill3__i"><p class="pill3__n mono">01</p>', '<div class="pill3__i"><p class="pill3__n mono">${gi(\'idea\')}01</p>');
R('<div class="pill3__i"><p class="pill3__n mono">02</p>', '<div class="pill3__i"><p class="pill3__n mono">${gi(\'equipo\')}02</p>');
R('<div class="pill3__i"><p class="pill3__n mono">03</p>', '<div class="pill3__i"><p class="pill3__n mono">${gi(\'trofeo\')}03</p>');
R('<article class="why__i"><h3>Defensa legal efectiva', '<article class="why__i">${gi(\'escudo\')}<h3>Defensa legal efectiva');
R('<article class="why__i"><h3>Asesoría integral', '<article class="why__i">${gi(\'capas\')}<h3>Asesoría integral');
R('<article class="why__i"><h3>Innovación en el cumplimiento', '<article class="why__i">${gi(\'grafica\')}<h3>Innovación en el cumplimiento');
// contacto: foto en el héroe + iconos
R("pose: 'saluda', ghost: 'Contacto', mod: 'pgh--ct' })}", "ghost: 'Contacto', mod: 'pgh--ct pgh--photo', ph: ['reunion-ventana', 'Reunión de trabajo junto a un ventanal', `${gi('chat', 's')}<span>Primera consulta<br><b>sin costo</b></span>`] })}");
R('<a class="cbox" href="tel:+525593465097"><span class="mono">', '<a class="cbox" href="tel:+525593465097">${gi(\'telefono\', \'l s\')}<span class="mono">');
R('<a class="cbox" href="https://wa.me/525612632088" ${ext}><span class="mono">', '<a class="cbox" href="https://wa.me/525612632088" ${ext}>${gi(\'chat\', \'l s\')}<span class="mono">');
R('<a class="cbox" href="mailto:contacto@xmc.mx"><span class="mono">', '<a class="cbox" href="mailto:contacto@xmc.mx">${gi(\'correo\', \'l s\')}<span class="mono">');
R('<div class="cbox"><span class="mono">Oficina', '<div class="cbox">${gi(\'ubicacion\', \'l s\')}<span class="mono">Oficina');
R('<div class="cbox cbox--soc"><span class="mono">', '<div class="cbox cbox--soc">${gi(\'red\', \'l s\')}<span class="mono">');
fs.writeFileSync(F, s); console.log('ok');
