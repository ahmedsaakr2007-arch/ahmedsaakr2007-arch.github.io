/* Sticky banner: flush with the top of the screen, hides while the page
   scrolls down, comes back the moment it scrolls up.
   Copy this file and one <script defer src=".../banner.js"></script> tag into
   any site; it picks up <nav data-banner> (or the first <header>/<nav>).
   No layout, colour or copy is set here: it only moves the bar. */
(function () {
  var bar = document.querySelector('[data-banner]') || document.querySelector('nav') || document.querySelector('header');
  if (!bar) return;
  var HIDE_AFTER = 80;      /* never hide in the first screen */
  var STEP = 6;             /* ignore tiny jitters */
  var last = window.pageYOffset || 0;
  var hidden = false;
  var ticking = false;

  function apply(next) {
    if (next === hidden) return;
    hidden = next;
    bar.classList.toggle('banner-hidden', hidden);
    bar.setAttribute('aria-hidden', hidden ? 'true' : 'false');
    if (hidden) bar.setAttribute('inert', '');
    else bar.removeAttribute('inert');
  }

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (bar.classList.contains('navopen')) { last = y; return; }   /* menu open: stay put */
    if (y <= HIDE_AFTER) apply(false);
    else if (y > last + STEP) apply(true);
    else if (y < last - STEP) apply(false);
    last = y;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScroll);
  }, { passive: true });

  window.addEventListener('focusin', function (e) { if (bar.contains(e.target)) apply(false); });
})();
