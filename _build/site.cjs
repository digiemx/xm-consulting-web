// Genera el sitio completo (multipágina) con encabezado y pie compartidos.
// node site.cjs  ->  escribe los .html en ../sitio
const fs = require('fs');
const B = __dirname + '/', S = B + '../sitio/';
const arts = require('./articles.cjs');
const { gi } = require('./icons.cjs');
// foto enmarcada con ficha de vidrio
const photo = (src, alt, chip = '', cls = '', w = 960, h = 640) => `<figure class="ph ${cls}"><img src="assets/img/fotos/${src}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy">${chip ? `<figcaption class="gchip">${chip}</figcaption>` : ''}</figure>`;
const SP = 'C:/Users/gabox/AppData/Local/Temp/claude/d9ec3481ae131c83/a8e87839-736c-4895-bad4-a18db31baa96/scratchpad/xmweb_src/';

// ---------- datos compartidos ----------
const SVCS = [
  ['obligaciones', 'Obligaciones periódicas'],
  ['productos', 'Productos financieros'],
  ['procedimientos', 'Procedimientos de autoridad'],
  ['incubacion', 'Incubación de instituciones'],
  ['impugnacion', 'Impugnación de sanciones']
];
const CAPACITA = 'https://xmconsulting.com.mx/';
const ext = 'target="_blank" rel="noopener"';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const minutes = a => Math.max(2, Math.round(JSON.stringify(a.body).split(/\s+/).length / 190));

// ---------- textos legales (de xmc.mx, sin cambios salvo el correo roto) ----------
const LEGAL = B + 'legal.json';
if (!fs.existsSync(LEGAL)) {
  const grab = (f, start, stop) => {
    let s = fs.readFileSync(SP + f, 'utf8');
    s = s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
      .replace(/<(h[1-6]|p|li|br|div|section)[^>]*>/g, '\n').replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&#8220;|&#8221;/g, '"').replace(/&#8211;/g, '–').replace(/&#171;/g, '«').replace(/&#187;/g, '»').replace(/&amp;/g, '&')
      .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n');
    const a = s.indexOf(start), b = s.indexOf(stop, a);
    return s.slice(a, b).split('\n').map(x => x.trim()).filter(Boolean).slice(1)
      .map(x => x.replace(/contacto@ (xmc\.)?mx/g, 'contacto@xmc.mx').replace(/ +([,;.])/g, '$1'));
  };
  fs.writeFileSync(LEGAL, JSON.stringify({
    aviso: grab('p_aviso-de-privacidad.html', '\nAviso de privacidad', 'Solicita una consulta gratuita'),
    terminos: grab('p_terminos-y-condiciones.html', '\nTerminos y condiciones', 'Solicita una consulta gratuita')
  }, null, 1));
}
const legal = JSON.parse(fs.readFileSync(LEGAL, 'utf8'));

// ---------- piezas compartidas ----------
const NAV = [['index.html', 'Inicio'], ['servicios.html', 'Servicios'], ['nosotros.html', 'Nosotros'], ['blog.html', 'Blog']];
const header = active => `
<a class="skip" href="#contenido">Ir al contenido</a>
<header class="hdr">
  <a class="brand" href="index.html" aria-label="XM Consulting, inicio"><img src="assets/img/logo-xm-blanco.png" alt="XM Consulting" width="935" height="127"></a>
  <nav class="nav" aria-label="Principal">
    ${NAV.filter(([h]) => h !== 'blog.html').map(([h, t]) => `<a href="${h}"${active === h ? ' aria-current="page"' : ''}>${t}</a>`).join('\n    ')}
    <a href="contacto.html"${active === 'contacto.html' ? ' aria-current="page"' : ''}>Contacto</a>
  </nav>
  <a class="btn btn--sm hdr__cta hdr__wa" href="https://wa.me/525612632088" ${ext} aria-label="Escríbenos por WhatsApp al 56 1263 2088"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>WhatsApp</a>
  <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><i></i><i></i></button>
</header>

<div class="mnav" id="menu" hidden>
  ${[...NAV.filter(([h]) => h !== 'blog.html'), ['contacto.html', 'Contacto']].map(([h, t]) => `<a href="${h}"${active === h ? ' aria-current="page"' : ''}>${t}</a>`).join('\n  ')}
  <p class="mnav__tel"><a href="tel:+525593465097">55 9346 5097</a><a href="https://wa.me/525612632088" ${ext}>WhatsApp 56 1263 2088</a></p>
</div>
`;

const footer = () => `
<footer class="ftr">
  <div class="ftr__top">
    <div class="ftr__brand">
      <img src="assets/img/logo-xm-blanco.png" alt="XM Consulting" width="935" height="127" loading="lazy">
      <p>Firma boutique de asesoría legal y regulatoria para Instituciones Financieras supervisadas por CONDUSEF, CNBV y Banxico.</p>
      <a class="btn" href="contacto.html">Solicita una consulta gratuita</a>
    </div>
    <nav class="ftr__col" aria-label="Sitio">
      <p class="mono">Sitio</p>
      ${NAV.filter(([h]) => h !== 'blog.html').map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="${CAPACITA}" ${ext}>XM Capacita ↗</a><a href="contacto.html">Contacto</a>
    </nav>
    <nav class="ftr__col" aria-label="Servicios">
      <p class="mono">Servicios</p>
      ${SVCS.map(([id, t]) => `<a href="servicios.html#${id}">${t}</a>`).join('')}<a href="servicios.html#evaluacion">Evaluación express</a>
    </nav>
    <div class="ftr__col">
      <p class="mono">Contacto</p>
      <a href="tel:+525593465097">55 9346 5097</a><a href="https://wa.me/525612632088" ${ext}>WhatsApp 56 1263 2088</a><a href="mailto:contacto@xmc.mx">contacto@xmc.mx</a><span>Del Valle, CDMX</span>
    </div>
  </div>
  <p class="ftr__word" aria-hidden="true">Cumple con XM</p>
  <div class="ftr__row">
    <p>© <span id="y">2026</span> XM Consulting. Todos los derechos reservados.</p>
    <nav class="ftr__legal" aria-label="Legal"><a href="aviso-de-privacidad.html">Aviso de privacidad</a><a href="terminos-y-condiciones.html">Términos y condiciones</a></nav>
    <nav class="ftr__social" aria-label="Redes sociales">
      <a href="https://www.instagram.com/xm_consulting/" ${ext}>Instagram</a>
      <a href="https://www.linkedin.com/company/xmconsulting/" ${ext}>LinkedIn</a>
      <a href="https://www.facebook.com/profile.php?id=100064166521493" ${ext}>Facebook</a>
    </nav>
  </div>
</footer>
`;

