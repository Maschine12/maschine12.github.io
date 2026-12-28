/* Tabla periódica: filtro por área y ficha de cada tecnología */
import { h } from './simulaciones/util.js';

export function iniciar() {
  const sec = document.getElementById('stack'), det = sec?.querySelector('.tp-det');
  if (!det) return;
  const piezas = [...sec.querySelectorAll('.pz')], filtros = [...sec.querySelectorAll('.tp-filtros button')];
  const areas = filtros.slice(1).map(b => [...b.childNodes].find(n => n.nodeType === 3).textContent);
  let fija = null;

  function mostrar(p) {
    const usos = JSON.parse(p.dataset.usos);
    piezas.forEach(x => x.classList.toggle('ver', x === p));
    det.className = 'tp-det g' + p.dataset.g;
    det.querySelector('.tp-chapa').replaceChildren(p.querySelector('.chapa').cloneNode(true));
    det.querySelector('.tp-area').textContent = areas[p.dataset.g];
    det.querySelector('h3').textContent = p.querySelector('.pz-n').textContent;
    det.querySelector('.tp-usos').replaceChildren(...(usos.length ? [h('b', {}, usos.length > 1 ? `En ${usos.length} proyectos y casos` : 'Dónde la usé'), ...usos.map(([id, t]) => h('a', { href: '#' + id }, t))] : []));
  }
  piezas.forEach(p => {
    p.addEventListener('click', () => { fija = p; mostrar(p); });
    p.addEventListener('focus', () => mostrar(p));
    p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') mostrar(p); });
  });
  sec.querySelector('.tp-tabla').addEventListener('pointerleave', () => { if (fija) mostrar(fija); });
  filtros.forEach(b => b.addEventListener('click', () => {
    filtros.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    piezas.forEach(p => p.classList.toggle('apagada', b.dataset.g !== '' && p.dataset.g !== b.dataset.g));
    const primera = piezas.filter(p => !p.classList.contains('apagada')).sort((x, y) => JSON.parse(y.dataset.usos).length - JSON.parse(x.dataset.usos).length)[0];
    fija = primera; mostrar(primera);
  }));
  fija = piezas[0]; mostrar(fija);
}
