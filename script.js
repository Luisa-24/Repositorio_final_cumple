(function(){
'use strict';

/* ===== EDITA AQUÍ ===== */
const NOMBRE = 'Santiago';                     // Ejemplo: 'Sofía'. Déjalo vacío si no quieres nombre.
const ANIO = 2026, MES = 12;             // Mes normal: 12 = diciembre
const DIA_INICIO = 9, DIA_FIN = 20;      // Primera puerta y día del cumpleaños

// Los días primos entre DIA_INICIO y DIA_FIN reciben una puerta con pista (aquí: 11, 13, 17 y 19).
// Las pistas y el mensaje final están cifrados para que no se lean en el código.
// Para cambiarlos usa cifrar.py: te imprime la línea lista para pegar aquí.
const SAL = 'pompon-2026'; // Debe ser igual a SAL en cifrar.py
const DIAS =[11, 14,16,18];
const PISTAS = {
  11: 'C00cBQYLQxAKEhQ2R1FcFAEREFlUSQQAT0pPTH9XQ0dTEERVElpMEVdORFIRDASz3AANQ0VXFhRTSRJTQxFGWBFUAwwfGRsBX1tfHBa+k3JHU0NQEl5EVAIbCFFNEw==',
  14: 'C00cBQYLQxAKEhQ1QVEQGg0TRkhJQB9NV1BNJ15TUldaHRJ5QVdPVF5MEVEcTwMfAgxfVxBWU1xHXhJGTEVdDUVRUB8fFQgbQ0ZRQPXdHhBBXw1dXUpDVQNPDBQGGERcUUAWCEcQQFNKUF5CEUAVTwgeGxxIVVFA9d0QTQ==',
  16: 'C00cBQYLQxAKEhQ4U15bFAEREFlUTgQAT0pPTHlAVUEWEFdEQFdeEUFCXxYJTxgeDk5eV11TWB0SUV4WQFRBDUVTUA4OHwIeTPGBUxZeTw==',
  18:'C00cBQYLQxAKEhQxW1NaFAEREFlUQAQAT0pPTG5H85NaXFdDElNBEV9IX1cCTwOz1QNIQF8SRg5bXV0WSVQSWUNdA08OGQkcTEEQUUMFUxBBQ0BQEklUGAMaHlAMB0tAUUEWGUEQW1FYUF4NUBhCX08N',
};

const MENSAJE_FINAL = 'NgoBGRVOTkddQloZU/ODWV4dEn5TXgQGQ1A+G0gSVUFCGRJTR1tdXVdM8YEfHE0DCg8NV1wSWxlYX0AWXERXDVpRCQ4eUBsLQ1tUXRhcZlUSV11DV05bX15PLBOsx19RUUZTXFMQX/WAEVdBElwFAQgDTx5MQFESUh1ARFcWWUQSX1dXEQMCXk8jQl9VXEITQRBUU0FYUUhBEBQKTRUcGkgSUfGHEwg=';
// Fotos tuyas que aparecen como polaroids al llegar el día.
// Usa rutas, por ejemplo 'fotos/1.jpg', junto a los demás archivos.
const FOTOS = ['1000150419.jpg',
               '1000150420.jpg',
               '1000150421.jpg',
               '1000150422.jpg',
               '1000150423.jpg',
               '1000150428.jpg'
];

const FOTOS_INICIO = ['Elmo1.webp', 'pato_lucas.webp'];
/* ===== FIN DE LO EDITABLE ===== */

const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const nombreMes = MESES[MES - 1];
const pad = n => String(n).padStart(2, '0');

const ahora = () => new Date();
const META = new Date(ANIO, MES - 1, DIA_FIN, 0, 0, 0);
const fechaPuerta = d => new Date(ANIO, MES - 1, d, 0, 0, 0);

/* ---- Descifrado: la clave depende del día de la puerta ---- */
function descifrar(b64, d) {
  const k = new TextEncoder().encode(SAL + '|' + ANIO + '-' + pad(MES) + '-' + pad(d));
  const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  for (let i = 0; i < bytes.length; i++) bytes[i] ^= k[i % k.length];
  return new TextDecoder().decode(bytes);
}

/* ---- Mascotas pompón (dibujo propio en SVG) ---- */
const COLORES = [
  { fill: '#7be0b0', dark: '#1d7a55', hat: '#ffe066' },
  { fill: '#b99cff', dark: '#5a3fb0', hat: '#5ec8f2' },
  { fill: '#5ec8f2', dark: '#1a6f98', hat: '#ff9ec0' },
  { fill: '#ffe066', dark: '#a07d00', hat: '#b99cff' }
];
function pompon(c, mira) {
  const cx = 60, cy = 72, r = 36, n = 20;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = i / n * 6.2832, a1 = (i + 1) / n * 6.2832, am = (a0 + a1) / 2;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const qx = cx + (r + 8) * Math.cos(am), qy = cy + (r + 8) * Math.sin(am);
    d += (i === 0 ? 'M' + x0.toFixed(1) + ',' + y0.toFixed(1) : '') + 'Q' + qx.toFixed(1) + ',' + qy.toFixed(1) + ' ' + x1.toFixed(1) + ',' + y1.toFixed(1);
  }
  d += 'Z';
  const st = 'stroke="' + c.dark + '" stroke-width="2.5" stroke-linejoin="round"';
  const px = mira * 1.5;
  return '<svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg">' +
    '<ellipse cx="44" cy="120" rx="13" ry="6" fill="' + c.dark + '"/>' +
    '<ellipse cx="76" cy="120" rx="13" ry="6" fill="' + c.dark + '"/>' +
    '<ellipse cx="17" cy="78" rx="9" ry="14" transform="rotate(28 17 78)" fill="' + c.fill + '" ' + st + '/>' +
    '<ellipse cx="103" cy="78" rx="9" ry="14" transform="rotate(-28 103 78)" fill="' + c.fill + '" ' + st + '/>' +
    '<path d="' + d + '" fill="' + c.fill + '" ' + st + '/>' +
    '<circle cx="38" cy="82" r="5" fill="#ff7a9c" opacity=".45"/><circle cx="82" cy="82" r="5" fill="#ff7a9c" opacity=".45"/>' +
    '<circle cx="48" cy="64" r="10" fill="#fff" ' + st + '/><circle cx="72" cy="64" r="10" fill="#fff" ' + st + '/>' +
    '<circle cx="' + (48 + px) + '" cy="66" r="4.6" fill="#2a0a10"/><circle cx="' + (72 + px) + '" cy="66" r="4.6" fill="#2a0a10"/>' +
    '<circle cx="' + (49.6 + px) + '" cy="64" r="1.4" fill="#fff"/><circle cx="' + (73.6 + px) + '" cy="64" r="1.4" fill="#fff"/>' +
    '<path d="M45 82 Q60 104 75 82 Z" fill="#4a1220" ' + st + '/>' +
    '<ellipse cx="60" cy="92" rx="7" ry="4" fill="#ff8fa3"/>' +
    '<polygon points="44,40 76,40 60,6" fill="' + c.hat + '" ' + st + '/>' +
    '<circle cx="56" cy="30" r="2.8" fill="#fff"/><circle cx="64" cy="24" r="2.8" fill="#fff"/><circle cx="60" cy="35" r="2.4" fill="#fff"/>' +
    '<circle cx="60" cy="6" r="5.5" fill="#fff" ' + st + '/>' +
    '</svg>';
}
COLORES.forEach((c, i) => {
  const m = document.createElement('div');
  m.className = 'm';
  m.innerHTML = pompon(c, [0, -1, 1, 0][i]);
  $('#cast').appendChild(m);
});

/* ---- Fotos propias ---- */
FOTOS.forEach((src, i) => {
  const f = document.createElement('figure');
  f.className = 'pol';
  f.style.setProperty('--r', ((i % 2 ? 1 : -1) * (2 + i % 3)) + 'deg');
  const im = document.createElement('img');
  im.src = src; im.alt = 'Foto de cumpleaños'; im.loading = 'lazy';
  f.appendChild(im);
  $('#fotos').appendChild(f);
});


if (FOTOS_INICIO.length) {
  const caja = document.createElement('div');
  caja.className = 'fotos-inicio';
  FOTOS_INICIO.forEach((src, i) => {
    const f = document.createElement('figure');
    f.className = 'pol';
    f.style.setProperty('--r', ((i % 2 ? 1 : -1) * (2 + i % 3)) + 'deg');
    const im = document.createElement('img');
    im.src = src; im.alt = 'Foto';
    f.appendChild(im);
    caja.appendChild(f);
  });
  $('.tiles').after(caja);
}

/* ---- Puertas abiertas (se recuerdan en este navegador) ---- */
const KEY = 'cumple-adviento-' + ANIO;
let abiertas = new Set();
try { abiertas = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) {}
const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify([...abiertas])); } catch (e) {} };

