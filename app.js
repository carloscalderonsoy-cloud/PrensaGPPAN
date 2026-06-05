/* ============================================================
   PAN Durango 2026 — interacciones
   ============================================================ */
(function () {
  'use strict';

  /* ---- Progreso de scroll ---- */
  var progress = document.getElementById('progress');
  var nav = document.getElementById('nav');
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    if (progress) progress.style.width = pct + '%';
    if (nav) nav.classList.toggle('scrolled', doc.scrollTop > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Menú móvil ---- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Árbol interactivo (ramas) ---- */
  document.querySelectorAll('.branch').forEach(function (b) {
    b.setAttribute('role', 'button');
    b.setAttribute('tabindex', '0');
    function toggleBranch() {
      var isOpen = b.classList.contains('open');
      document.querySelectorAll('.branch.open').forEach(function (o) {
        if (o !== b) { o.classList.remove('open'); o.setAttribute('aria-expanded', 'false'); }
      });
      b.classList.toggle('open', !isOpen);
      b.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    }
    b.addEventListener('click', toggleBranch);
    b.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggleBranch(); }
    });
  });

  /* ---- Nav active section (scroll spy) ---- */
  var sections = [].slice.call(document.querySelectorAll('section[id]'));
  var navItems = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var id = e.target.id;
          navItems.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- Conteo animado de beneficios (años / cifras) ---- */
  // (placeholder: animación de números si se agregan métricas)
})();
