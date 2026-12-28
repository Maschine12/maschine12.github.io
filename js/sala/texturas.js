/* Texturas dibujadas en código: no hay que descargar imágenes */
import * as THREE from 'three';

function lienzo(w, h, dibujar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; dibujar(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export const texturaRack = nombre => lienzo(512, 1075, (x, w, a) => {
  x.fillStyle = '#0b0c0f'; x.fillRect(0, 0, w, a);
  x.fillStyle = '#ff6a35'; x.font = '700 34px "JetBrains Mono", monospace'; x.fillText(nombre, 34, 68);
  x.fillStyle = '#30343d'; for (let y = 14; y < a; y += 28) { x.fillRect(8, y, 8, 8); x.fillRect(w - 16, y, 8, 8); }
  for (let n = 0; n < 8; n++) {
    const y = 112 + n * 112.6, g = x.createLinearGradient(0, y, 0, y + 102);
    g.addColorStop(0, '#3b404b'); g.addColorStop(.08, '#262a32'); g.addColorStop(1, '#181a20');
    x.fillStyle = g; x.fillRect(24, y, w - 48, 102);
    x.strokeStyle = '#4b515e'; x.lineWidth = 2; x.strokeRect(24, y, w - 48, 102);
    if (n % 4 === 3) { x.fillStyle = '#0a0b0d'; for (let i = 0; i < 26; i++) for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(46 + i * 12, y + 16 + j * 12, 3.6, 0, 7); x.fill(); } }
    else for (let i = 0; i < 6; i++) { // bahías de disco
      x.fillStyle = '#0f1114'; x.fillRect(38 + i * 52, y + 12, 46, 78); x.fillStyle = '#343944'; x.fillRect(42 + i * 52, y + 16, 38, 56);
      x.fillStyle = '#0a0b0d'; for (let j = 0; j < 5; j++) x.fillRect(47 + i * 52, y + 22 + j * 9, 28, 4);
      x.fillStyle = '#6b7280'; x.fillRect(42 + i * 52, y + 77, 38, 7);
    }
  }
});
export const texturaPiso = () => { const t = lienzo(256, 256, (x, w) => { x.fillStyle = '#1d2029'; x.fillRect(0, 0, w, w); x.strokeStyle = '#3d4454'; x.lineWidth = 5; x.strokeRect(0, 0, w, w); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(32, 22); return t; };
export const texturaBrillo = () => lienzo(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });

/** Logo oficial (Simple Icons) convertido en textura, con color de fondo o sin él */
export async function texturaLogo(slug, color, fondo) {
  const svg = (await (await fetch(`https://cdn.simpleicons.org/${slug}/${color}`)).text()).replace('<svg ', '<svg width="256" height="256" ');
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })), i = new Image();
  i.src = url; await i.decode();
  const t = lienzo(256, 256, x => { if (fondo) { x.fillStyle = fondo; x.fillRect(0, 0, 256, 256); x.drawImage(i, 52, 52, 152, 152); } else x.drawImage(i, 0, 0, 256, 256); });
  URL.revokeObjectURL(url); return t;
}
