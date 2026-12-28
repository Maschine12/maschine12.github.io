var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function iniciarEfectos() {
  /* ---------- typing en el kicker ---------- */
  var k = document.querySelector('.kicker');
  if (k && !reduce) {
    var full = k.textContent; k.textContent = ''; k.classList.add('typing'); var n = 0;
    (function t() { k.textContent = full.slice(0, ++n); if (n < full.length) setTimeout(t, 38); else k.classList.remove('typing'); })();
  }

  /* ---------- reveal al hacer scroll + contador ---------- */
  function count(el) {
    var to = parseFloat(el.dataset.count), neg = to < 0, abs = Math.abs(to), t0 = null;
    if (reduce) { el.textContent = (neg ? '−' : '') + abs; return; }
    function step(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1100, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (neg ? '−' : '') + Math.round(abs * e); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (!e.isIntersecting) return; e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(count); io.unobserve(e.target); });
  }, { threshold: .15 }) : null;
  document.querySelectorAll('.reveal').forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 80 + 'ms';
    if (io && !reduce) io.observe(el); else { el.classList.add('in'); el.querySelectorAll('[data-count]').forEach(count); }
  });

  /* ---------- inclinación 3D al pasar el mouse ---------- */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.pcard, .ccard').forEach(function (c) {
      c.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.setProperty('--rx', (-y * 5) + 'deg'); c.style.setProperty('--ry', (x * 6) + 'deg');
        c.style.setProperty('--mx', (x + .5) * 100 + '%'); c.style.setProperty('--my', (y + .5) * 100 + '%'); });
      c.addEventListener('mouseleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  }

  if (reduce) document.querySelectorAll('svg').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
}