const page = ({ file, title, desc, active, body, cls = '' }) => `<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#06171B">
<link rel="icon" href="assets/img/fav/fav-32x32.png" sizes="32x32">
<link rel="icon" href="assets/img/fav/fav-192x192.png" sizes="192x192">
<link rel="apple-touch-icon" href="assets/img/fav/fav-180x180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,300..900&family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/styles.css">
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body class="${cls}">
${header(active)}
<main id="contenido">
${body}
</main>
${footer()}
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
`;

// logos de las autoridades (recreados en SVG con relieve)
const REG = [['condusef', 'CONDUSEF, Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros'], ['cnbv', 'CNBV, Comisión Nacional Bancaria y de Valores'], ['banxico', 'Banco de México']];
const regs = (v = '', sigla = false) => `<ul class="regs${v ? ' regs--' + v : ''}" aria-label="Autoridades: CONDUSEF, CNBV y Banco de México">${REG.map(([k, a]) => `<li class="reg reg--${k}">${k === 'cnbv' && !sigla ? '<picture><source media="(max-width:760px)" srcset="assets/img/reguladores/cnbv-sigla.svg">' : ''}<img src="assets/img/reguladores/${k === 'cnbv' && sigla ? 'cnbv-sigla' : k}.svg" alt="${a}" loading="lazy">${k === 'cnbv' && !sigla ? '</picture>' : ''}</li>`).join('')}</ul>`;

// orbes de vidrio con iconos que flotan alrededor del Capitán: [icono, x%, y%, tamaño px, retraso s]
const orbs = (cls, list) => `<div class="orbs orbs--${cls}" aria-hidden="true">${list.map(([ic, x, y, z, d]) => `<span class="orb" style="--x:${x}%;--y:${y}%;--z:${z}px;--d:-${d}s">${gi(ic)}</span>`).join('')}</div>`;
const ORB = {
  svc: [['documento', 6, 30, 78, 0], ['balanza', 14, 74, 66, 1.4], ['escudo', 88, 22, 60, .7], ['autoridad', 95, 62, 74, 2.1], ['grafica', 34, 14, 50, 2.8]],
  card: [['equipo', 10, 22, 70, .3], ['chat', 88, 16, 58, 1.6], ['check', 92, 78, 64, 2.4], ['escudo', 14, 82, 52, 1]],
  sine: [['campana', 12, 34, 70, .5], ['alerta', 88, 22, 60, 1.7], ['documento', 90, 64, 66, 2.6], ['reloj', 10, 76, 54, 1.2]],
  side: [['pregunta', 22, 30, 50, .4], ['idea', 30, 74, 42, 1.8]]
};

// encabezado de página interior: título, ruta y una pose del Capitán
const pgh = ({ crumbs, t1, t2, lead, pose, obj, ghost, extra = '', mod = '', ph = null, orb = '' }) => `
<section class="pgh ${mod}">
  <div class="pgh__bg" aria-hidden="true"><div class="glow"></div><div class="dots"></div></div>
  ${ghost ? `<p class="pgh__ghost" aria-hidden="true">${ghost}</p>` : ''}
  <div class="pgh__in">
    <nav class="crumbs mono" aria-label="Ruta"><a href="index.html">Inicio</a>${crumbs.map((c, i) => i === crumbs.length - 1 ? `<span aria-current="page">${c[1]}</span>` : `<a href="${c[0]}">${c[1]}</a>`).join('')}</nav>
    <h1 class="pgh__t"><span>${t1}</span>${t2 ? ` <span class="t">${t2}</span>` : ''}</h1>
    ${lead ? `<p class="lead pgh__lead">${lead}</p>` : ''}
    ${extra}
  </div>
  ${orb ? orbs(orb, ORB[orb]) : ''}
  ${pose ? `<img class="pgh__pose" src="assets/img/poses/${pose}.webp" alt="" width="600" height="900" fetchpriority="high">` : ''}
  ${obj ? `<img class="pgh__pose pgh__obj" src="assets/img/obj/${obj}.webp" alt="" width="939" height="1100" fetchpriority="high">` : ''}
  ${ph ? `<figure class="ph pgh__ph"><img src="assets/img/fotos/${ph[0]}.webp" alt="${ph[1]}" width="1400" height="933" fetchpriority="high">${ph[2] ? `<figcaption class="gchip">${ph[2]}</figcaption>` : ''}</figure>` : ''}
</section>`;

