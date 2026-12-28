/* Diagrama de arquitectura: se recorre por flujos o tocando un componente */
import { ICONO, NODOS, LINEAS, FLUJOS } from './datos.js';
import { h, boton, quieto } from '../simulaciones/util.js';

const NS = 'http://www.w3.org/2000/svg';
function s(tag, attrs = {}, ...hijos) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...hijos);
  return e;
}
const imagen = (href, x, y, t) => s('image', { href, x: x - t / 2, y: y - t / 2, width: t, height: t });
const zona = (cls, x, y, w, alto) => s('rect', { class: 'z ' + cls, x, y, width: w, height: alto, rx: 14 });
const texto = (cls, x, y, t) => s('text', { class: cls, x, y }, t);

export function iniciar() {
  const raiz = document.getElementById('diagrama-infra');
  if (!raiz) return;
  const nodos = {}, lineas = {};
  let flujo = null, paso = 0, reloj = null;

  const punta = s('marker', { id: 'punta', viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, s('path', { d: 'M0 0L8 4L0 8z' }));
  const svg = s('svg', { viewBox: '0 0 1080 590', role: 'group', 'aria-label': 'Arquitectura del clúster' }, s('defs', {}, punta),
    zona('dc', 150, 22, 650, 552), imagen(ICONO.proxmox, 178, 46, 22), texto('zt', 198, 51, 'Centro de datos: 3 servidores Proxmox'),
    zona('k8s', 168, 72, 614, 392), imagen(ICONO.k8s, 194, 97, 26), texto('zt', 216, 102, 'Clúster k3s: 3 nodos de control y 3 workers'),
    zona('ns', 306, 122, 460, 160), texto('zs', 320, 143, 'namespace: aplicación'),
    zona('san', 168, 480, 614, 78), texto('zt', 190, 515, 'SAN: volúmenes y respaldos'), texto('zs', 190, 536, 'red de 25 Gb'),
    zona('aws', 852, 72, 206, 250), imagen(ICONO.aws, 872, 92, 40), texto('zt', 902, 98, 'Nube de AWS'));

  for (const [id, d] of Object.entries(LINEAS)) {
    lineas[id] = s('g', { class: 'ln' }, s('path', { d, 'marker-end': 'url(#punta)' }));
    svg.append(lineas[id]);
  }
  for (const [id, [x, y, icono, nombre, detalle, info]] of Object.entries(NODOS)) {
    const g = s('g', { class: 'nd', tabindex: 0, role: 'button', 'aria-label': `${nombre || 'Almacenamiento SAN'}. ${info}` },
      s('rect', { class: 'hit', x: x - 42, y: y - 34, width: 84, height: nombre ? 106 : 68, rx: 12 }));
    if (icono) g.append(imagen(icono, x, y, icono.includes('simpleicons') ? 42 : 56));
    else g.append(s('path', { class: 'per', transform: `translate(${x - 24} ${y - 24}) scale(2)`, d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' }));
    if (nombre) g.append(texto('nt', x, y + 46, nombre), texto('ns-t', x, y + 62, detalle));
    const elegir = () => { parar(); marcar([], [id]); explicar(nombre || 'Almacenamiento SAN', info); };
    g.addEventListener('click', elegir);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(); } });
    nodos[id] = g; svg.append(g);
  }

  const tit = h('b'), desc = h('span'), panel = h('p.sest', { role: 'status' }, tit, desc);
  const explicar = (t, d) => { tit.textContent = t + '. '; desc.textContent = d; };
  function marcar(ls, ns, actual) {
    svg.classList.toggle('foco', ns.length > 0);
    Object.entries(lineas).forEach(([k, e]) => e.classList.toggle('on', ls.includes(k)));
    Object.entries(nodos).forEach(([k, e]) => { e.classList.toggle('on', ns.includes(k)); e.classList.toggle('act', k === actual); });
  }
  function parar() { clearInterval(reloj); reloj = null; }
  function ver(n) {
    paso = n;
    const pasos = FLUJOS[flujo][2], hechos = pasos.slice(0, n + 1), [, , , nombre, , info] = NODOS[pasos[n][1]];
    marcar(hechos.map(p => p[0]).filter(Boolean), hechos.map(p => p[1]), pasos[n][1]);
    explicar(`${n + 1} de ${pasos.length}: ${nombre || 'Almacenamiento SAN'}`, info);
    const caja = svg.parentNode, x = NODOS[pasos[n][1]][0] / 1080 * svg.getBoundingClientRect().width;
    caja.scrollTo({ left: x - caja.clientWidth / 2, behavior: quieto ? 'auto' : 'smooth' });
    if (n === pasos.length - 1) parar();
  }
  function iniciarFlujo(id) {
    parar(); flujo = id;
    botones.forEach(b => b.setAttribute('aria-pressed', b.dataset.flujo === id));
    ver(0);
    if (!quieto) reloj = setInterval(() => ver(paso + 1), 2600);
  }
  const botones = Object.entries(FLUJOS).map(([id, [t]]) => { const b = boton(t, () => iniciarFlujo(id), '.sec'); b.dataset.flujo = id; b.setAttribute('aria-pressed', false); return b; });
  const mover = d => { if (!flujo) return iniciarFlujo('peticion'); parar(); const n = FLUJOS[flujo][2].length; ver((paso + d + n) % n); };

  raiz.append(
    h('div.sact.flujos', { role: 'group', 'aria-label': 'Flujos' }, botones),
    h('div.lienzo', { tabIndex: 0, role: 'region', 'aria-label': 'Diagrama, se puede desplazar' }, svg),
    panel, h('div.sact', {}, boton('Paso anterior', () => mover(-1), '.sec'), boton('Paso siguiente', () => mover(1), '.sec')));
  explicar('Elige un flujo', 'También puedes tocar cualquier componente para saber qué hace.');
}
