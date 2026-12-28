/* Tabla periódica de tecnologías. El tamaño de cada pieza sale de cuántos proyectos la usan */
import { leer } from '../herramientas/leer.mjs';
import { esc, icono, logo } from './basicos.mjs';

const plano = t => t.replace(/<[^>]*>/g, ' ');
const escapar = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Proyectos y casos que muestran o mencionan una tecnología */
function usos(nombre) {
  const exacta = new RegExp(`(^|[^\\p{L}\\d])${escapar(nombre)}(?![\\p{L}\\d+#])`, 'u');
  return [...leer('contenido/proyectos.json').lista, ...leer('contenido/casos.json').lista].filter(x =>
    [...x.logos, ...(x.tecnologias || [])].includes(nombre) || exacta.test(plano([x.titulo, x.resumen, ...(x.detalle || []), ...(x.solucion || [])].join(' '))));
}
function simbolo(n) {
  const p = n.replace(/[^\p{L}\d ]/gu, ' ').trim().split(/\s+/);
  return p.length > 1 ? p.slice(0, 2).map(x => x[0].toUpperCase()).join('') : n.length < 5 && n === n.toUpperCase() ? n : n[0].toUpperCase() + n.slice(1, 2).toLowerCase();
}

export function tabla(grupos) {
  let numero = 0;
  const piezas = grupos.flatMap((g, i) => g.tecnologias.map(n => {
    const u = usos(n), tam = u.length > 2 ? ' xl' : u.length > 1 ? ' ancha' : '';
    return `<button type="button" class="pz g${i}${tam}" data-g="${i}" data-usos="${esc(JSON.stringify(u.map(x => [x.id, x.titulo])))}" style="--n:${numero}"><small>${++numero}</small><span class="chapa">${logo(n, 40).replace('data-slug', 'data-fijo') || `<b${simbolo(n).length > 2 ? ' class="largo"' : ''}>${simbolo(n)}</b>`}</span><span class="pz-n">${esc(n)}</span></button>`;
  }));
  return `<div class="tp-filtros" role="group" aria-label="Filtrar por área"><button type="button" class="on" data-g="" aria-pressed="true">Todo<b>${new Set(grupos.flatMap(g => g.tecnologias)).size}</b></button>${grupos.map((g, i) => `<button type="button" class="g${i}" data-g="${i}" aria-pressed="false">${icono(g.icono)}${g.titulo}<b>${g.tecnologias.length}</b></button>`).join('')}</div>
  <div class="tp-cuerpo">
    <aside class="tp-det g0" aria-live="polite"><div class="tp-chapa"></div><p class="tp-area"></p><h3></h3><div class="tp-usos"></div></aside>
    <div class="tp-tabla reveal">${piezas.join('')}</div>
  </div>
  <p class="note">Las piezas más grandes son las que más se repiten en los proyectos y casos de esta página.</p>`;
}
