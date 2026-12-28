import { recolor, iconos } from './marca.js';
import { recorrido, detener } from './arquitecturas/index.js';
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function iniciarPanel() {
  /* ---------- panel lateral de detalle ---------- */
  var dw = document.getElementById('drawer'), body = dw && dw.querySelector('.dw-body'), scrim = document.querySelector('.scrim'), last = null;
  function bindTabs(root) {
    root.querySelectorAll('.tabs button').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.t;
        root.querySelectorAll('.tabs button').forEach(function (x) { x.classList.toggle('on', x === b); });
        root.querySelectorAll('.tp').forEach(function (p, j) { p.classList.toggle('on', j === i); });
      });
    });
  }
  function open(card) {
    last = document.activeElement;
    var cover = card.querySelector('.cover'), more = card.querySelector('.more'), h = card.querySelector('h3');
    var link = card.querySelector('.visit');
    body.innerHTML = (cover ? '<div class="dw-cover">' + cover.innerHTML + '</div>' : '') +
      '<h3 id="dw-title">' + h.innerHTML + '</h3>' + more.innerHTML + (link ? '<p><a class="btn primary" target="_blank" rel="noopener" href="' + link.href + '">' + link.textContent + ' ↗</a></p>' : '');
    var rec = recorrido(card.id), tech = body.querySelector('.tech');
    if (rec) { if (tech) tech.before(rec); else body.append(rec); }
    iconos();
    recolor(); bindTabs(body);
    if (reduce) body.querySelectorAll('svg').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
    scrim.hidden = false; dw.classList.add('open'); dw.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock'); dw.querySelector('.dw-close').focus();
    history.replaceState(null, '', '#' + card.id);
  }
  function close() {
    detener();
    dw.classList.remove('open'); dw.setAttribute('aria-hidden', 'true'); scrim.hidden = true;
    document.body.classList.remove('lock'); if (last) last.focus();
    history.replaceState(null, '', location.pathname);
  }
  document.querySelectorAll('.pcard, .ccard').forEach(function (c) {
    c.querySelector('.more-btn').addEventListener('click', function () { open(c); });
    if (c.matches('.pcard')) c.addEventListener('click', function (e) { if (!e.target.closest('a,button') && !String(getSelection())) open(c); });
  });
  if (dw) {
    dw.querySelector('.dw-close').addEventListener('click', close);
    scrim.addEventListener('click', close);
    document.addEventListener('cerrar-panel', function () { if (dw.classList.contains('open')) close(); });
    window.addEventListener('hashchange', function () { var c = document.getElementById(location.hash.slice(1)); if (c && c.matches('.pcard,.ccard')) open(c); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dw.classList.contains('open')) close(); });
    var h = location.hash.slice(1), t = h && document.getElementById(h);
    if (t && (t.classList.contains('pcard') || t.classList.contains('ccard'))) open(t);
  }
}
