// Hero background drifts slower than the page (parallax). Off for reduced-motion users.
(function () {
  var img = document.querySelector('.hero-art img');
  if (!img || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hero = img.closest('.hero'), ticking = false;
  img.style.willChange = 'transform';
  function update() {
    ticking = false;
    var y = window.scrollY;
    if (y > hero.offsetTop + hero.offsetHeight) return;
    img.style.transform = 'translate3d(0,' + (y * 0.45).toFixed(1) + 'px,0)';
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
