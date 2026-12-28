/* Dibujo isométrico en SVG: convierte coordenadas de plano (x, y, altura) a pantalla */
const NS = 'http://www.w3.org/2000/svg';
const AX = .92, AY = .22, BX = -.42, BY = .62;
export const P = (x, y, z = 0) => [+(x * AX + y * BX).toFixed(1), +(x * AY + y * BY - z).toFixed(1)];

export function s(tag, attrs = {}, ...hijos) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...hijos.filter(Boolean));
  return e;
}
const cara = (clase, ...pts) => s('polygon', { class: clase, points: pts.map(p => p.join()).join(' ') });

/** Bloque con cara superior, frontal y lateral */
export const bloque3d = (clase, x, y, w, h, z, alto) => s('g', { class: clase },
  cara('c-lado', P(x + w, y, z), P(x + w, y + h, z), P(x + w, y + h, z - alto), P(x + w, y, z - alto)),
  cara('c-frente', P(x, y + h, z), P(x + w, y + h, z), P(x + w, y + h, z - alto), P(x, y + h, z - alto)),
  cara('c-techo', P(x, y, z), P(x + w, y, z), P(x + w, y + h, z), P(x, y + h, z)));

/** Elementos acostados sobre el piso */
export const acostado = (x, y, z, ...hijos) => s('g', { transform: `matrix(${AX} ${AY} ${BX} ${BY} ${P(x, y, z).join(' ')})` }, ...hijos);

/** "M10 20H30V40" -> trazo proyectado y su largo */
export function proyectar(trazo, z) {
  let x = 0, y = 0; const pts = [];
  for (const [, c, a, b] of trazo.matchAll(/([MHV])([\d.]+)(?: ([\d.]+))?/g)) {
    if (c === 'M') { x = +a; y = +b; } else if (c === 'H') x = +a; else y = +a;
    pts.push(P(x, y, z));
  }
  const largo = pts.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  return { d: 'M' + pts.map(p => p.join(' ')).join('L'), largo };
}
/** Encuadre: abarca todas las zonas y nodos, con sus iconos y etiquetas */
export function encuadrar(d) {
  const xs = [], ys = [];
  d.zonas.forEach(([, x, y, w, h]) => [P(x, y), P(x + w, y), P(x, y + h, -26), P(x + w, y + h, -26)].forEach(p => { xs.push(p[0]); ys.push(p[1]); }));
  Object.values(d.nodos).forEach(([x, y]) => { const p = P(x, y, 16); xs.push(p[0] - 60, p[0] + 60); ys.push(p[1] - 80, p[1] + 68); });
  const x0 = Math.min(...xs) - 16, y0 = Math.min(...ys) - 12;
  return [x0, y0, Math.max(...xs) + 16 - x0, Math.max(...ys) + 12 - y0];
}
