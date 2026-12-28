/* Motor de diagramas: dibuja cualquier archivo de datos con zonas, nodos, líneas y flujos */
import { h, boton, quieto } from '../simulaciones/util.js';
import { bloque } from '../codigo.js';
import { P, s, acostado, bloque3d, encuadrar, proyectar } from './iso.js';
import { TECNICO } from './tecnico.js';

let serie = 0;
const Z = 16, LADO = 32;
const texto = (clase, x, y, t) => s('text', { class: clase, x, y }, t);
const imagen = (ic, x, y, lado) => ic.trazo
  ? s('path', { class: 'per', transform: `translate(${x - lado / 2} ${y - lado / 2}) scale(${lado / 24})`, d: ic.trazo })
  : s('image', { href: ic.url || `https://cdn.simpleicons.org/${ic.slug}`, x: x - lado / 2, y: y - lado / 2, width: lado, height: lado });

function dibujarZona([clase, x, y, ancho, alto, titulo, menor, icono]) {
  const base = clase === 'dc' || clase === 'aws', z = { dc: 0, aws: 0, k8s: 7, san: 7, ns: 12 }[clase] ?? 0, tx = icono ? 44 : 14;
  return s('g', {}, bloque3d('z ' + clase, x, y, ancho, alto, z, base ? 26 : 7),
    acostado(x, y, z, icono && imagen(icono, 26, 24, 26), titulo && texto('zt', tx, 31, titulo), menor && texto('zs', 14, titulo ? 56 : 24, menor)));
}

/** Dibuja la maqueta, sin comportamiento */
export function dibujar(d) {
  const nodos = {}, lineas = {}, punta = `punta-${++serie}`, vista = encuadrar(d);
  const svg = s('svg', { viewBox: vista.join(' '), role: 'group', 'aria-label': d.nombre },
    s('defs', {}, s('marker', { id: punta, class: 'punta', viewBox: '0 0 8 8', refX: 6, refY: 4, markerWidth: 6, markerHeight: 6, orient: 'auto' }, s('path', { d: 'M0 0L8 4L0 8z' }))),
    ...d.zonas.map(dibujarZona));

  for (const [k, l] of Object.entries(d.lineas)) {
    const [trazo, clase] = [l].flat();
    const { d: ruta, largo } = proyectar(trazo, Z), dato = s('circle', { class: 'dato', r: 4 });
    if (!quieto) dato.append(s('animateMotion', { dur: Math.max(1.1, largo / 130).toFixed(2) + 's', begin: (-Math.random() * 3).toFixed(2) + 's', repeatCount: 'indefinite', path: ruta }));
    lineas[k] = s('g', { class: 'ln' + (clase ? ' ' + clase : '') }, s('path', { class: 'sombra', d: ruta }), s('path', { class: 'via', d: ruta, 'marker-end': `url(#${punta})` }), quieto ? null : dato);
    svg.append(lineas[k]);
  }
  // primero lo que está más atrás
  for (const [k, [x, y, icono, nombre, detalle, info]] of Object.entries(d.nodos).sort((a, b) => P(...a[1])[1] - P(...b[1])[1])) {
    const [cx, cy] = P(x, y, Z), propio = icono.url;
    const g = s('g', { class: 'nd', tabindex: 0, role: 'button', 'aria-label': `${nombre}. ${info}` },
      bloque3d('base', x - LADO, y - LADO, LADO * 2, LADO * 2, Z + 6, 10),
      s('g', { class: 'pieza' }, propio ? null : s('rect', { class: 'canto', x: cx - 24, y: cy - 58, width: 52, height: 52, rx: 13 }),
        propio ? null : s('rect', { class: 'ficha', x: cx - 26, y: cy - 60, width: 52, height: 52, rx: 13 }), imagen(icono, cx, cy - 34, propio ? 60 : 32)));
    if (detalle !== null) g.append(texto('nt', cx, cy + 44, nombre), texto('ns-t', cx, cy + 60, detalle));
    nodos[k] = g; svg.append(g);
  }
  return { svg, nodos, lineas, vista };
}