const ctaBand = (pose = 'pulgar') => `
<section class="ctab" aria-labelledby="ctab-t">
  <div class="ctab__in">
    <div>
      <p class="mono ctab__k">Consulta gratuita</p>
      <h2 id="ctab-t" class="h2">¿Necesitas asesoría? <span class="t">Toma el control.</span></h2>
    </div>
    <div class="ctab__act">
      <a class="btn btn--ink" href="contacto.html">Solicita tu consulta</a>
      <a class="btn btn--line" href="https://wa.me/525612632088" ${ext}>Escríbenos por WhatsApp</a>
    </div>
  </div>
  ${pose === 'tarjeta' ? `${orbs('card', ORB.card)}<img class="ctab__pose ctab__pose--obj ctab__pose--card" src="assets/img/obj/tarjeta.webp" alt="" width="1400" height="1050" loading="lazy">` : pose === 'agenda' ? '<img class="ctab__pose ctab__pose--obj" src="assets/img/obj/agenda.webp" alt="" width="1400" height="937" loading="lazy">' : pose === 'consulta-tel' ? `<img class="ctab__pose ctab__pose--tel" src="assets/img/poses/consulta-tel.webp" alt="" width="660" height="1000" loading="lazy">` : `<img class="ctab__pose" src="assets/img/poses/${pose}.webp" alt="" width="355" height="738" loading="lazy">`}
</section>`;

const sineBand = (n = '') => `
<section class="sine" id="sine" aria-labelledby="sine-t">
  <div class="sine__in">
    <div class="sine__txt">
      <p class="tag mono">${n ? `<b>${n}</b> ` : ''}Monitoreo diario</p>
      <h2 id="sine-t" class="h2">Revisamos el SINE por ti, <span class="t">todos los días.</span></h2>
      <p class="lead">Te avisamos de inmediato cuando llega una notificación y te decimos qué hacer para atenderla. Ningún procedimiento se queda sin respuesta.</p>
      <ul class="sine__steps">
        <li>${gi('lupa', 's')}<b>Revisamos</b><span>Cada día hábil, sin excepción.</span></li>
        <li>${gi('campana', 's')}<b>Te avisamos</b><span>En cuanto aparece una notificación.</span></li>
        <li>${gi('documento', 's')}<b>Respondemos</b><span>Preparamos la contestación a la autoridad.</span></li>
      </ul>
    </div>
    <div class="sine__media" aria-hidden="true">
      <div class="sine__ping"><i></i><i></i><i></i></div>
      ${orbs('sine', ORB.sine)}
      <img src="assets/img/poses/celular.webp" alt="" width="599" height="1000" loading="lazy">
      <p class="sine__toast"><span class="mono">SINE · Nueva notificación</span><b>Requerimiento de información</b></p>
    </div>
  </div>
</section>`;

const alianzas = (n = '') => `
<section class="ally" aria-labelledby="ally-t">
  <div class="ally__in">
    <p class="tag mono">${n ? `<b>${n}</b> ` : ''}Alianzas</p>
    <h2 id="ally-t" class="h2 h2--sm">Trabajamos junto a <span class="t">organizaciones del sector.</span></h2>
    <ul class="ally__list">
      <li><img src="assets/img/alianzas/anife.webp" alt="Anife, Asociación Nacional de Instituciones Financieras Especializadas" width="569" height="220" loading="lazy"></li>
      <li><img src="assets/img/alianzas/asonoc.webp" alt="ASONOC, Asociación Nacional de Oficiales y Encargados de Cumplimiento Certificados" width="330" height="220" loading="lazy"></li>
      <li><img src="assets/img/alianzas/gmc360.webp" alt="GMC 360, Grupo Mexicano en Consultoría" width="646" height="220" loading="lazy"></li>
    </ul>
  </div>
</section>`;

const formHTML = (light = false) => `
<form class="form${light ? ' form--light' : ''}" novalidate>
  <label><span>Nombre</span><input name="nombre" autocomplete="name" required></label>
  <label><span>Institución</span><input name="institucion" autocomplete="organization"></label>
  <label><span>Correo</span><input name="correo" type="email" autocomplete="email" required></label>
  <label><span>Teléfono</span><input name="telefono" type="tel" autocomplete="tel"></label>
  <label class="form__full"><span>Servicio</span>
    <select name="servicio">
      <option value="">Selecciona un servicio</option>
      ${SVCS.map(([id, t]) => `<option value="${id}">${t}</option>`).join('')}
      <option value="evaluacion">Evaluación express</option>
      <option value="sine">Monitoreo del SINE</option>
      <option value="otro">Otro</option>
    </select>
  </label>
  <label class="form__full"><span>¿En qué te ayudamos?</span><textarea name="mensaje" rows="3"></textarea></label>
  <button class="btn form__full" type="submit">Enviar solicitud</button>
  <p class="form__msg form__full" role="status"></p>
</form>`;

const cover = a => a.cover.img
  ? `<div class="cov cov--img" aria-hidden="true"><img src="assets/img/fotos/${a.cover.img}.webp" alt="" loading="lazy"></div>`
  : `<div class="cov cov--${a.cover.tone}" aria-hidden="true"><span class="cov__big">${a.cover.big}</span><span class="cov__cat mono">${a.cat}</span></div>`;
const artCard = (a, big = false) => `
<article class="post${big ? ' post--big' : ''}" data-cat="${a.cat}">
  <a href="blog-${a.slug}.html" class="post__a">
    ${cover(a)}
    <div class="post__b">
      <p class="post__m mono"><span>${a.cat}</span><span>${minutes(a)} min de lectura</span></p>
      <h3 class="post__t">${a.title}</h3>
      <p class="post__l">${a.lead}</p>
      <span class="post__more">Leer artículo</span>
    </div>
  </a>
</article>`;

