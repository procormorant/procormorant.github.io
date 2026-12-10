/* ============================================================
   Procormorant — animaties 1 & 3 (scroll-reveal + tijdlijn)
   De .reveal-klas wordt hier door JS gezet: zonder JS blijft
   alles gewoon zichtbaar. Bij "verminderde beweging" doet de
   CSS de rest (alles meteen zichtbaar, geen overgangen).
   ============================================================ */
(function () {
  'use strict';

  document.body.classList.add('js-anim');

  var SELECTOR = 'main section, main .opening, .phil-item, .edu-row, .timeline-item';
  var els = Array.prototype.slice.call(document.querySelectorAll(SELECTOR));

  if (!('IntersectionObserver' in window) || !els.length) {
    /* Geen observer: alles meteen zichtbaar. */
    els.forEach(function (el) { el.classList.add('is-visible', 'is-lit'); });
    return;
  }

  /* Stagger binnen een groep (filosofie, opleiding, tijdlijn). */
  var groups = [];
  els.forEach(function (el) {
    var parent = el.parentNode;
    var g = null;
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].parent === parent) { g = groups[i]; break; }
    }
    if (!g) { g = { parent: parent, items: [] }; groups.push(g); }
    g.items.push(el);
  });
  groups.forEach(function (g) {
    if (g.items.length > 1) {
      g.items.forEach(function (el, i) { el.style.transitionDelay = (i * 90) + 'ms'; });
    }
  });

  els.forEach(function (el) { el.classList.add('reveal'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      if (entry.target.classList.contains('timeline-item')) {
        entry.target.classList.add('is-lit');
      }
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  els.forEach(function (el) { io.observe(el); });
})();

/* ---------- Submenu "Over" ---------- */
(function () {
  'use strict';

  var btn = document.querySelector('.nav-parent-btn');
  var parent = btn && btn.closest('.nav-parent');
  if (!btn || !parent) return;

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = parent.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function () {
    parent.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      parent.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
})();

/* ---------- Donkere modus ---------- */
(function () {
  'use strict';

  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function dict() {
    var i18n = window.__procormorant_i18n;
    if (!i18n) return null;
    var lang = document.documentElement.lang || 'nl';
    return i18n.I18N[lang] || i18n.I18N.nl;
  }

  function applyLabel() {
    var d = dict();
    if (!d) return;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-label', d[dark ? 'theme.toggle.light' : 'theme.toggle.dark']);
  }

  btn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { window.localStorage.setItem('procormorant-theme', next); } catch (e) { /* geen opslag */ }
    applyLabel();
  });

  /* Taalwissel: label opnieuw in de nieuwe taal. */
  new MutationObserver(applyLabel)
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  applyLabel();
})();
