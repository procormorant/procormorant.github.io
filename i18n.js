/* ============================================================
   Procormorant — i18n + language switch (no reload)
   Default language: Dutch (nl). Preference is stored in
   localStorage under 'procormorant-lang'.
   Elements with data-i18n="key" get their text from the
   dictionary below; elements with data-i18n-aria="key" get
   their aria-label from it. The <title> element also carries
   a data-i18n key. Article bodies in both languages use
   .t-nl / .t-en blocks, toggled by CSS on html[lang].
   ============================================================ */
(function () {
  'use strict';

  var LANG_KEY = 'procormorant-lang';

  var I18N = {
    nl: {
      'meta.title.index': 'Procormorant — De brug tussen business en IT',
      'meta.title.cv': 'CV — Roel Smeets',
      'meta.title.projects': 'Projecten — Procormorant',
      'meta.title.services': 'Diensten — Procormorant',
      'meta.title.blog': 'Blog — Procormorant',
      'meta.title.contact': 'Contact — Procormorant',
      'meta.title.post001': 'Aan de slag met low-code-platformen — Procormorant',
      'a11y.skip': 'Ga naar de inhoud',
      'nav.home': 'Home',
      'nav.cv': 'CV',
      'nav.projects': 'Projecten',
      'nav.about': 'Over',
      'nav.services': 'Diensten',
      'nav.blog': 'Blog',
      'nav.contact': 'Contact',
      'lang.nl': 'Taal: Nederlands',
      'lang.en': 'Taal: Engels',
      'footer.copy': '© 2026 Procormorant. Alle rechten voorbehouden.',
      'theme.toggle.dark': 'Donkere modus inschakelen',
      'theme.toggle.light': 'Lichte modus inschakelen',
      'home.eyebrow': 'Business & IT',
      'home.role': 'Business analyse · Functioneel ontwerp · Projectmanagement — in IT.',
      'home.intro': 'Procormorant is de brug tussen business en IT. Problemen worden in de kern opgelost — geen rap-rap lapwerk — en het resultaat gaat verder dan het pure functionele: een applicatie moet niet alleen werken, ze moet ook fijn zijn om te gebruiken.',
      'home.phil.eyebrow': 'De filosofie',
      'home.phil.intro': 'Procormorant is geen toeval. Elke lettergreep staat voor hoe Procormorant werkt.',
      'home.phil.1.text': 'Positief en constructief. Procormorant zoekt naar wat wél kan, en bouwt daarop verder.',
      'home.phil.2.text': 'Vragen en problemen in de kern oplossen. Geen rap-rap lapwerk, maar de oorzaak aanpakken.',
      'home.phil.3.text': 'Verder gaan dan het pure noodzakelijke. Niet alleen een functionele applicatie, maar een applicatie die fijn is om te gebruiken.',
      'home.phil.4.text': 'Mier. Klein, maar bergen werk verzetten.',
      'home.symbol.line': 'Vliegen. Duiken. Zwemmen.',
      'home.symbol.text': 'De aalscholver — in het Engels cormorant, de vogel uit de naam Procormorant — is multifunctioneel: hij vliegt, duikt en zwemt — zijn poten zijn gewebd. Zo werkt Procormorant ook: breed inzetbaar, van analyse tot oplevering, in verschillende rollen naargelang het project dat vraagt.',
      'home.symbol.caption.perched': 'De aalscholver, in pentekening — op een tak.',
      'home.symbol.caption.flying': 'De aalscholver, in pentekening — vliegend.',
      'home.symbol.caption.diving': 'De aalscholver, in pentekening — duikend.',
      'home.symbol.caption.swimming': 'De aalscholver, in pentekening — zwemmend.',
      'home.symbol.alt.perched': 'Pentekening van een aalscholver op een tak, met gespreide vleugels',
      'home.symbol.alt.flying': 'Pentekening van een vliegende aalscholver met gespreide vleugels',
      'home.symbol.alt.diving': 'Pentekening van een aalscholver die schuin naar het water duikt',
      'home.symbol.alt.swimming': 'Pentekening van een aalscholver die op het water zwemt',
      'services.eyebrow': 'Diensten',
      'services.title': 'Wat Procormorant doet',
      'services.statement': 'De brug tussen business en IT.',
      'services.text': 'Procormorant vertaalt noden van de business naar werkende oplossingen — en omgekeerd. Het analyseert processen, schrijft ze helder uit en begeleidt ze tot een applicatie die mensen graag gebruiken.',
      'services.cta.projects': 'Bekijk het project',
      'services.cta.contact': 'Neem contact op',
      'cv.eyebrow': 'CV · Roel Smeets',
      'cv.role': 'Business analist · Functioneel analist · Product owner · Project manager — in IT, afhankelijk van de projectnoden.',
      'cv.intro': 'Ik ben de brug tussen business en IT. Ik los problemen op in de kern — geen rap-rap lapwerk — en ga verder dan het puur functionele: een applicatie moet niet alleen werken, ze moet ook fijn zijn om te gebruiken.',
      'cv.edu.title': 'Opleiding',
      'cv.edu.2': 'Bachelor sociaal werk',
      'cv.edu.3': 'Master sociaal beleid',
      'cv.career.title': 'Loopbaan',
      'cv.career.1.role': 'Developer',
      'cv.career.2.role': 'Maatschappelijk assistent',
      'cv.career.3.role': 'Dossierbeheerder',
      'cv.career.4.role': 'Beleidsmedewerker',
      'cv.career.5.role': 'Processmanager & business analist',
      'cv.career.6.role': 'Business analist · Functioneel analist · Product owner · Project manager',
      'cv.career.3.context': 'Overheid',
      'cv.career.4.context': 'Overheid',
      'cv.career.5.context': 'Overheid',
      'cv.career.6.context': 'IT — afhankelijk van de projectnoden',
      'cv.career.now': 'Nu',
      'cv.cta.contact': 'Neem contact op',
      'projects.eyebrow': 'Projecten',
      'projects.title': 'Projecten',
      'projects.intro': 'Eén project om mee te beginnen — meer volgt.',
      'projects.1.meta': 'Pure frontend · Privacy by design · 2026',
      'projects.1.desc1': 'Een planningstool voor oudergesprekken in het basisonderwijs. Ouders geven hun beschikbare tijdblokken aan; de tool plant gezamenlijke gesprekken van 15 minuten met de klasleerkracht en de gevraagde disciplines — met een solver die rekening houdt met prioriteiten, reistijd en beschikbaarheid.',
      'projects.1.desc2': 'Geen backend, geen account: alle namen blijven in de browser van de planner. In- en uitvoer via Excel, zodat de school met vertrouwde bestanden kan werken.',
      'projects.1.f1': 'Gezamenlijke gesprekken van 15 minuten, klasleerkracht + disciplines samen',
      'projects.1.f2': 'Solver met prioriteiten, reistijd en beschikbaarheid van ouders',
      'projects.1.f3': 'Excel in en uit — één bestand per klas',
      'projects.1.f4': 'Geen server, geen opslag van namen: privacy by design',
      'projects.1.live': 'Bekijk de live tool',
      'projects.1.code': 'Bekijk de code op GitHub',
      'projects.more': 'Meer projecten volgen hier.',
      'blog.eyebrow': 'Blog',
      'blog.title': 'Blog',
      'blog.intro': 'Artikelen over IT, low-code en professionele ontwikkeling.',
      'blog.1.title': 'Aan de slag met low-code-platformen',
      'blog.1.meta': '23 maart 2026',
      'blog.1.excerpt': 'Een introductie in low-code- en no-code-platformen: hoe deze tools ontwikkeling versnellen, technische schuld verminderen en business-teams in staat stellen zelf oplossingen te bouwen zonder diepgaande programmeerkennis.',
      'blog.1.read': 'Lees verder',
      'blog.more': 'Meer artikelen volgen.',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Contact',
      'contact.intro': 'Voor vragen, samenwerking of een kennismaking.',
      'contact.note': 'Stuur me een e-mail — ik antwoord zo snel mogelijk.',
      'post.back': '← Terug naar blog',
      'post.001.meta': 'Gepubliceerd: 23 maart 2026'
    },
    en: {
      'meta.title.index': 'Procormorant — The bridge between business and IT',
      'meta.title.cv': 'CV — Roel Smeets',
      'meta.title.projects': 'Projects — Procormorant',
      'meta.title.services': 'Services — Procormorant',
      'meta.title.blog': 'Blog — Procormorant',
      'meta.title.contact': 'Contact — Procormorant',
      'meta.title.post001': 'Getting Started with Low-Code Platforms — Procormorant',
      'a11y.skip': 'Skip to content',
      'nav.home': 'Home',
      'nav.cv': 'CV',
      'nav.projects': 'Projects',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.blog': 'Blog',
      'nav.contact': 'Contact',
      'lang.nl': 'Language: Dutch',
      'lang.en': 'Language: English',
      'footer.copy': '© 2026 Procormorant. All rights reserved.',
      'theme.toggle.dark': 'Enable dark mode',
      'theme.toggle.light': 'Enable light mode',
      'home.eyebrow': 'Business & IT',
      'home.role': 'Business analysis · Functional design · Project management — in IT.',
      'home.intro': 'Procormorant is the bridge between business and IT. Problems are solved at their core — no quick patchwork — and the result goes beyond the purely functional: an application should not only work, it should be a pleasure to use.',
      'home.phil.eyebrow': 'The philosophy',
      'home.phil.intro': 'Procormorant is no coincidence. Every syllable stands for how Procormorant works.',
      'home.phil.1.text': 'Positive and constructive. Procormorant looks for what can be done, and builds on that.',
      'home.phil.2.text': 'Solving questions and problems at their core. No quick patchwork — address the cause.',
      'home.phil.3.text': 'Going beyond the bare minimum. Not just a functional application, but one that is a pleasure to use.',
      'home.phil.4.text': 'Ant. Small, but moving mountains of work.',
      'home.symbol.line': 'Fly. Dive. Swim.',
      'home.symbol.text': 'The cormorant is multifunctional: it flies, dives and swims — its feet are webbed. That is how Procormorant works too: broadly deployable, from analysis to delivery, in different roles depending on what the project asks for.',
      'home.symbol.caption.perched': 'The cormorant, in pen and ink — perched on a branch.',
      'home.symbol.caption.flying': 'The cormorant, in pen and ink — flying.',
      'home.symbol.caption.diving': 'The cormorant, in pen and ink — diving.',
      'home.symbol.caption.swimming': 'The cormorant, in pen and ink — swimming.',
      'home.symbol.alt.perched': 'Pen-and-ink drawing of a cormorant perched on a branch, wings slightly spread',
      'home.symbol.alt.flying': 'Pen-and-ink drawing of a cormorant in flight, wings spread',
      'home.symbol.alt.diving': 'Pen-and-ink drawing of a cormorant diving diagonally towards the water',
      'home.symbol.alt.swimming': 'Pen-and-ink drawing of a cormorant swimming on the water',
      'services.eyebrow': 'Services',
      'services.title': 'What Procormorant does',
      'services.statement': 'The bridge between business and IT.',
      'services.text': 'Procormorant translates business needs into working solutions — and vice versa. It analyses processes, writes them down clearly and guides them to an application people enjoy using.',
      'services.cta.projects': 'View the project',
      'services.cta.contact': 'Get in touch',
      'cv.eyebrow': 'CV · Roel Smeets',
      'cv.role': 'Business analyst · Functional analyst · Product owner · Project manager — in IT, depending on what the project needs.',
      'cv.intro': 'I am the bridge between business and IT. I solve problems at their core — no quick patchwork — and I go beyond the purely functional: an application should not only work, it should also be a pleasure to use.',
      'cv.edu.title': 'Education',
      'cv.edu.2': 'Bachelor in Social Work',
      'cv.edu.3': 'Master in Social Policy',
      'cv.career.title': 'Career',
      'cv.career.1.role': 'Developer',
      'cv.career.2.role': 'Social worker',
      'cv.career.3.role': 'Case manager',
      'cv.career.4.role': 'Policy officer',
      'cv.career.5.role': 'Process manager & business analyst',
      'cv.career.6.role': 'Business analyst · Functional analyst · Product owner · Project manager',
      'cv.career.3.context': 'Government',
      'cv.career.4.context': 'Government',
      'cv.career.5.context': 'Government',
      'cv.career.6.context': 'IT — depending on what the project needs',
      'cv.career.now': 'Now',
      'cv.cta.contact': 'Get in touch',
      'projects.eyebrow': 'Projects',
      'projects.title': 'Projects',
      'projects.intro': 'One project to start with — more to follow.',
      'projects.1.meta': 'Pure frontend · Privacy by design · 2026',
      'projects.1.desc1': 'A scheduling tool for parent-teacher meetings in primary education. Parents indicate their available time blocks; the tool plans joint 15-minute meetings with the class teacher and the requested disciplines — with a solver that accounts for priorities, travel time and availability.',
      'projects.1.desc2': 'No backend, no account: all names stay in the planner’s browser. Import and export via Excel, so the school can work with familiar files.',
      'projects.1.f1': 'Joint 15-minute meetings, class teacher + disciplines together',
      'projects.1.f2': 'Solver with priorities, travel time and parent availability',
      'projects.1.f3': 'Excel in and out — one file per class',
      'projects.1.f4': 'No server, no storage of names: privacy by design',
      'projects.1.live': 'View the live tool',
      'projects.1.code': 'View the code on GitHub',
      'projects.more': 'More projects to follow here.',
      'blog.eyebrow': 'Blog',
      'blog.title': 'Blog',
      'blog.intro': 'Articles on IT, low-code and professional development.',
      'blog.1.title': 'Getting Started with Low-Code Platforms',
      'blog.1.meta': 'March 23, 2026',
      'blog.1.excerpt': 'An introduction to low-code and no-code development platforms: how these tools accelerate development, reduce technical debt and empower business teams to build solutions themselves without deep programming knowledge.',
      'blog.1.read': 'Read more',
      'blog.more': 'More articles to follow.',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Contact',
      'contact.intro': 'For questions, collaboration or an introduction.',
      'contact.note': 'Send me an email — I’ll reply as soon as I can.',
      'post.back': '← Back to blog',
      'post.001.meta': 'Published: March 23, 2026'
    }
  };

  function getStoredLang() {
    try {
      var l = window.localStorage.getItem(LANG_KEY);
      return (l === 'en' || l === 'nl') ? l : 'nl';
    } catch (e) {
      return 'nl';
    }
  }

  function setLang(lang, instant) {
    if (lang !== 'nl' && lang !== 'en') lang = 'nl';
    var current = document.documentElement.getAttribute('lang') || 'nl';
    if (instant || lang === current) {
      applyLang(lang);
      return;
    }
    /* Taalwissel met zachte overvloei: eerst uit, dan tekst wisselen, dan in. */
    document.body.classList.add('is-switching');
    window.setTimeout(function () {
      applyLang(lang);
      document.body.classList.remove('is-switching');
    }, 180);
  }

  function applyLang(lang) {
    var dict = I18N[lang];
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) els[i].textContent = dict[key];
    }
    var ariaEls = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < ariaEls.length; j++) {
      var akey = ariaEls[j].getAttribute('data-i18n-aria');
      if (dict[akey] !== undefined) ariaEls[j].setAttribute('aria-label', dict[akey]);
    }
    document.documentElement.setAttribute('lang', lang);
    var toggles = document.querySelectorAll('.lang-switch button');
    for (var k = 0; k < toggles.length; k++) {
      toggles[k].setAttribute('aria-pressed', toggles[k].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (e) { /* private mode: preference is not stored */ }
  }

  function init() {
    var toggles = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener('click', function () {
        setLang(this.getAttribute('data-lang'));
      });
    }
    setLang(getStoredLang(), true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Exposed for testing: window.__procormorant_i18n = { setLang, getStoredLang, I18N }
  window.__procormorant_i18n = { setLang: setLang, getStoredLang: getStoredLang, I18N: I18N };
})();
