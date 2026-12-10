/* ============================================================
   Procormorant — roterende pentekeningen (alleen home)
   Vier houdingen van de aalscholver, crossfade om de 4 seconden.
   Pauzeert als de tekening niet in beeld is of als de tab verborgen
   is. Bij "verminderde beweging" (prefers-reduced-motion) geen
   rotatie: alleen de eerste tekening.
   Onderschrift en alt-tekst volgen de actieve tekening en de taal.
   ============================================================ */
(function () {
  'use strict';

  var ROTATE_MS = 4000;

  /* Volledige i18n-sleutels per houding, zodat ze vindbaar blijven. */
  var POSES = [
    { pose: 'perched', caption: 'home.symbol.caption.perched', alt: 'home.symbol.alt.perched' },
    { pose: 'flying', caption: 'home.symbol.caption.flying', alt: 'home.symbol.alt.flying' },
    { pose: 'diving', caption: 'home.symbol.caption.diving', alt: 'home.symbol.alt.diving' },
    { pose: 'swimming', caption: 'home.symbol.caption.swimming', alt: 'home.symbol.alt.swimming' }
  ];

  var rotator = document.getElementById('symbol-rotator');
  if (!rotator) return;

  var imgs = Array.prototype.slice.call(rotator.querySelectorAll('img'));
  var caption = rotator.parentElement.querySelector('figcaption');
  var current = 0;
  var timer = null;

  function dict() {
    var i18n = window.__procormorant_i18n;
    if (!i18n) return null;
    var lang = document.documentElement.lang || 'nl';
    return i18n.I18N[lang] || i18n.I18N.nl;
  }

  function applyPose(i) {
    var d = dict();
    imgs.forEach(function (img, j) {
      var active = j === i;
      img.classList.toggle('is-active', active);
      if (active) {
        img.removeAttribute('aria-hidden');
        if (d) img.setAttribute('alt', d[POSES[i].alt] || '');
      } else {
        img.setAttribute('aria-hidden', 'true');
        img.setAttribute('alt', '');
      }
    });
    if (caption && d) {
      caption.setAttribute('data-i18n', POSES[i].caption);
      caption.textContent = d[POSES[i].caption];
    }
    current = i;
  }

  function next() { applyPose((current + 1) % imgs.length); }
  function start() { if (!timer) timer = window.setInterval(next, ROTATE_MS); }
  function stop() { if (timer) { window.clearInterval(timer); timer = null; } }

  /* Verminderde beweging: geen rotatie, eerste tekening blijft staan. */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    applyPose(0);
    return;
  }

  /* Draait alleen als de tekening in beeld is en het tabblad zichtbaar is.
     Elke gebeurtenis herberekent vanuit de actuele staat, zodat er geen
     race kan ontstaan tussen de verschillende pauzes. */
  var inView = false;

  function update() {
    if (inView && !document.hidden) start(); else stop();
  }

  document.addEventListener('visibilitychange', update);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      update();
    }).observe(rotator);
  }

  /* Taalwissel: onderschrift en alt-tekst opnieuw in de nieuwe taal. */
  new MutationObserver(function () { applyPose(current); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  applyPose(0);
  update();
})();
