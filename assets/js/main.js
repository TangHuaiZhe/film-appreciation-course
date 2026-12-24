/* 《如何看懂一部电影》站点脚本：移动端导航、阅读进度、目录高亮 */
(function () {
  'use strict';

  // 移动端导航开合
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.topnav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? '收起' : '目录';
    });
  }

  // 顶部阅读进度
  var bar = document.querySelector('.progress');
  if (bar) {
    var update = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var ratio = max > 0 ? h.scrollTop / max : 0;
      bar.style.width = (Math.min(1, Math.max(0, ratio)) * 100).toFixed(2) + '%';
    };
    update();
    document.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  // 左侧目录随阅读位置高亮
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    tocLinks.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (el) map[id] = a;
    });
    var visible = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        visible[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0;
      });
      var bestId = null, best = 0;
      Object.keys(visible).forEach(function (id) {
        if (visible[id] > best) { best = visible[id]; bestId = id; }
      });
      if (bestId) {
        tocLinks.forEach(function (a) { a.classList.remove('is-active'); });
        if (map[bestId]) map[bestId].classList.add('is-active');
      }
    }, { rootMargin: '-88px 0px -60% 0px', threshold: [0, 0.15, 0.5, 1] });
    Object.keys(map).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }

  // 键盘左右键翻页
  var prev = document.querySelector('.pager .prev');
  var next = document.querySelector('.pager .next');
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (e.key === 'ArrowLeft' && prev && prev.href) location.href = prev.href;
    if (e.key === 'ArrowRight' && next && next.href) location.href = next.href;
  });
})();
