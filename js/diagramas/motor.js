/* Motor de diagramas: dibuja cualquier archivo de datos con zonas, nodos, líneas y flujos */
import { h, boton, quieto } from '../simulaciones/util.js';
import { urlLogo } from '../marca.js';

const NS = 'http://www.w3.org/2000/svg';
let serie = 0;
function s(tag, attrs = {}, ...hijos) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...hijos);
  return e;
}
const texto = (clase, x, y, t) => s('text', { class: clase, x, y }, t);

function dibujarIcono(ic, x, y, lado = ic.lado || 42) {
  if (ic.trazo) return s('path', { class: 'per', transform: `translate(${x - 24} ${y - 24}) scale(2)`, d: ic.trazo });
  const i = s('image', { href: ic.url || urlLogo(ic.slug), x: x - lado / 2, y: y - lado / 2, width: lado, height: lado });
  if (ic.slug) i.dataset.slug = ic.slug;
  return i;
}
function dibujarZona([clase, x, y, ancho, alto, titulo, menor, icono]) {
  const tx = x + (icono ? 46 : 16);
  return [s('rect', { class: 'z ' + clase, x, y, width: ancho, height: alto, rx: 14 }),
    icono && dibujarIcono(icono, x + 26, y + 24, 26), titulo && texto('zt', tx, y + 29, titulo),
    menor && texto('zs', tx, y + (titulo ? 52 : 22), menor)].filter(Boolean);
}

export function crearDiagrama(raiz, d) {
  const nodos = {}, lineas = {}, [ancho, alto] = d.tamano, punta = `punta-${++serie}`;
  let flujo = null, paso = 0, reloj = null;
  const svg = s('svg', { viewBox: `0 0 ${ancho} ${alto}`, role: 'group', 'aria-label': d.nombre },
    s('defs', {}, s('marker', { id: punta, class: 'punta', viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, s('path', { d: 'M0 0L8 4L0 8z' }))),
    ...d.zonas.flatMap(dibujarZona));

  for (const [id, trazo] of Object.entries(d.lineas)) {
    lineas[id] = s('g', { class: 'ln' }, s('path', { d: trazo, 'marker-end': `url(#${punta})` }));
    svg.append(lineas[id]);
  }
  for (const [id, [x, y, icono, nombre, detalle, info]] of Object.entries(d.nodos)) {
    const conTexto = detalle !== null;
    const g = s('g', { class: 'nd', tabindex: 0, role: 'button', 'aria-label': `${nombre}. ${info}` },
      s('rect', { class: 'hit', x: x - 46, y: y - 34, width: 92, height: conTexto ? 106 : 68, rx: 12 }), dibujarIcono(icono, x, y));
    if (conTexto) g.append(texto('nt', x, y + 46, nombre), texto('ns-t', x, y + 62, detalle));
    const elegir = () => { soltar(); marcar([], [id]); explicar(nombre, info); };
    g.addEventListener('click', elegir);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(); } });
    nodos[id] = g; svg.append(g);
  }

  const tit = h('b'), desc = h('span'), lienzo = h('div.lienzo', { tabIndex: 0, role: 'region', 'aria-label': 'Diagrama, se puede desplazar' }, svg);
  const explicar = (t, x) => { tit.textContent = t + '. '; desc.textContent = x; };
  function marcar(ls, ns, actual) {
    svg.classList.add('foco');
    Object.entries(lineas).forEach(([k, e]) => e.classList.toggle('on', ls.includes(k)));
    Object.entries(nodos).forEach(([k, e]) => { e.classList.toggle('on', ns.includes(k)); e.classList.toggle('act', k === actual); });
  }
  function parar() { clearInterval(reloj); reloj = null; }
  function soltar() { parar(); flujo = null; botones.forEach(b => b.setAttribute('aria-pressed', false)); }
  function ver(n) {
    paso = n;
    const pasos = d.flujos[flujo][2], id = pasos[n][1], [x, , , nombre, , info] = d.nodos[id], hechos = pasos.slice(0, n + 1);
    marcar(hechos.map(p => p[0]).filter(Boolean), hechos.map(p => p[1]), id);
    explicar(`${n + 1} de ${pasos.length}: ${nombre}`, info);
    lienzo.scrollTo({ left: x / ancho * svg.getBoundingClientRect().width - lienzo.clientWidth / 2, behavior: quieto ? 'auto' : 'smooth' });
    if (n === pasos.length - 1) parar();
  }
  function correr(id) {
    parar(); flujo = id;
    botones.forEach(b => b.setAttribute('aria-pressed', b.dataset.flujo === id));
    ver(0);
    if (!quieto) reloj = setInterval(() => ver(paso + 1), 2600);
  }
  const botones = Object.entries(d.flujos).map(([id, [t]]) => { const b = boton(t, () => correr(id), '.sec'); b.dataset.flujo = id; b.setAttribute('aria-pressed', false); return b; });
  const mover = v => { if (!flujo) return correr(Object.keys(d.flujos)[0]); parar(); const n = d.flujos[flujo][2].length; ver((paso + v + n) % n); };

  raiz.append(h('p.intro', {}, d.intro), h('div.sact.flujos', { role: 'group', 'aria-label': 'Flujos' }, botones), lienzo,
    h('p.sest', { role: 'status' }, tit, desc), h('div.sact', {}, boton('Paso anterior', () => mover(-1), '.sec'), boton('Paso siguiente', () => mover(1), '.sec')));
  explicar('Elige un flujo', 'También puedes tocar cualquier componente para saber qué hace.');
  return { parar };
}