export function crearDiagrama(raiz, d, id) {
  const { svg, nodos, lineas, vista } = dibujar(d), tec = TECNICO[id] || {};
  let flujo = null, paso = 0, reloj = null;
  for (const [k, g] of Object.entries(nodos)) {
    const elegir = () => { soltar(); marcar([], [k], k); explicar(k); };
    g.addEventListener('click', elegir);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(); } });
  }

  const num = h('span.dg-num'), tit = h('h4'), desc = h('p'), codigo = h('div.dg-cod'), pasosUI = h('ol.dg-pasos');
  const lienzo = h('div.lienzo', { tabIndex: 0, role: 'region', 'aria-label': 'Diagrama, se puede desplazar' }, svg);
  function explicar(k, n = '') {
    const [, , , nombre, , info] = d.nodos[k];
    num.textContent = n; tit.textContent = nombre; desc.textContent = info;
    codigo.replaceChildren(...(tec[k] ? [bloque('Ejemplo simplificado', tec[k])] : []));
  }
  function marcar(ls, ns, actual) {
    svg.classList.add('foco');
    Object.entries(lineas).forEach(([k, e]) => e.classList.toggle('on', ls.includes(k)));
    Object.entries(nodos).forEach(([k, e]) => { e.classList.toggle('on', ns.includes(k)); e.classList.toggle('act', k === actual); });
  }
  function parar() { clearInterval(reloj); reloj = null; }
  function soltar() { parar(); flujo = null; pasosUI.replaceChildren(); botones.forEach(b => b.setAttribute('aria-pressed', false)); }
  function ver(n) {
    paso = n;
    const pasos = d.flujos[flujo][2], k = pasos[n][1], hechos = pasos.slice(0, n + 1);
    marcar(hechos.map(p => p[0]).filter(Boolean), hechos.map(p => p[1]), k);
    explicar(k, `Paso ${n + 1} de ${pasos.length}`);
    [...pasosUI.children].forEach((li, i) => { li.className = i < n ? 'hecho' : i === n ? 'ahora' : ''; li.firstChild.setAttribute('aria-current', i === n ? 'step' : 'false'); });
    const ancho = svg.getBoundingClientRect().width;
    lienzo.scrollTo({ left: (P(...d.nodos[k])[0] - vista[0]) / vista[2] * ancho - lienzo.clientWidth / 2, behavior: quieto ? 'auto' : 'smooth' });
    if (n === pasos.length - 1) parar();
  }
  function correr(f) {
    parar(); flujo = f;
    botones.forEach(b => b.setAttribute('aria-pressed', b.dataset.flujo === f));
    pasosUI.replaceChildren(...d.flujos[f][2].map(([, k], i) => h('li', {}, h('button', { type: 'button', onclick: () => { parar(); ver(i); } }, h('b', {}, String(i + 1)), h('span', {}, d.nodos[k][3])))));
    ver(0);
    if (!quieto) reloj = setInterval(() => ver(paso + 1), 3000);
  }
  const botones = Object.entries(d.flujos).map(([f, [t]]) => { const b = boton(t, () => correr(f), '.sec'); b.dataset.flujo = f; b.setAttribute('aria-pressed', false); return b; });

  raiz.classList.add('dg', 'tono-' + (d.tono || 'azul'));
  raiz.append(h('div.dg-cab', {}, h('div', {}, h('h3', {}, d.nombre), h('p.intro', {}, d.intro)), h('div.flujos', { role: 'group', 'aria-label': 'Flujos' }, botones)),
    lienzo, h('div.dg-pie', {}, pasosUI, h('div.dg-info', { role: 'status' }, h('div', {}, num, tit, desc), codigo)));

  const primero = Object.keys(d.flujos)[0];
  tit.textContent = 'Elige un flujo'; desc.textContent = 'También puedes tocar cualquier pieza para saber qué hace.';
  if (!quieto) new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); if (!flujo && !svg.classList.contains('foco')) correr(primero); } }, { threshold: .45 }).observe(lienzo);
  return { parar };
}
