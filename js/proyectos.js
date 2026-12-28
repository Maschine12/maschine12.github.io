var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function iniciarFiltros() {
  /* ---------- filtros de proyectos ---------- */
  var cards = [].slice.call(document.querySelectorAll('.pcard'));
  document.querySelectorAll('.filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.filters button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.dataset.f;
      document.querySelector('.pgrid').classList.toggle('filtrado', f !== 'all');
      cards.forEach(function (c) {
        var show = f === 'all' || c.dataset.cat.split(' ').indexOf(f) > -1;
        if (show) { c.hidden = false; requestAnimationFrame(function () { c.classList.remove('out'); }); }
        else { c.classList.add('out'); setTimeout(function () { if (c.classList.contains('out')) c.hidden = true; }, reduce ? 0 : 220); }
      });
    });
  });
}
