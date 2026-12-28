export const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const espera = ms => new Promise(r => setTimeout(r, quieto ? 0 : ms));

/** Crea un elemento: h('button.clase', {onclick}, 'texto', hijo) */
export function h(sel, props = {}, ...hijos) {
  const [tag, ...cls] = sel.split('.');
  const e = document.createElement(tag || 'div');
  if (cls.length) e.className = cls.join(' ');
  for (const [k, v] of Object.entries(props)) {
    if (k in e) e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...hijos.flat().filter(x => x != null));
  return e;
}

/** Mueve elementos animando desde su posición anterior (FLIP). */
export function mover(items, cambio) {
  const antes = new Map(items.map(i => [i, i.getBoundingClientRect()]));
  cambio();
  if (quieto) return;
  items.forEach((i, n) => {
    const a = antes.get(i), b = i.getBoundingClientRect();
    const dx = a.left - b.left, dy = a.top - b.top;
    if (!a.width || !b.width || (!dx && !dy)) return;
    i.animate([{ transform: `translate(${dx}px,${dy}px)`, zIndex: 3 }, { transform: 'none', zIndex: 3 }],
      { duration: 600, delay: n * 25, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
  });
}

export const boton = (texto, onclick, extra = '') => h('button.sb' + extra, { type: 'button', onclick }, texto);
export const estado = () => h('p.sest', { role: 'status' });
export function decir(el, texto, tipo = '') { el.textContent = texto; el.className = 'sest ' + tipo; }
export const interruptor = (texto, activo, onchange) => {
  const i = h('input', { type: 'checkbox', checked: activo, onchange: () => onchange(i.checked) });
  return h('label.sw', {}, i, h('span.sw-p'), h('span', {}, texto));
};
