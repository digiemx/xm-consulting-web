// Iconos de línea (24x24) para las fichas glass. El trazo blanco va sobre vidrio esmerilado;
// la parte "acento" (clase a) va en teal.
const P = {
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path class="a" d="m9 15 2 2 4-4"/>',
  documento: '<path d="M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z"/><path d="M14 3v5.5h5.5"/><path class="a" d="m8.5 14.5 2.3 2.3 4.7-4.8"/>',
  autoridad: '<path d="M3 9.5 12 4l9 5.5"/><path d="M4.5 20h15M6 10.5v7M10 10.5v7M14 10.5v7M18 10.5v7"/><path class="a" d="M3 9.5h18"/>',
  incubacion: '<path d="M5 21V8.5L12 4l7 4.5V21"/><path d="M9.5 21v-5h5v5"/><path class="a" d="M12 8v4M10 10h4"/>',
  escudo: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6Z"/><path class="a" d="m8.8 12 2.2 2.2 4.3-4.4"/>',
  visor: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle class="a" cx="12" cy="12" r="3.2"/>',
  campana: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z"/><path class="a" d="M10 20.5a2 2 0 0 0 4 0"/>',
  telefono: '<path d="M7.5 3.5h-2a2 2 0 0 0-2 2.2A16 16 0 0 0 18.3 20.5a2 2 0 0 0 2.2-2v-2l-4-1.7-2 2a12 12 0 0 1-5.3-5.3l2-2Z"/>',
  chat: '<path d="M4 19.5 5.3 15A8 8 0 1 1 9 18.7Z"/><path class="a" d="M9 11h.01M12.5 11h.01M16 11h.01"/>',
  correo: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path class="a" d="m3.5 7 8.5 6 8.5-6"/>',
  ubicacion: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle class="a" cx="12" cy="9.5" r="2.5"/>',
  red: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path class="a" d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  balanza: '<path d="M12 4v16M7 20h10M5 7h14"/><path class="a" d="M5 7 2.5 13a3 3 0 0 0 5 0Zm14 0-2.5 6a3 3 0 0 0 5 0Z"/>',
  capas: '<path d="m12 3.5 9 5-9 5-9-5Z"/><path class="a" d="m3 13 9 5 9-5"/>',
  idea: '<path d="M9 17.5h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/><path class="a" d="M12 7v3.5"/>',
  equipo: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path class="a" d="M16 4.8a3.2 3.2 0 0 1 0 6.4M18 14.3a6 6 0 0 1 3 5.7"/>',
  trofeo: '<path d="M8 4h8v5a4 4 0 0 1-8 0Z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20.5h7"/><path class="a" d="M10 17h4v3.5h-4Z"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="6"/><path class="a" d="m15 15 5.5 5.5"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path class="a" d="M12 7.5V12l3 2"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path class="a" d="m8.5 12.2 2.4 2.4 4.6-4.8"/>',
  pregunta: '<circle cx="12" cy="12" r="8.5"/><path class="a" d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .9-1 1.6v.4M12 16.8h.01"/>',
  grafica: '<path d="M4 20h16"/><path d="M6.5 16v-4M11 16V8M15.5 16v-6"/><path class="a" d="m5 9 5-4 4 3 5-4"/>',
  alerta: '<path d="M12 3.5 2.5 20h19Z"/><path class="a" d="M12 10v4.5M12 17.3h.01"/>',
  libro: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23"/><path class="a" d="M8.5 8h7M8.5 11.5h5"/>'
};
// variante: '' (oscuro), 'l' (fondo claro), 's' (chica)
const gi = (name, v = '') => `<span class="gi${v ? ' gi--' + v.split(' ').join(' gi--') : ''}" aria-hidden="true"><svg viewBox="0 0 24 24">${P[name]}</svg></span>`;
module.exports = { gi, P };