// =====================================================================
//  INICIO
// =====================================================================
const src = fs.readFileSync(B + 'home-src.html', 'utf8');
let home = src.slice(src.indexOf('<!-- ============ VIAJE'), src.indexOf('</main>'));
const rep = (a, b) => { if (!home.includes(a)) throw new Error('inicio: falta ' + a.slice(0, 60)); home = home.split(a).join(b); };
// servicios: cada tarjeta lleva a su detalle + tarjeta final
const SVIC = { obligaciones: 'calendario', productos: 'documento', procedimientos: 'autoridad', incubacion: 'incubacion', impugnacion: 'escudo' };
SVCS.forEach(([id], i) => {
  const k = home.indexOf('<article class="card">');
  const e = home.indexOf('</article>', k);
  const inner = home.slice(k + 22, e).replace('<p class="card__n mono">', `<p class="card__n mono">${gi(SVIC[id], i === 2 ? '' : 'l')}`);
  home = home.slice(0, k) + `<a class="card" href="servicios.html#${id}">` + inner + '<span class="card__go" aria-hidden="true"></span></a>' + home.slice(e + 10);
});
// nosotros (inicio): foto del equipo bajo el título
rep(`    </div>
    <div class="about__r">`, `    </div>
    ${photo('equipo-mesa', 'Sala de juntas de una firma de consultoría', '', 'ph--about')}
    <div class="about__r">`);
rep(`        <p class="card__k mono">Defensa legal</p>
      <span class="card__go" aria-hidden="true"></span></a>`, `        <p class="card__k mono">Defensa legal</p>
      <span class="card__go" aria-hidden="true"></span></a>
      <a class="card card--all" href="servicios.html">
        <p class="card__n mono">+</p>
        <h3>Todos los servicios, a detalle.</h3>
        <p>Qué incluye cada uno, cómo trabajamos y la evaluación express de tus documentos.</p>
        <span class="card__go" aria-hidden="true"></span>
      </a>`);
// numeración de secciones
rep('<b>05</b> Nosotros', '<b>06</b> Nosotros');
rep('<ul class="auth"><li>CONDUSEF</li><li>CNBV</li><li>Banxico</li></ul>', regs('hero', true));
rep('<b>06</b> Contacto', '<b>09</b> Contacto');
// nosotros: enlace a la página completa
rep(`<li><b>XM Capacita.</b> Formamos a tu equipo de cumplimiento. <a href="https://xmconsulting.com.mx/" target="_blank" rel="noopener">Ver cursos</a></li>
      </ul>`, `<li><b>XM Capacita.</b> Formamos a tu equipo de cumplimiento. <a href="https://xmconsulting.com.mx/" target="_blank" rel="noopener">Ver cursos</a></li>
      </ul>
      <a class="btn btn--ghost about__more" href="nosotros.html">Conoce a la firma y al equipo</a>`);
// formulario compartido (con servicio)
home = home.replace(/<form class="form" novalidate>[\s\S]*?<\/form>/, () => formHTML());
// secciones nuevas: monitoreo, blog, alianzas
const blogPrev = `
<section class="bprev" aria-labelledby="bp-t">
  <div class="bprev__head">
    <div><p class="tag mono"><b>07</b> Blog</p>
    <h2 id="bp-t" class="h2">Regulación explicada <span class="t">sin rodeos.</span></h2></div>
    <a class="btn btn--dark" href="blog.html">Ver todos los artículos</a>
  </div>
  <div class="bprev__grid">${arts.slice(0, 3).map(a => artCard(a)).join('')}</div>
</section>`;
rep('<!-- ============ NOSOTROS ============ -->', sineBand('05') + '\n\n<!-- ============ NOSOTROS ============ -->');
rep('<!-- ============ CONTACTO ============ -->', blogPrev + '\n' + alianzas('08') + '\n\n<!-- ============ CONTACTO ============ -->');

const pages = [];
pages.push({ file: 'index.html', active: 'index.html', cls: 'is-home',
  title: 'XM Consulting · Asesoría legal y regulatoria para Instituciones Financieras',
  desc: 'Firma boutique especializada en capacitación, consultoría y defensa legal de instituciones financieras supervisadas por CONDUSEF, CNBV y Banxico.',
  body: home });

// =====================================================================
//  SERVICIOS
// =====================================================================
const qa = items => `<div class="qa">${items.map(([q, a, ic = 'pregunta']) => `<div class="qa__i">${gi(ic, 'l s')}<h3>${q}</h3><p>${a}</p></div>`).join('')}</div>`;
const svBlock = (id, n, k, t, lead, inner, ph = '') => `
  <article class="sv" id="${id}">
    <header class="sv__h">
      ${gi(SVIC[id], 'l')}
      <p class="sv__n mono"><b>${n}</b>${k}</p>
      <h2 class="sv__t">${t}</h2>
      ${lead ? `<p class="sv__lead">${lead}</p>` : ''}
    </header>
    ${ph}
    ${inner}
    <a class="sv__cta" href="contacto.html?servicio=${id}">Cotiza este servicio</a>
  </article>`;
