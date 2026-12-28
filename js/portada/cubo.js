import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { texturaLogo } from '../sala/texturas.js';

const BLANCO = '#ffffff', NEGRO = '#17181c', NARANJA = '#f25623';
/* logo, color del logo, color de la pieza */
const PIEZAS = [['go', '00ADD8', BLANCO], ['kubernetes', 'FFFFFF', NEGRO], ['postgresql', '4169E1', BLANCO], ['nextdotjs', 'FFFFFF', NEGRO], ['flutter', '02569B', BLANCO], ['docker', 'FFFFFF', NARANJA],
  ['rust', '111111', BLANCO], ['proxmox', 'E57000', NEGRO], ['python', '3776AB', BLANCO], ['grafana', 'FFFFFF', NARANJA], ['typescript', '3178C6', BLANCO], ['apachekafka', 'FFFFFF', NEGRO],
  ['react', '61DAFB', NEGRO], ['redis', 'FF4438', BLANCO], ['prometheus', 'E6522C', BLANCO], ['linux', '111111', BLANCO], ['argo', 'EF7B4D', NEGRO], ['git', 'FFFFFF', NARANJA]];
const PASO = 1.04, EJES = ['x', 'y', 'z'];

export async function crearCubo(caja, quieto) {
  const render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  render.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const esc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 50); cam.position.z = 12.2;
  esc.add(new THREE.HemisphereLight(0xffffff, 0xd9a58c, 2.1));
  const sol = new THREE.DirectionalLight(0xffffff, 2.2); sol.position.set(-3, 5, 7); esc.add(sol);

  const mats = await Promise.all(PIEZAS.map(async ([slug, color, fondo]) => Object.assign(new THREE.MeshStandardMaterial({ map: await texturaLogo(slug, color, fondo), roughness: .42 }), { fondo })));
  const tonos = [BLANCO, NEGRO, NARANJA].map(f => mats.filter(m => m.fondo === f)), orden = [0, 1, 0, 2, 0, 1, 0, 0, 2];
  const geo = new RoundedBoxGeometry(1, 1, 1, 4, .11), grupo = new THREE.Group(), pivote = new THREE.Group(), piezas = [];
  grupo.rotation.set(.5, -.62, 0); grupo.add(pivote); esc.add(grupo);
  let n = 0;
  const caras = i => { const t = tonos[orden[(i * 4 + Math.floor(i / 9)) % 9]]; return [0, 2, 4, 1, 3, 5].map(k => t[(i * 2 + k) % t.length]); };
  for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) {
    if (!x && !y && !z) continue;
    const m = new THREE.Mesh(geo, caras(n++));
    m.userData.p = new THREE.Vector3(x, y, z); grupo.add(m); piezas.push(m);
  }

  let abierto = 0, meta = 0, giro = null, pausa = 1.2, vx = 0, vy = 0, antes = 0;
  const colocar = () => piezas.forEach(m => m.position.copy(m.userData.p).multiplyScalar(PASO + abierto));
  function empezarGiro() {
    const eje = EJES[Math.floor(Math.random() * 3)], capa = Math.floor(Math.random() * 3) - 1;
    const parte = piezas.filter(m => m.userData.p[eje] === capa);
    pivote.rotation.set(0, 0, 0); parte.forEach(m => pivote.add(m));
    giro = { eje, parte, t: 0, signo: Math.random() < .5 ? -1 : 1 };
  }
  function terminarGiro() {
    pivote.rotation[giro.eje] = giro.signo * Math.PI / 2; pivote.updateMatrixWorld(true);
    giro.parte.forEach(m => { grupo.attach(m); m.userData.p.copy(m.position).divideScalar(PASO + abierto).round(); });
    giro = null; pausa = .7;
  }
  function pintar(ms) {
    const s = ms / 1000, dt = Math.min(s - antes, .05); antes = s;
    abierto += (meta - abierto) * Math.min(1, dt * 6);
    if (giro) {
      giro.t = Math.min(1, giro.t + dt / .75);
      const e = giro.t * giro.t * (3 - 2 * giro.t);
      pivote.rotation[giro.eje] = giro.signo * e * Math.PI / 2;
      colocar(); if (giro.t === 1) terminarGiro();
    } else { colocar(); if (!quieto && (pausa -= dt) < 0) empezarGiro(); }
    if (!quieto) {
      if (!arrastre) { vx *= .95; vy *= .95; grupo.rotation.x += (.5 + Math.sin(s * .5) * .12 - grupo.rotation.x) * dt * .8; }
      grupo.rotation.y += dt * .22 + (arrastre ? 0 : vy); if (!arrastre) grupo.rotation.x += vx;
      grupo.position.y = Math.sin(s * .9) * .1;
    }
    render.render(esc, cam);
  }

  /* arrastrar para girar, clic para desarmar */
  let arrastre = null; const c = render.domElement;
  c.addEventListener('pointerdown', e => { arrastre = { x: e.clientX, y: e.clientY, total: 0 }; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => {
    if (!arrastre) return;
    const dx = e.clientX - arrastre.x, dy = e.clientY - arrastre.y;
    arrastre = { x: e.clientX, y: e.clientY, total: arrastre.total + Math.abs(dx) + Math.abs(dy) };
    vy = dx * .007; vx = dy * .007; grupo.rotation.y += vy; grupo.rotation.x = THREE.MathUtils.clamp(grupo.rotation.x + vx, -1.2, 1.4);
    if (quieto) pintar(performance.now());
  });
  c.addEventListener('pointerup', () => {
    if (arrastre?.total < 6) { meta = meta ? 0 : .42; if (quieto) { abierto = meta; pintar(performance.now()); } }
    arrastre = null;
  });
  c.addEventListener('pointercancel', () => { arrastre = null; });

  const medir = () => { const w = caja.clientWidth, a = caja.clientHeight; render.setSize(w, a, false); cam.aspect = w / a; cam.updateProjectionMatrix(); pintar(performance.now()); };
  caja.append(c); new ResizeObserver(medir).observe(caja); medir();
  if (quieto) return;
  let visible = false;
  const mirar = () => render.setAnimationLoop(visible && !document.hidden ? pintar : null);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; mirar(); }).observe(caja);
  document.addEventListener('visibilitychange', mirar);
}
