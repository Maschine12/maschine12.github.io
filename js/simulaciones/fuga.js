import { h, estado, decir, boton, interruptor } from './util.js';

const BASE = 44, TOPE = 2300, MB = .139, N = 90;

export default function (raiz, visible) {
  let arreglado = false, ritmo = 6, huerfanas = 0, saturado = false;
  const serie = [];
  const est = estado(), ram = h('strong'), gor = h('strong');
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 600 200'); svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Memoria usada en el tiempo');
  svg.innerHTML = '<line x1="0" x2="600" y1="12" y2="12" class="tope"/><path class="area"/><path class="lin"/>';
  const area = svg.querySelector('.area'), lin = svg.querySelector('.lin');
  const rango = h('input', { type: 'range', min: 1, max: 12, value: 6, oninput: () => { ritmo = +rango.value; } });

  function pintar() {
    const mem = Math.min(TOPE, BASE + huerfanas * MB);
    ram.textContent = mem >= 1000 ? (mem / 1000).toFixed(1).replace('.', ',') + ' GB' : Math.round(mem) + ' MB';
    gor.textContent = String(Math.round(huerfanas)).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
    if (!serie.length) return;
    const pts = serie.map((v, i) => `${(i / (N - 1) * 600).toFixed(1)} ${(196 - v / TOPE * 184).toFixed(1)}`);
    lin.setAttribute('d', 'M' + pts.join('L'));
    area.setAttribute('d', `M0 200L${pts.join('L')}L${((serie.length - 1) / (N - 1) * 600).toFixed(1)} 200Z`);
    svg.classList.toggle('bien', arreglado);
  }
  function paso() {
    if (!visible() || saturado) return;
    if (arreglado) huerfanas *= .8; else huerfanas += ritmo * 38 * (.7 + Math.random() * .6);
    const mem = BASE + huerfanas * MB;
    serie.push(Math.min(TOPE, mem)); if (serie.length > N) serie.shift();
    if (mem >= TOPE) { saturado = true; decir(est, 'Memoria llena: el servidor queda saturado. Activa la corrección.', 'mal'); }
    pintar();
  }
  const sw = interruptor('Aplicar la corrección', false, v => {
    arreglado = v; saturado = false;
    decir(est, v ? 'Ahora cada conexión que se cierra libera su goroutine y la memoria baja.' : 'Sin la corrección: cada conexión que se cierra deja una goroutine viva.', v ? 'bien' : 'aviso');
  });
  raiz.append(
    h('div.medidas', {}, h('div', {}, ram, h('span', {}, 'memoria')), h('div', {}, gor, h('span', {}, 'goroutines huérfanas'))),
    h('div.graf', {}, svg, h('span.tope-t', {}, 'Límite: 2,3 GB')),
    h('div.sact', {}, sw, h('label.rango', {}, 'Conexiones que se abren y cierran', rango),
      boton('Reiniciar', () => { huerfanas = 0; serie.length = 0; saturado = false; pintar(); lin.setAttribute('d', ''); area.setAttribute('d', ''); decir(est, 'Desde cero.'); }, '.sec')),
    est);
  decir(est, 'Sin la corrección: cada conexión que se cierra deja una goroutine viva.', 'aviso');
  pintar(); setInterval(paso, 160);
}
