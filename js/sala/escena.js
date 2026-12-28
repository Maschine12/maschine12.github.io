import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { texturaRack, texturaLogo, texturaPiso, texturaBrillo } from './texturas.js';

const NARANJA = 0xf25623, AZUL = 0x326ce5;
const LOGOS = [['go', '00ADD8'], ['nextdotjs', '111111'], ['postgresql', '4169E1'], ['redis', 'FF4438'], ['apachekafka', '231F20'], ['prometheus', 'E6522C'],
  ['grafana', 'F46800'], ['argo', 'EF7B4D'], ['minio', 'E8476A'], ['traefikproxy', '24A1C1'], ['docker', '2496ED'], ['openid', 'F78C40']];
const X = [-3.5, 0, 3.5], ALTO = 4.2, NUCLEO = new THREE.Vector3(0, 1.15, 3.6);

export async function crearEscena(caja, { alternar, quieto }) {
  const render = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  render.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  render.toneMapping = THREE.ACESFilmicToneMapping;
  caja.append(render.domElement);
  const esc = new THREE.Scene(); esc.background = new THREE.Color(0x0d0e12); esc.fog = new THREE.Fog(0x0d0e12, 13, 27);
  const cam = new THREE.PerspectiveCamera(36, 1, .1, 60);

  esc.add(new THREE.HemisphereLight(0xb8c8ee, 0x3a2a20, 2.4));
  const foco = new THREE.DirectionalLight(0xffffff, 2.6); foco.position.set(4, 9, 8); esc.add(foco);
  const calido = new THREE.PointLight(NARANJA, 160, 20); calido.position.set(-7, 4, 2); esc.add(calido);
  const frio = new THREE.PointLight(AZUL, 190, 20); frio.position.set(7, 4, 2); esc.add(frio);

  const piso = new THREE.Mesh(new THREE.PlaneGeometry(44, 30), new THREE.MeshStandardMaterial({ map: texturaPiso(), roughness: .55, metalness: .3 }));
  piso.rotation.x = -Math.PI / 2; esc.add(piso);

  /* ---- racks ---- */
  const brillo = texturaBrillo(), tocables = [];
  const chapa = new THREE.MeshStandardMaterial({ color: 0x4a505e, roughness: .5, metalness: .15 });
  const racks = X.map((x, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, 0); g.rotation.y = -x * .055;
    const cara = texturaRack(`PROXMOX ${i + 1}`), frente = new THREE.MeshStandardMaterial({ map: cara, emissiveMap: cara, emissive: 0xffffff, emissiveIntensity: .9, roughness: .5 });
    const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(2, ALTO, 1.7), [chapa, chapa, chapa, chapa, frente, chapa]);
    cuerpo.position.y = ALTO / 2 + .08; cuerpo.userData.rack = i; tocables.push(cuerpo);
    const borde = new THREE.MeshBasicMaterial({ color: NARANJA });
    [-1.02, 1.02].forEach(bx => { const b = new THREE.Mesh(new THREE.BoxGeometry(.035, ALTO, .035), borde); b.position.set(bx, ALTO / 2 + .08, .86); g.add(b); });
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: brillo, color: NARANJA, blending: THREE.AdditiveBlending, transparent: true, opacity: .32, depthWrite: false }));
    halo.scale.set(5.6, 3, 1); halo.position.set(0, .2, .9);
    // luces de actividad: 8 equipos con 12 luces cada uno
    const leds = new THREE.InstancedMesh(new THREE.PlaneGeometry(.045, .045), new THREE.MeshBasicMaterial({ toneMapped: false }), 96);
    const m = new THREE.Matrix4();
    for (let n = 0; n < 96; n++) { m.makeTranslation(.42 + (n % 6) * .075, ALTO - .52 - Math.floor(n / 12) * .44 - (Math.floor(n / 6) % 2) * .09, .862); leds.setMatrixAt(n, m); leds.setColorAt(n, new THREE.Color(0x3fb950)); }
    g.add(cuerpo, halo, leds); esc.add(g);
    return { g, frente, borde, halo, leds, luz: 1 };
  });

  /* ---- núcleo: anillos con el logo de Kubernetes ---- */
  const nucleo = new THREE.Group(); nucleo.position.copy(NUCLEO); esc.add(nucleo);
  const matAro = new THREE.MeshBasicMaterial({ color: AZUL, transparent: true, opacity: .9 });
  const aros = [1.02, 1.22].map((r, i) => { const a = new THREE.Mesh(new THREE.TorusGeometry(r, .016, 8, 90), matAro); a.rotation.x = Math.PI / 2 + (i ? .28 : 0); nucleo.add(a); return a; });
  const timon = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })); timon.scale.setScalar(1.15); nucleo.add(timon);
  const haloN = new THREE.Sprite(new THREE.SpriteMaterial({ map: brillo, color: AZUL, blending: THREE.AdditiveBlending, transparent: true, opacity: .55, depthWrite: false })); haloN.scale.setScalar(3.6); nucleo.add(haloN);
  texturaLogo('kubernetes', '5B8DFF', false).then(t => { timon.material.map = t; timon.material.needsUpdate = true; });

  /* ---- cables con datos ---- */
  const cables = X.map(x => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x, .1, .95), new THREE.Vector3(x * .95, .06, 1.9), new THREE.Vector3(x * .35, .06, 3), new THREE.Vector3(0, .1, 3.6)]);
    const mat = new THREE.MeshBasicMaterial({ color: 0x3a4a6e });
    esc.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, .025, 6), mat));
    const datos = Array.from({ length: 5 }, (_, k) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brillo, color: k % 2 ? NARANJA : 0x7fb0ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.scale.setScalar(.34); s.userData.f = k / 5; esc.add(s); return s; });
    return { c, mat, datos };
  });

  /* ---- servicios: cubos con logos ---- */
  const geo = new RoundedBoxGeometry(.76, .76, .76, 4, .12);
  const cubos = LOGOS.map(([slug, color], i) => {
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .4 });
    texturaLogo(slug, color, '#ffffff').then(t => { mat.map = t; mat.emissiveMap = t; mat.emissive.set(0xffffff); mat.emissiveIntensity = .12; mat.needsUpdate = true; });
    const c = new THREE.Mesh(geo, mat); esc.add(c);
    return { c, mat, casa: i % 3, rack: i % 3, de: new THREE.Vector3(), a: new THREE.Vector3(), t: 1, espera: 0, fase: i * 1.7 };
  });
  function ubicar() {
    const por = [[], [], []]; cubos.forEach(q => por[q.rack].push(q));
    por.forEach((l, r) => l.forEach((q, k) => {
      const col = l.length > 4 ? 3 : 2, fila = Math.floor(k / col), n = Math.min(col, l.length - fila * col);
      const p = new THREE.Vector3(X[r] + ((k % col) - (n - 1) / 2) * 1.02, ALTO + .8 + fila * 1.02, .35);
      if (p.distanceTo(q.a) > .01) { q.de.copy(q.c.position); q.a.copy(p); q.t = quieto ? 1 : 0; q.espera = k * .09; }
    }));
  }
  ubicar(); cubos.forEach(q => { q.t = 1; q.c.position.copy(q.a); });

  let vivos = [true, true, true], quorum = true;
  function cambiar(v) {
    vivos = v; quorum = v.filter(Boolean).length > 1;
    if (quorum) {
      const cuenta = [0, 0, 0];
      cubos.forEach(q => { q.rack = v[q.casa] ? q.casa : -1; if (q.rack >= 0) cuenta[q.rack]++; });
      cubos.filter(q => q.rack < 0).forEach(q => { const d = [0, 1, 2].filter(r => v[r]).sort((a, b) => cuenta[a] - cuenta[b])[0]; q.rack = d; cuenta[d]++; });
      ubicar();
    }
    if (quieto) pintar(performance.now());
  }

  /* ---- ratón y toque ---- */
  const raton = new THREE.Vector2(), suave = new THREE.Vector2(), rayo = new THREE.Raycaster();
  const apuntar = e => { const r = render.domElement.getBoundingClientRect(); return new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); };
  const tocado = e => { rayo.setFromCamera(apuntar(e), cam); return rayo.intersectObjects(tocables)[0]?.object.userData.rack; };
  let encima = null;
  render.domElement.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') raton.copy(apuntar(e)); encima = tocado(e) ?? null; render.domElement.style.cursor = encima === null ? '' : 'pointer'; });
  render.domElement.addEventListener('pointerleave', () => { raton.set(0, 0); encima = null; });
  render.domElement.addEventListener('click', e => { const r = tocado(e); if (r !== undefined) alternar(r); });

  function medir() {
    const a = caja.clientWidth, b = caja.clientHeight; render.setSize(a, b, false); cam.aspect = a / b;
    cam.updateProjectionMatrix(); if (quieto) pintar(performance.now());
  }

  /* ---- animación ---- */
  const verde = new THREE.Color(0x3fd968), ambar = new THREE.Color(0xffa02e), nada = new THREE.Color(0x16181d), rojo = new THREE.Color(0xff3b30);
  const p = new THREE.Vector3(); let antes = 0, parpadeo = 0;
  function pintar(ms) {
    const s = ms / 1000, dt = Math.min(s - antes, .05); antes = s;
    const r = caja.getBoundingClientRect(), avance = THREE.MathUtils.clamp(1 - (r.top + r.height / 2) / innerHeight, -.3, 1.3);
    suave.lerp(raton, quieto ? 0 : .05);
    const lejos = Math.max(13.8, 15.2 / cam.aspect + 2);
    cam.position.set(suave.x * 2.6 + (quieto ? 0 : Math.sin(s * .16) * .7), 5.6 - avance * 2.6 + suave.y * .9, lejos + 1.2 - avance * 1.6);
    esc.fog.near = lejos; esc.fog.far = lejos + 14;
    cam.lookAt(0, 3.1, .6);

    const parpadea = s - parpadeo > .09; if (parpadea) parpadeo = s;
    racks.forEach((k, i) => {
      k.luz += ((vivos[i] ? (encima === i ? 1.35 : 1) : .12) - k.luz) * (quieto ? 1 : .09);
      k.frente.color.setScalar(k.luz); k.frente.emissiveIntensity = .9 * k.luz; k.halo.material.opacity = .32 * k.luz;
      k.borde.color.set(vivos[i] ? NARANJA : 0x5a1512);
      if (parpadea) {
        for (let n = 0; n < 96; n++) k.leds.setColorAt(n, !vivos[i] ? (n % 12 ? nada : rojo) : !quorum ? (n % 12 ? nada : ambar) : Math.random() < .72 ? (n % 6 === 5 ? ambar : verde) : nada);
        k.leds.instanceColor.needsUpdate = true;
      }
    });
    cables.forEach((k, i) => {
      const on = vivos[i] && quorum; k.mat.color.set(on ? 0x3a4a6e : 0x1c1f26);
      k.datos.forEach(d => { d.visible = on; k.c.getPointAt((s * .3 + d.userData.f) % 1, d.position); });
    });
    matAro.color.set(quorum ? AZUL : 0xff3b30); haloN.material.color.set(quorum ? AZUL : 0xff3b30);
    if (!quieto && quorum) { aros[0].rotation.z += dt * .5; aros[1].rotation.y += dt * .7; }
    nucleo.position.y = NUCLEO.y + (quieto ? 0 : Math.sin(s * 1.3) * .06);

    cubos.forEach(q => {
      if (q.t < 1) {
        if (q.espera > 0) q.espera -= dt; else q.t = Math.min(1, q.t + dt / 1.25);
        const e = q.t < .5 ? 4 * q.t ** 3 : 1 - (-2 * q.t + 2) ** 3 / 2;
        p.lerpVectors(q.de, q.a, e); p.y += Math.sin(e * Math.PI) * 1.1; p.z += Math.sin(e * Math.PI) * 1.7;
        q.c.position.copy(p); q.c.rotation.x = e * Math.PI * 2;
      } else if (quorum) { q.c.position.copy(q.a); q.c.position.y += quieto ? 0 : Math.sin(s * 1.1 + q.fase) * .07; q.c.rotation.x = 0; }
      if (quorum && !quieto) q.c.rotation.y = Math.sin(s * .55 + q.fase) * .6;
      q.mat.color.setScalar(quorum ? .5 : .12); q.mat.emissiveIntensity = quorum ? .12 : .02;
    });
    render.render(esc, cam);
  }
  new ResizeObserver(medir).observe(caja); medir();
  if (quieto) setTimeout(() => pintar(performance.now()), 1500);
  else {
    let visible = false;
    const mirar = () => render.setAnimationLoop(visible && !document.hidden ? pintar : null);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; mirar(); }).observe(caja);
    document.addEventListener('visibilitychange', mirar);
  }
  return { cambiar };
}
