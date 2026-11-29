// Hero layers drift slower than the page (parallax). Off for reduced-motion users.
(function () {
  var hero = document.querySelector('.hero');
  var img = hero && hero.querySelector('.hero-art img');
  if (!img || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var layers = [[img, 0.6]];
  hero.querySelectorAll('[data-speed]').forEach(function (el) { layers.push([el, parseFloat(el.dataset.speed)]); });
  layers.forEach(function (l) { l[0].style.willChange = 'transform'; });
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY;
    if (y > hero.offsetTop + hero.offsetHeight) return;
    layers.forEach(function (l) { l[0].style.transform = 'translate3d(0,' + (y * l[1]).toFixed(1) + 'px,0)'; });
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