const servicios = `
${pgh({ crumbs: [['', 'Servicios']], t1: 'Soluciones integrales', t2: 'para tu institución.', lead: 'Del primer trámite a la defensa ante la autoridad: elige el frente que necesitas cubrir, o déjanos todos.', pose: 'aterriza', orb: 'svc', ghost: 'Servicios', mod: 'pgh--svc',
  extra: `<ul class="pgh__chips">${SVCS.map(([id, t], i) => `<li><a href="#${id}"><b>0${i + 1}</b>${t}</a></li>`).join('')}</ul>` })}

<div class="svx">
  <aside class="svx__nav" aria-label="Índice de servicios">
    <p class="mono">En esta página</p>
    <ol>
      ${SVCS.map(([id, t], i) => `<li><a href="#${id}"><b>0${i + 1}</b>${t}</a></li>`).join('\n      ')}
      <li><a href="#evaluacion"><b>+</b>Evaluación express</a></li>
    </ol>
    <a class="btn btn--sm" href="contacto.html">Cotiza tu servicio</a>
  </aside>
  <div class="svx__main">
  ${svBlock('obligaciones', '01', 'Reportes mensuales', 'Cumplimiento de obligaciones periódicas', 'Cada reporte regulatorio a tiempo y en forma, con tu equipo o sin él.', qa([
    ['¿Tienes un equipo encargado del cumplimiento?', 'Lo asesoramos para que domine cómo y cuándo presentar los reportes regulatorios, aplicando las mejores prácticas.', 'equipo'],
    ['¿Quieres que lo hagamos por ti?', 'Nos encargamos de presentar todos los reportes. Deja todo en nuestras manos y olvídate del riesgo de ser sancionado.', 'check']
  ]))}
  ${svBlock('productos', '02', 'Diseño y certificación', 'Productos o servicios financieros', 'Los documentos con los que contratas y operas, en regla desde el primer borrador.', qa([
    ['¿Lo estás creando?', 'Elaboramos desde cero todos los documentos para la contratación y operación de tu producto o servicio financiero.', 'idea'],
    ['¿Sabes si cumple con la regulación?', 'Evaluamos, corregimos y certificamos el cumplimiento regulatorio de todos los documentos con los que contratas y operas.', 'lupa'],
    ['¿Requiere autorización?', 'Te acompañamos para que tus documentos cumplan con la normativa aplicable y sean autorizados para iniciar operaciones.', 'check']
  ]), photo('manos-acuerdo', 'Carpetas y expedientes organizados sobre un escritorio', '', 'ph--sv'))}
  ${svBlock('procedimientos', '03', 'Requerimientos y visitas', 'Procedimientos iniciados por la autoridad', 'Contestamos requerimientos y atendemos procedimientos para evitar incumplimientos y minimizar el riesgo de sanción.', `
    ${regs('sv')}
    <ol class="plist">
      <li>Requerimientos de información o documentación</li>
      <li>Visitas de verificación o inspección</li>
      <li>Procedimientos de supervisión de productos financieros</li>
      <li>Procedimientos de supervisión de cumplimiento PLD/FT</li>
      <li>Programas de cumplimiento forzoso</li>
      <li>Procedimiento de cancelación de registro</li>
      <li>Oficios de observaciones en materia de cumplimiento PLD/FT</li>
      <li>Procedimientos de imposición de sanciones</li>
    </ol>`)}
  ${svBlock('incubacion', '04', 'Incluye due diligence', 'Incubación de instituciones financieras', 'Constitución, autorización y puesta en operación, o la revisión completa antes de comprar una institución existente.', `
    <div class="cols2">
      <div class="col">
        <h3>¿Quieres crear una institución financiera?</h3>
        <ol class="steps">
          <li>Constitución de la sociedad: Sofom, Sofipo, Socap y otras figuras.</li>
          <li>Autorización de uso de palabras reservadas.</li>
          <li>Autorización para operar ante CONDUSEF o CNBV.</li>
          <li>Trámite y autorización del Dictamen Técnico.</li>
          <li>Registro de tu marca.</li>
          <li>Puesta en operación de tu nueva institución.</li>
        </ol>
      </div>
      <div class="col">
        <h3>¿Quieres ser socio o adquirir una?</h3>
        <ol class="steps">
          <li>Evaluamos su cumplimiento regulatorio histórico.</li>
          <li>Identificamos y cuantificamos riesgos de posibles sanciones.</li>
          <li>Dictaminamos la posibilidad de cancelación de registros.</li>
          <li>Documentamos la adquisición de acciones o la compraventa.</li>
        </ol>
      </div>
    </div>`, photo('torres-vidrio', 'Torres corporativas de vidrio vistas desde abajo', '', 'ph--sv', 1600, 1200))}
  ${svBlock('impugnacion', '05', 'Defensa legal', 'Impugnación de sanciones', '', qa([
    ['¿La autoridad te inició un procedimiento de sanción?', 'Cuantificamos la posible contingencia y diseñamos la mejor estrategia legal para atender cada etapa del procedimiento.', 'alerta'],
    ['¿Ya fuiste sancionado?', 'No pagues la multa sin revisarla. Elegimos e interponemos el medio de defensa más adecuado para anularla.', 'balanza']
  ]) + `
    <p class="alert"><span class="alert__pill mono">Aviso</span>Una multa no atendida se convierte en crédito fiscal.</p>`)}
  </div>
</div>

<section class="evx" id="evaluacion" aria-labelledby="evx-t">
  <div class="evx__media" aria-hidden="true">
    <div class="hud"><i class="hud__c"></i><i class="hud__c"></i><i class="hud__c"></i><i class="hud__c"></i><i class="hud__scan"></i></div>
    <img src="assets/seq/visor-d-0.webp" alt="" loading="lazy">
  </div>
  <div class="evx__txt">
    ${gi('visor')}
    <p class="tag mono"><b>+</b> Evaluación express · Visor XM</p>
    <h2 id="evx-t" class="h2">Son casi 350 <span class="t">obligaciones.</span></h2>
    <p class="lead">¿Sabes si las estás cumpliendo? Revisamos las principales en los seis documentos que la autoridad mira primero.</p>
    <ul class="scan scan--on">
      <li>Contrato</li><li>Carátula</li><li>Estado de cuenta</li>
      <li>Publicidad impresa</li><li>Página web</li><li>Comprobante de operación</li>
    </ul>
    <p class="gadget__note">Evita posibles multas por más de <b>$1.5 MDP</b>.</p>
    <a class="btn" href="contacto.html?servicio=evaluacion">Cotiza tu evaluación</a>
  </div>
</section>
${sineBand()}
${alianzas()}
${ctaBand('consulta-tel')}`;
pages.push({ file: 'servicios.html', active: 'servicios.html', cls: 'is-inner',
  title: 'Servicios · XM Consulting', desc: 'Obligaciones periódicas, productos financieros, procedimientos de CONDUSEF, CNBV y Banxico, incubación de instituciones e impugnación de sanciones.', body: servicios });