/* ---- Aviso breve ---- */
let tAviso;
function avisar(texto) {
  const el = $('#toast');
  el.textContent = texto;
  el.classList.add('on');
  clearTimeout(tAviso);
  tAviso = setTimeout(() => el.classList.remove('on'), 2600);
}

/* ---- Calendario de adviento ---- */
const grid = $('#grid');
const puertas = [];
const diasPista = [...DIAS].sort((a,b)=>  a-b);

const lista = diasPista.length > 1
  ? diasPista.slice(0, -1).join(', ') + ' y ' + diasPista[diasPista.length - 1]
  : diasPista.join('');
$('#lead').textContent = 'Solo se abren estos días: ' + lista + '. Cada puerta trae una pista, y en cada una tienes dos oportunidades para acertar.';

diasPista.forEach((d, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'door clue' + (i % 2 ? ' alt' : '');
  b.dataset.d = d;
  b.innerHTML =
    '<span class="flip">' +
      '<span class="face front"><b class="num">' + d + '</b><small class="lbl"></small></span>' +
      '<span class="face back"><b class="num">' + d + '</b><small>Ver pista</small></span>' +
    '</span>';
  grid.appendChild(b);
  puertas.push({ d, el: b, lbl: $('.lbl', b) });
});

function actualizarPuertas(n) {
  for (const p of puertas) {
    const bloqueada = n < fechaPuerta(p.d);
    const hoy = !bloqueada && n < fechaPuerta(p.d + 1);
    p.el.classList.toggle('locked', bloqueada);
    p.el.classList.toggle('today', hoy);
    p.el.classList.toggle('opened', !bloqueada && abiertas.has(p.d));
    p.el.setAttribute('aria-disabled', bloqueada ? 'true' : 'false');
    p.lbl.textContent = bloqueada ? 'Pronto' : '★ Pista';
    p.el.setAttribute('aria-label', 'Día ' + p.d + ', pista' +
      (bloqueada ? ', se abre el ' + p.d + ' de ' + nombreMes : ''));
  }
}

