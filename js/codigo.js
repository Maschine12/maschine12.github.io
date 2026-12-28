/* Bloques de código y terminal con resaltado mínimo, sin librerías */
import { h } from './simulaciones/util.js';

const CLAVES = 'func return for select case go defer if else nil range package type struct var const err ctx ' +
  'SELECT FROM WHERE INSERT INTO VALUES ON CONFLICT DO NOTHING CREATE UNIQUE INDEX BEGIN COMMIT ROLLBACK UPDATE SET FOR AND NOT NULL ' +
  'apiVersion kind metadata name spec selector matchLabels minAvailable set then fi trap echo exit';
const RE = new RegExp(`(//.*|#.*|--\\s.*)|("[^"]*"|'[^']*'|\`[^\`]*\`)|\\b(${CLAVES.split(' ').join('|')})\\b|\\b(\\d+)\\b`, 'g');

export function resaltar(texto) {
  const out = []; let i = 0;
  for (const m of texto.matchAll(RE)) {
    out.push(texto.slice(i, m.index), h('span.' + (m[1] ? 'c-com' : m[2] ? 'c-str' : m[3] ? 'c-cla' : 'c-num'), {}, m[0]));
    i = m.index + m[0].length;
  }
  out.push(texto.slice(i));
  return out;
}

export function bloque(titulo, texto) {
  return h('figure.cod', {}, h('figcaption', {}, titulo), h('pre', { tabIndex: 0 }, h('code', {}, resaltar(texto.trim()))));
}

/** Terminal: escribir([[clase, texto], ...]) reemplaza su contenido */
export function terminal(titulo) {
  const code = h('code');
  const nodo = h('figure.cod.term', {}, h('figcaption', {}, titulo), h('pre', { tabIndex: 0 }, code));
  return { nodo, escribir: lineas => code.replaceChildren(...lineas.map(([c, t]) => h('span' + (c ? '.' + c : ''), {}, t + '\n'))) };
}
