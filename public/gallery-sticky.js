/* Gallery page sticky-header bridge.
   Uses the same sticky-header element, state class, and built-in Littleo transition
   used by the Home page. This is intentionally scoped to Gallery only. */
(function () {
  'use strict';

  var THRESHOLD = 100;
  var ROOT_SELECTOR = '#pxl-header-elementor';
  var STICKY_SELECTOR = '.pxl-header-elementor-sticky';

  function initialiseGalleryStickyHeader() {
    var root = document.querySelector(ROOT_SELECTOR);
    if (!root || root.dataset.galleryStickyInitialised === 'true') return;

    var stickyHeader = root.querySelector(STICKY_SELECTOR);
    if (!stickyHeader) return;

    root.dataset.galleryStickyInitialised = 'true';
    var scheduled = false;

    function updateStickyState() {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(function () {
        scheduled = false;
        var shouldBeFixed = window.scrollY > THRESHOLD;
        stickyHeader.classList.toggle('pxl-header-fixed', shouldBeFixed);
      });
    }

    window.addEventListener('scroll', updateStickyState, { passive: true });
    window.addEventListener('resize', updateStickyState, { passive: true });
    updateStickyState();
  }

  // shared-layout.js fetches and inserts the common header asynchronously.
  // Initialise after that header is present; also handle an already-loaded header.
  if (document.querySelector(ROOT_SELECTOR + ' ' + STICKY_SELECTOR)) {
    initialiseGalleryStickyHeader();
  } else {
    window.addEventListener('ratna:shared-chrome-ready', initialiseGalleryStickyHeader, { once: true });
    // Fallback for a ready event that fired before this deferred file ran.
    var observer = new MutationObserver(function () {
      if (document.querySelector(ROOT_SELECTOR + ' ' + STICKY_SELECTOR)) {
        observer.disconnect();
        initialiseGalleryStickyHeader();
      }
    });
    if (document.body) observer.observe(document.body, { childList: true, subtree: true });
  }
})();
