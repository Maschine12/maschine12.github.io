import { RECORRIDOS } from './datos.js';
import { h, boton } from '../simulaciones/util.js';
import { logo } from '../marca.js';

let reloj = null;
export function detener() { clearInterval(reloj); reloj = null; }

/** Dibuja el recorrido interactivo de un proyecto. Devuelve null si no tiene. */
export function recorrido(id) {
  detener();
  if (!RECORRIDOS[id]) return null;
  const [titulo, pasos] = RECORRIDOS[id];
  let actual = 0;
  const items = pasos.map(([icono, nombre, texto, logos, dato], i) => {
    const ic = h('span.rec-i'); ic.innerHTML = `<i data-lucide="${icono}"></i>`;
    const det = h('div.rec-d', { id: `${id}-r${i}` }, h('div', {}, h('p', {}, texto), h('code', {}, dato)));
    const b = h('button.rec-b', { type: 'button', 'aria-controls': det.id, onclick: () => { parar(); ir(i); } }, ic, h('span', {}, nombre), h('span.rec-l', {}, logos.map(s => logo(s, s))));
    return { li: h('li', {}, b, det), b, det };
  });
  const play = boton('Reproducir', () => (reloj ? parar() : reproducir()), '.sec');

  function ir(n) {
    actual = n;
    items.forEach((x, i) => {
      x.li.className = i === n ? 'on' : i < n ? 'ok' : '';
      x.b.setAttribute('aria-expanded', i === n); x.det.inert = i !== n;
    });
  }
  function parar() { detener(); play.textContent = 'Reproducir'; }
  function reproducir() {
    ir(actual === items.length - 1 ? 0 : actual);
    play.textContent = 'Pausar';
    reloj = setInterval(() => { ir(actual + 1); if (actual === items.length - 1) parar(); }, 2800);
  }
  ir(0);
  return h('section.rec', { 'aria-label': titulo }, h('div.rec-h', {}, h('h4', {}, titulo), play), h('ol', {}, items.map(x => x.li)));
}
