/* ───────────────────────────────────────────────
   د. وجدي الطويل — motion
   transform/opacity only. reduced-motion honoured.
   Demo by ARO Solutions
   ─────────────────────────────────────────────── */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ── hero entrance ──────────────────────────── */
  // Add the class that releases the staggered hero + draws the smile arc.
  // Under reduced-motion the CSS zeroes the durations, so this is a no-op paint.
  function ready() {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        root.classList.add('is-ready');
      });
    });
  }
  if (document.fonts && document.fonts.ready) {
    // wait for the Arabic webfonts so the name doesn't reflow mid-entrance
    var settled = false;
    var go = function () { if (!settled) { settled = true; ready(); } };
    document.fonts.ready.then(go);
    setTimeout(go, 900); // never let a slow font block the reveal
  } else {
    ready();
  }

  /* ── scroll reveal ──────────────────────────── */
  var items = document.querySelectorAll('.reveal, .arc--light');

  if (reduced || !('IntersectionObserver' in window)) {
    // No JS-driven motion: show everything immediately.
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ── header condense + mobile booking dock ──── */
  var hdr = document.getElementById('hdr');
  var dock = document.getElementById('dock');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || root.scrollTop;
    if (hdr) hdr.classList.toggle('is-stuck', y > 24);
    if (dock) dock.classList.toggle('is-on', y > 420);
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });

  onScroll();

  /* ── smooth anchor scroll ───────────────────── */
  // `scroll-behavior: smooth` handles this natively (and is disabled under
  // reduced-motion in CSS). We only intercept to keep focus correct for
  // keyboard users, which the native behaviour drops.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start'
      });
      // move focus without a second scroll jump
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();