const modal = $('#modal');
function mostrar(d) {
  $('#m-fecha').textContent = d + ' de ' + nombreMes + ' de ' + ANIO;
  $('#m-titulo').textContent = 'Pista ' + (diasPista.indexOf(d) + 1) + ' de ' + diasPista.length;
  let pista = null;
  try { pista = JSON.parse(descifrar(PISTAS[d], d)); } catch (e) {}
  $('#m-texto').textContent = pista ? pista.texto : 'Escribe aquí tu pista para este día.';
  const hayRegla = !!(pista && pista.quien);
  $('#m-regla').hidden = !hayRegla;
  $('#m-regla').textContent = hayRegla ? 'Tienes dos oportunidades para acertar. Si no aciertas, ' + pista.quien + ' se queda con tu regalo.' : '';
  if (typeof modal.showModal === 'function') { if (!modal.open) modal.showModal(); }
  else modal.setAttribute('open', '');
}
modal.addEventListener('click', e => { if (e.target === modal && modal.close) modal.close(); });

grid.addEventListener('click', e => {
  const b = e.target.closest('.door');
  if (!b) return;
  const d = +b.dataset.d;
  if (ahora() < fechaPuerta(d)) {
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
    avisar('Esta puerta se abre el ' + d + ' de ' + nombreMes);
    return;
  }
  const yaAbierta = b.classList.contains('opened');
  abiertas.add(d); guardar();
  b.classList.add('opened');
  setTimeout(() => mostrar(d), (yaAbierta || reduce) ? 0 : 450);
});

/* ---- Fuegos artificiales (canvas) ---- */
const cv = $('#fx'), ctx = cv.getContext('2d');
let W = 0, H = 0;
function medir() {
  const r = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * r; cv.height = H * r;
  ctx.setTransform(r, 0, 0, r, 0, 0);
}
addEventListener('resize', medir); medir();

