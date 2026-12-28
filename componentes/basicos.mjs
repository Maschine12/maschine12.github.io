/* Piezas pequeñas que usan todas las secciones */
import { leer } from '../herramientas/leer.mjs';
const LOGOS = leer('contenido/tecnologias.json');

export const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export const icono = n => `<i data-lucide="${n}"></i>`;
export const caja = n => `<span class="ico">${icono(n)}</span>`;

export function logo(nombre, lado) {
  const l = LOGOS[nombre];
  if (!l) return '';
  const src = l.startsWith('http') ? `src="${l}"` : `data-slug="${l}" src="https://cdn.simpleicons.org/${l}"`;
  return `<img ${src} alt="${esc(nombre)}" title="${esc(nombre)}" width="${lado}" height="${lado}" loading="lazy" onerror="this.remove()">`;
}
export const filaLogos = lista => `<div class="logos">${lista.map(n => `<span class="lg" data-tip="${esc(n)}">${logo(n, 22)}</span>`).join('')}</div>`;
export const etiquetas = lista => `<ul class="tech">${lista.map(n => `<li>${logo(n, 18)}${esc(n)}</li>`).join('')}</ul>`;

export function enlaceBoton({ texto, url, principal, descarga }) {
  const externo = /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : '';
  return `<a class="btn${principal ? ' primary' : ''}" href="${esc(url)}"${descarga ? ' download' : externo}>${esc(texto)}</a>`;
}
export const botones = lista => `<div class="cta">\n    ${lista.map(enlaceBoton).join('\n    ')}\n  </div>`;
export const verMas = texto => `<button class="more-btn" type="button">${texto}${icono('arrow-right')}</button>`;

/** Botones que llevan de una tarjeta a su simulación o a su diagrama */
export function accesos({ simulacion, diagrama }) {
  const b = [];
  if (simulacion) b.push(`<button class="probar" type="button" data-probar="${simulacion}">Probar la simulación</button>`);
  if (diagrama) b.push(`<button class="probar sec" type="button" data-diagrama="${diagrama}">Ver la arquitectura</button>`);
  return b.length ? `<p class="accesos">${b.join(' ')}</p>` : '';
}

let numero = 0;
export const reiniciarNumeros = () => { numero = 0; };
export const seccion = (id, titulo, cuerpo, clase = '') => `<section id="${id}"${clase ? ` class="${clase}"` : ''}>
  <h2 class="reveal"><span class="num">${String(++numero).padStart(2, '0')}</span>${titulo}</h2>
  ${cuerpo}
</section>`;
