(function () {
  'use strict';

  /* 首页英雄区：8 屏幻灯 + 缩略图 */
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = [].slice.call(hero.querySelectorAll('.hslide'));
    var thumbs = [].slice.call(hero.querySelectorAll('.thumbs button'));
    var cnt = hero.querySelector('.cnt b');
    var i = 0, timer = null, DUR = 6200;

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      thumbs.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      if (cnt) cnt.textContent = String(i + 1).padStart(2, '0');
      if (thumbs[i] && thumbs[i].scrollIntoView) {
        var box = thumbs[i].parentNode;
        if (box.scrollWidth > box.clientWidth) {
          box.scrollTo({ left: thumbs[i].offsetLeft - 8, behavior: 'smooth' });
        }
      }
    }
    function play() { stop(); timer = setInterval(function () { go(i + 1); }, DUR); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    thumbs.forEach(function (b, k) {
      b.addEventListener('click', function () { go(k); play(); });
    });
    var pv = hero.querySelector('.prev'), nx = hero.querySelector('.next');
    if (pv) pv.addEventListener('click', function () { go(i - 1); play(); });
    if (nx) nx.addEventListener('click', function () { go(i + 1); play(); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : play(); });

    /* 手势 */
    var sx = 0;
    hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; stop(); }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      var d = e.changedTouches[0].clientX - sx;
      if (Math.abs(d) > 46) go(i + (d < 0 ? 1 : -1));
      play();
    }, { passive: true });

    play();
  }

  /* 栏目页头幻灯 */
  var ph = document.querySelector('.phead');
  if (ph) {
    var sw = [].slice.call(ph.querySelectorAll('.sw .slide'));
    var dots = [].slice.call(ph.querySelectorAll('.pdots i'));
    if (sw.length > 1) {
      var j = 0, t2 = setInterval(next, 5600);
      function show(n) {
        j = (n + sw.length) % sw.length;
        sw.forEach(function (s, k) { s.classList.toggle('on', k === j); });
        dots.forEach(function (d, k) { d.classList.toggle('on', k === j); });
      }
      function next() { show(j + 1); }
      dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); }); });
      var pp = ph.querySelector('.pPrev'), pn = ph.querySelector('.pNext');
      if (pp) pp.addEventListener('click', function () { show(j - 1); });
      if (pn) pn.addEventListener('click', function () { show(j + 1); });
      ph.addEventListener('mouseenter', function () { clearInterval(t2); });
      ph.addEventListener('mouseleave', function () { clearInterval(t2); t2 = setInterval(next, 5600); });
    }
  }

  /* 看图 */
  var lb = document.getElementById('lb');
  if (lb) {
    var im = lb.querySelector('img');
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.tagName === 'IMG' && t.closest('.gal figure, .post .cover')) {
        im.src = t.currentSrc || t.src;
        im.alt = t.alt || '';
        lb.classList.add('on');
      } else if (t === lb || t === im) {
        lb.classList.remove('on');
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });
  }
})();
