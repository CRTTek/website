// Parallax: hero art drifts slower than the page; on the night-sky page the
// star field drifts too and fades as the sky darkens. Off for reduced motion.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.hero');
  var img = hero && hero.querySelector('.hero-art img');
  var stars = document.querySelector('.sky-stars');
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY;
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (stars) {
      stars.style.backgroundPosition = '0 ' + (reduce ? 0 : -(y * 0.25)).toFixed(1) + 'px';
      stars.style.opacity = (1 - 0.8 * Math.min(1, y / max)).toFixed(3);
    }
    if (img && !reduce && y <= hero.offsetTop + hero.offsetHeight) {
      img.style.transform = 'translate3d(0,' + (y * 0.6).toFixed(1) + 'px,0)';
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  if (img && !reduce) img.style.willChange = 'transform';
  update();
})();