const cohetes = [], chispas = [];
let corriendo = false, auto = null;
const az = (a, b) => a + Math.random() * (b - a);

function lanzar(x, y) {
  if (chispas.length > 1600) return;
  cohetes.push({ x: x == null ? az(W * .12, W * .88) : x, y: H + 8, ty: y == null ? az(H * .12, H * .45) : y, hue: az(0, 360) });
  animar();
}
function explotar(x, y, hue) {
  const n = Math.floor(az(70, 120));
  const anillo = Math.random() < .3;
  const hue2 = (hue + az(40, 160)) % 360;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + az(-.05, .05);
    const v = anillo ? 4.2 : az(1.2, 5);
    chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, caida: az(.008, .02),
      hue: (i % 3 === 0 ? hue2 : hue) + az(-12, 12), r: az(1.1, 2.4) });
  }
}
function animar() { if (corriendo) return; corriendo = true; requestAnimationFrame(cuadro); }
function cuadro() {
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0,0,0,.22)';
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = cohetes.length - 1; i >= 0; i--) {
    const r = cohetes[i];
    r.y -= Math.max(2.2, (r.y - r.ty) * .07);
    ctx.fillStyle = 'hsl(' + r.hue + ',100%,80%)';
    ctx.beginPath(); ctx.arc(r.x, r.y, 2, 0, 6.283); ctx.fill();
    if (r.y <= r.ty + 3) { explotar(r.x, r.y, r.hue); cohetes.splice(i, 1); }
  }
  for (let i = chispas.length - 1; i >= 0; i--) {
    const s = chispas[i];
    s.vx *= .985; s.vy = s.vy * .985 + .04;
    s.x += s.vx; s.y += s.vy; s.vida -= s.caida;
    if (s.vida <= 0) { chispas.splice(i, 1); continue; }
    ctx.fillStyle = 'hsla(' + s.hue + ',100%,65%,' + s.vida + ')';
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
  }
  if (cohetes.length || chispas.length) requestAnimationFrame(cuadro);
  else { corriendo = false; ctx.clearRect(0, 0, W, H); }
}
function arrancarFuegos() {
  for (let i = 0; i < 5; i++) setTimeout(() => lanzar(), i * 350);
  clearInterval(auto);
  auto = setInterval(() => {
    if (document.hidden) return;
    lanzar();
    if (Math.random() < .5) setTimeout(() => lanzar(), 220);
  }, reduce ? 2200 : 850);
}
function pararFuegos() { clearInterval(auto); }

document.addEventListener('click', e => {
  if (enFinal && !e.target.closest('dialog')) lanzar(e.clientX, e.clientY);
});

/* ---- Cuenta regresiva y final ---- */
let enFinal = null;
function pasarAFinal(si) {
  if (si === enFinal) return;
  enFinal = si;
  document.body.classList.toggle('fin', si);
  const coma = NOMBRE ? ', ' + NOMBRE : '';
  if (si) {
    $('#eyebrow').textContent = 'Llegó el día';
    $('#titulo').textContent = '¡Feliz cumpleaños' + coma + '!';
    try { $('#regalo').textContent = descifrar(MENSAJE_FINAL, DIA_FIN); } catch (e) {}
    arrancarFuegos();
  } else {
    $('#eyebrow').textContent = 'Hasta el ' + DIA_FIN + ' de ' + nombreMes;
    $('#titulo').textContent = NOMBRE ? 'Falta poco, ' + NOMBRE : 'Falta poco para tu día';
    pararFuegos();
  }
}
function tick() {
  const n = ahora();
  const ms = META - n;
  if (ms <= 0) {
    pasarAFinal(true);
  } else {
    pasarAFinal(false);
    const s = Math.floor(ms / 1000);
    $('#c-d').textContent = pad(Math.floor(s / 86400));
    $('#c-h').textContent = pad(Math.floor(s % 86400 / 3600));
    $('#c-m').textContent = pad(Math.floor(s % 3600 / 60));
    $('#c-s').textContent = pad(s % 60);
  }
  actualizarPuertas(n);
}
setInterval(tick, 1000);
document.addEventListener('visibilitychange', tick);
tick();
})();