// =====================================================================
//  NOSOTROS
// =====================================================================
// organigrama por niveles (según cargo). g: h/m = avatar provisional hasta tener fotos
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
const memCard = ([n, r, g]) => `<li class="mem"><span class="mem__av mem__av--${g}" aria-hidden="true">${AV[g]}</span><div class="mem__t"><b>${n}</b><span class="mem__r">${r}</span></div></li>`;
const nosotros = `
${pgh({ crumbs: [['', 'Nosotros']], t1: 'Expertos en', t2: 'regulación financiera.', lead: 'Un equipo que conoce la supervisión por dentro, al servicio de tu institución.', ghost: 'Nosotros', mod: 'pgh--about pgh--photo', ph: ['equipo-trabajo', 'Mesa de trabajo con laptop en una oficina iluminada por el sol', `${gi('escudo', 's')}<span>Firma boutique<br><b>CONDUSEF · CNBV · Banxico</b></span>`] })}

<section class="intro intro--ph" aria-label="Quiénes somos">
  <div>
    <p class="tag mono">La firma</p>
    <p class="intro__t">Firma boutique especializada en <span class="t">cumplimiento financiero.</span></p>
    <p class="intro__p">Asesoramos a las Instituciones Financieras del Sistema Financiero Mexicano sujetas a la supervisión de CONDUSEF, CNBV y Banxico.</p>
    ${regs('intro')}
  </div>
  ${photo('cdmx-angel', 'Ángel de la Independencia en Ciudad de México bajo un cielo azul con nubes', `${gi('ubicacion', 's')}<span>Ciudad de México</span>`, 'ph--intro', 1800, 1350)}
</section>

<section class="pill3" aria-label="Lo que nos define">
  <div class="pill3__i"><p class="pill3__n mono">${gi('idea')}01</p><h2>Lo que nos distingue</h2><p>La innovación, la sensibilidad para crear soluciones personalizadas y la experiencia de nuestros casos de éxito. El objetivo: darte certidumbre y generar valor.</p></div>
  <div class="pill3__i"><p class="pill3__n mono">${gi('equipo')}02</p><h2>Nuestro equipo</h2><p>Un sólido entendimiento del sistema financiero mexicano, su marco regulatorio y los mecanismos para asegurar el cumplimiento normativo.</p></div>
  <div class="pill3__i"><p class="pill3__n mono">${gi('trofeo')}03</p><h2>Trayectoria destacada</h2><p>Nuestros asesores supervisaron Instituciones Financieras desde el sector público. Hoy esa experiencia se traduce en soluciones efectivas para ti.</p></div>
</section>

<section class="nums nums--flat" aria-label="Cifras de XM Consulting">
  <div class="nums__grid">
    <div class="num"><p class="num__v"><span data-count="15">15</span><sup>+</sup></p><p class="num__l">años en el mercado</p></div>
    <div class="num"><p class="num__v"><span data-count="130">130</span><sup>+</sup></p><p class="num__l">Sofomes incubadas</p></div>
    <div class="num"><p class="num__v"><span data-count="1650">1,650</span><sup>+</sup></p><p class="num__l">multas anuladas</p></div>
    <div class="num"><p class="num__v"><sub>$</sub><span data-count="185">185</span><sup>+</sup></p><p class="num__l">millones ahorrados a clientes</p></div>
  </div>
</section>

<section class="why" aria-labelledby="why-t">
  <div class="why__head">
    <p class="tag mono">Por qué elegirnos</p>
    <h2 id="why-t" class="h2">Soluciones a la medida <span class="t">de tu institución.</span></h2>
  </div>
  <div class="why__grid">
    <article class="why__i">${gi('escudo')}<h3>Defensa legal efectiva</h3><p>Atendemos cualquier procedimiento de autoridad con una estrategia diseñada por quienes saben cómo revisa el supervisor.</p></article>
    <article class="why__i">${gi('capas')}<h3>Asesoría integral</h3><p>De la constitución a la operación diaria, sin descuidar ningún detalle de tu cumplimiento regulatorio.</p></article>
    <article class="why__i">${gi('grafica')}<h3>Innovación en el cumplimiento</h3><p>Mejores prácticas y tecnología para que cumplas de forma eficiente, sin interrumpir tu operación.</p></article>
  </div>
  <ul class="why__checks">
    <li>Instituciones de todos los tamaños, de bancos a fintechs</li>
    <li>Especialistas en el sector financiero mexicano</li>
    <li>Asesoría personalizada</li>
    <li>Enfoque estratégico</li>
  </ul>
</section>

<section class="team" aria-labelledby="team-t">
  <div class="team__head">
    <p class="tag mono">Nuestro equipo</p>
    <h2 id="team-t" class="h2">Las personas <span class="t">detrás de XM.</span></h2>
  </div>
  <div class="org">
    ${ORG.map(([lvl, ps], i) => `<div class="org__lvl org__lvl--${i + 1}">
      <p class="org__k mono">${lvl}</p>
      <ul class="org__row" style="--n:${ps.length}">${ps.map(memCard).join('')}</ul>
    </div>`).join('\n    ')}
  </div>
</section>

<section class="capa" aria-labelledby="capa-t">
  <img class="capa__pose capa__obj" src="assets/img/obj/libros.webp" alt="" width="907" height="1100" loading="lazy">
  <div class="capa__txt">
    <p class="tag mono">XM Capacita</p>
    <h2 id="capa-t" class="h2">Formamos <span class="t">a tu equipo.</span></h2>
    <p class="lead">Capacitación especializada en cumplimiento para que tu institución domine sus obligaciones regulatorias desde adentro.</p>
    <a class="btn" href="${CAPACITA}" ${ext}>Conoce XM Capacita</a>
  </div>
</section>
${ctaBand('tarjeta')}`;
pages.push({ file: 'nosotros.html', active: 'nosotros.html', cls: 'is-inner',
  title: 'Nosotros · XM Consulting', desc: 'Firma boutique especializada en asesorar a las instituciones financieras supervisadas por CONDUSEF, CNBV y Banxico. Conoce a nuestro equipo.', body: nosotros });

