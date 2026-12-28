/* Cubo de tecnologías de la portada. Si no hay WebGL quedan los logos flotantes */
import { quieto } from '../simulaciones/util.js';

export function iniciar() {
  const caja = document.getElementById('cubo');
  if (!caja) return;
  const cargar = async () => {
    try { await (await import('./cubo.js')).crearCubo(caja, quieto); caja.classList.add('listo'); }
    catch (e) { console.error(e); }
  };
  if (document.readyState === 'complete') cargar(); else addEventListener('load', cargar, { once: true });
}
