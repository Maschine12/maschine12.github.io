/* Sala de servidores 3D: carga la escena solo cuando está cerca de la pantalla */
import { h, quieto } from '../simulaciones/util.js';

const NOMBRES = ['Proxmox 1', 'Proxmox 2', 'Proxmox 3'];

export function iniciar() {
  const sala = document.getElementById('sala');
  if (!sala) return;
  const lienzo = sala.querySelector('.sala-lienzo'), estado = sala.querySelector('.sala-estado'), controles = sala.querySelector('.sala-botones');
  const vivos = [true, true, true];
  let escena = null;

  const botones = NOMBRES.map((n, i) => h('button', { type: 'button', onclick: () => alternar(i) }, h('span.led'), h('span.txt', {}, n)));
  controles.append(...botones);

  function alternar(i) {
    vivos[i] = !vivos[i];
    const n = vivos.filter(Boolean).length, caido = NOMBRES[vivos.indexOf(false)];
    botones.forEach((b, k) => { b.classList.toggle('off', !vivos[k]); b.setAttribute('aria-pressed', !vivos[k]); });
    estado.textContent = n === 3 ? 'Los tres servidores están en línea y los servicios se reparten entre ellos.'
      : n === 2 ? `${caido} está apagado. Sus servicios pasaron a los otros dos y todo sigue funcionando.`
      : 'Sin mayoría no hay quórum: el clúster se detiene. Enciende un servidor para recuperarlo.';
    estado.classList.toggle('mal', n < 2);
    escena?.cambiar([...vivos]);
  }

  new IntersectionObserver(async ([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    try {
      const { crearEscena } = await import('./escena.js');
      escena = await crearEscena(lienzo, { alternar, quieto });
      escena.cambiar([...vivos]);
      sala.classList.add('lista');
    } catch (err) { console.error(err); sala.classList.add('sin3d'); }
  }, { rootMargin: '500px' }).observe(sala);
}