// =====================================================================
//  BLOG
// =====================================================================
const cats = [...new Set(arts.map(a => a.cat))];
const blog = `
${pgh({ crumbs: [['', 'Blog']], t1: 'Blog', t2: 'Regulación explicada.', lead: 'Guías claras sobre cumplimiento, procedimientos de autoridad y defensa legal para Instituciones Financieras.', obj: 'lupa-doc', ghost: 'Blog', mod: 'pgh--blog' })}

<section class="blog" aria-label="Artículos">
  <div class="filt" role="group" aria-label="Filtrar por tema">
    <button class="chip" aria-pressed="true" data-f="*">Todos</button>
    ${cats.map(c => `<button class="chip" aria-pressed="false" data-f="${c}">${c}</button>`).join('\n    ')}
  </div>
  <div class="blog__grid">
    ${artCard(arts[0], true)}
    ${arts.slice(1).map(a => artCard(a)).join('')}
  </div>
  <p class="blog__empty" hidden>No hay artículos en este tema todavía.</p>
</section>
${ctaBand('agenda')}`;
pages.push({ file: 'blog.html', active: 'blog.html', cls: 'is-inner',
  title: 'Blog · XM Consulting', desc: 'Artículos sobre cumplimiento regulatorio, procedimientos de CONDUSEF, CNBV y Banxico, e impugnación de sanciones.', body: blog });

// artículos
const renderBody = body => {
  let h2i = 0; const toc = [];
  const html = body.map(([t, c]) => {
    if (t === 'h2') { const id = 's' + (++h2i); toc.push([id, c]); return `<h2 id="${id}">${c}</h2>`; }
    if (t === 'p') return `<p>${c}</p>`;
    if (t === 'quote') return `<blockquote><p>${c}</p></blockquote>`;
    if (t === 'ul' || t === 'ol') return `<${t}>${c.map(x => `<li>${x}</li>`).join('')}</${t}>`;
  }).join('\n      ');
  return { html, toc };
};
arts.forEach((a, i) => {
  const { html, toc } = renderBody(a.body);
  const rel = arts.filter(x => x !== a).sort((x, y) => (y.cat === a.cat) - (x.cat === a.cat)).slice(0, 3);
  const body = `
<section class="arth">
  <div class="pgh__bg" aria-hidden="true"><div class="glow"></div><div class="dots"></div></div>
  <div class="arth__in">
    <nav class="crumbs mono" aria-label="Ruta"><a href="index.html">Inicio</a><a href="blog.html">Blog</a><span aria-current="page">${a.cat}</span></nav>
    <h1 class="arth__t">${a.title}</h1>
    <p class="lead">${a.lead}</p>
    <p class="arth__m mono"><span>${a.cat}</span><span>${minutes(a)} min de lectura</span><span>Equipo XM Consulting</span></p>
  </div>
  ${cover(a)}
</section>

<div class="art">
  <aside class="art__toc" aria-label="En este artículo">
    <p class="mono">En este artículo</p>
    <ol>${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol>
  </aside>
  <article class="art__body">
      ${html}
      <p class="art__disc">La información publicada es meramente informativa y no constituye asesoría legal específica. Para tu caso, contáctanos.</p>
  </article>
  <aside class="art__side">
    <div class="side">
      ${orbs('side', ORB.side)}<img src="assets/img/poses/piensa.webp" alt="" width="339" height="734" loading="lazy">
      <p class="mono">¿Tienes dudas sobre tu caso?</p>
      <p class="side__t">Una consulta gratuita con nuestro equipo.</p>
      <a class="btn btn--sm" href="contacto.html">Solicitar consulta</a>
    </div>
  </aside>
</div>

<section class="rel" aria-labelledby="rel-t">
  <h2 id="rel-t" class="h2 h2--sm">Sigue leyendo</h2>
  <div class="bprev__grid">${rel.map(x => artCard(x)).join('')}</div>
</section>`;
  pages.push({ file: `blog-${a.slug}.html`, active: 'blog.html', cls: 'is-inner is-article',
    title: `${a.title} · Blog XM Consulting`, desc: esc(a.lead), body });
});

// =====================================================================
//  CONTACTO
// =====================================================================
const contacto = `
${pgh({ crumbs: [['', 'Contacto']], t1: 'Hablemos.', t2: 'Nuestro equipo está listo.', lead: '¿Tienes preguntas o necesitas asesoría? Te ayudamos a cumplir con todas las normativas y regulaciones financieras.', ghost: 'Contacto', mod: 'pgh--ct pgh--photo', ph: ['consultor-cliente', 'Escritorio de abogado con estatua de la Justicia, diploma y documentos', `${gi('chat', 's')}<span>Primera consulta<br><b>sin costo</b></span>`] })}

<section class="ctp" aria-label="Datos de contacto y formulario">
  <div class="ctp__data">
    <a class="cbox" href="tel:+525593465097">${gi('telefono', 'l s')}<span class="mono">Teléfono fijo</span><b>55 9346 5097</b></a>
    <a class="cbox" href="https://wa.me/525612632088" ${ext}>${gi('chat', 'l s')}<span class="mono">WhatsApp</span><b>56 1263 2088</b></a>
    <a class="cbox" href="mailto:contacto@xmc.mx">${gi('correo', 'l s')}<span class="mono">Correo</span><b>contacto@xmc.mx</b></a>
    <div class="cbox">${gi('ubicacion', 'l s')}<span class="mono">Oficina</span><b>Del Valle, CDMX</b></div>
    <div class="cbox cbox--soc">${gi('red', 'l s')}<span class="mono">Redes sociales</span>
      <p><a href="https://www.instagram.com/xm_consulting/" ${ext}>Instagram</a><a href="https://www.linkedin.com/company/xmconsulting/" ${ext}>LinkedIn</a><a href="https://www.facebook.com/profile.php?id=100064166521493" ${ext}>Facebook</a></p>
    </div>
  </div>
  <div class="ctp__form">
    <h2 class="ctp__t">Solicita una consulta gratuita</h2>
    ${formHTML(true)}
  </div>
</section>
${sineBand()}`;
pages.push({ file: 'contacto.html', active: 'contacto.html', cls: 'is-inner',
  title: 'Contacto · XM Consulting', desc: 'Solicita una consulta gratuita. Teléfono 55 9346 5097, WhatsApp 56 1263 2088, contacto@xmc.mx.', body: contacto });

// =====================================================================
//  LEGALES
// =====================================================================
const legalBody = lines => { let sig = false; return lines.map(l => {
  if (/^Atentamente/.test(l)) sig = true;
  if (sig) return `<p class="legal__sig">${esc(l)}</p>`;
  const letters = l.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '');
  const up = letters.length > 3 && letters === letters.toUpperCase();
  const short = l.length < 70 && !/[.;:,]$/.test(l) && !up && /^[A-ZÁÉÍÓÚ]/.test(l) && l.split(' ').length < 9;
  if (up || short) return `<h2>${esc(l.replace(/:$/, ''))}</h2>`;
  return `<p>${esc(l)}</p>`;
}).join('\n    ').replace(/<\/h2>\n    <h2>\(/g, ' ('); };
[['aviso-de-privacidad.html', 'Aviso de privacidad', legal.aviso], ['terminos-y-condiciones.html', 'Términos y condiciones', legal.terminos]].forEach(([file, t, lines]) => {
  pages.push({ file, active: '', cls: 'is-inner is-legal', title: `${t} · XM Consulting`, desc: `${t} de XM Consulting.`,
    body: `${pgh({ crumbs: [['', t]], t1: t, t2: '', lead: '', mod: 'pgh--legal' })}
<section class="legal">
  <div class="legal__in">
    ${legalBody(lines)}
  </div>
</section>` });
});

// ---------- escribir ----------
const POSE_SINE = { 'servicios.html': ['alerta', 570, 900], 'contacto.html': ['lupa', 609, 900] };
const clean = (p, h) => {
  h = h.replace(/<b>(?:0\d|\+)<\/b>\s?/g, '')
    .replace(/(<p class="(?:card__n|pill3__n) mono">(?:(?!<\/p>)[\s\S])*?)(?:0\d|\+)<\/p>/g, '$1</p>')
    .replace(/Gadget 0\d · /g, '')
    .replace('&family=Geist+Mono:wght@400;500', '&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500');
  if (p.file === 'index.html') h = h.replace(/<!-- =+ CIFRAS =+ -->\s*<section class="nums"[\s\S]*?<\/section>\s*/, '');
  const ps = POSE_SINE[p.file];
  if (ps) h = h.replace('<img src="assets/img/poses/celular.webp" alt="" width="599" height="1000"', `<img class="sine__pose--${ps[0]}" src="assets/img/poses/${ps[0]}.webp" alt="" width="${ps[1]}" height="${ps[2]}"`);
  // v17: imágenes con medidas reales, fotos responsivas (800 / original) y logo ligero
  h = h.replace(/<img\b[^>]*>/g, (tag, off) => {
    const m = tag.match(/src="(assets\/img\/[^"]+)"/); if (!m) return tag;
    let src = m[1], t = tag;
    if (src === 'assets/img/logo-xm-blanco.png') { src = 'assets/img/logo-xm-blanco-520.png'; t = t.replace(m[1], src); }
    const d = DIMS[src]; if (!d) return t;
    t = t.replace(/\swidth="\d+"/, '').replace(/\sheight="\d+"/, '').replace('<img', `<img width="${d[0]}" height="${d[1]}"`);
    const small = src.replace(/\.webp$/, '-800.webp');
    if (/\/fotos\//.test(src) && src !== small && DIMS[small] && !/srcset=/.test(t)) {
      const card = h.slice(Math.max(0, off - 80), off).includes('cov cov--img');
      t = t.replace('<img', `<img srcset="${small} 800w, ${src} ${d[0]}w" sizes="${card ? '(max-width:700px) 92vw, 440px' : '(max-width:900px) 92vw, 50vw'}"`);
    }
    if (/loading="lazy"/.test(t) && !/decoding=/.test(t)) t = t.replace('<img', '<img decoding="async"');
    return t;
  });
  // compartir en redes y buscadores
  const url = SITE + (p.file === 'index.html' ? '' : p.file);
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || 'XM Consulting';
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  h = h.replace('<meta name="theme-color"', `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="XM Consulting">
<meta property="og:locale" content="es_MX">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}assets/img/og-xm.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color"`)
    .replace('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>', '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>')
    .replace(/<script src="(https:\/\/cdn[^"]+|assets\/js\/main\.js)"><\/script>/g, '<script defer src="$1"></script>');
  return h;
};
const SITE = 'https://xmc.mx/';
const DIMS = require('./gen/imgdims.json');
fs.writeFileSync(S + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>${SITE}${p.file === 'index.html' ? '' : p.file}</loc></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(S + 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
for (const p of pages) fs.writeFileSync(S + p.file, clean(p, page(p)));
console.log(pages.map(p => p.file).join('\n'));
