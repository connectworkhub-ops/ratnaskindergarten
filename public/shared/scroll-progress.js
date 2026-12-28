/* Ratna's Kindergarten — shared scroll progress / back-to-top control (V6.8.2) */
(function () {
  "use strict";

  function initialiseRatnaScrollProgress() {
    var button = document.querySelector('.pxl-scroll-top');
    if (!button || button.dataset.ratnaScrollProgressReady === 'true') return;

    button.dataset.ratnaScrollProgressReady = 'true';
    button.setAttribute('aria-label', 'Back to top');
    button.setAttribute('title', 'Back to top');

    var path = button.querySelector('.pxl-scroll-progress-circle path');
    var pathLength = 0;
    if (path && typeof path.getTotalLength === 'function') {
      try {
        pathLength = path.getTotalLength();
        if (pathLength > 0) {
          path.style.strokeDasharray = pathLength + ' ' + pathLength;
          path.style.strokeDashoffset = String(pathLength);
        }
      } catch (error) {
        pathLength = 0;
      }
    }

    function updateProgress() {
      var doc = document.documentElement;
      var scrollTop = window.pageYOffset || doc.scrollTop || 0;
      var scrollRange = Math.max(doc.scrollHeight - window.innerHeight, 0);
      var progress = scrollRange > 0 ? Math.min(Math.max(scrollTop / scrollRange, 0), 1) : 0;

      if (path && pathLength > 0) {
        path.style.strokeDashoffset = String(pathLength * (1 - progress));
      }

      // Match Littleo's existing show/hide threshold: one viewport height.
      var showControl = scrollTop > window.innerHeight;
      button.classList.toggle('pxl-on', showControl);
      button.classList.toggle('pxl-off', !showControl);
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    // Lazy-loaded images can change total page height after initial rendering.
    document.addEventListener('load', function (event) {
      if (event.target && event.target.tagName === 'IMG') updateProgress();
    }, true);
    window.addEventListener('load', updateProgress, { once: true });

    // Own the click behaviour consistently, including Gallery where the legacy
    // theme JavaScript is intentionally not included.
    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, true);

    updateProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiseRatnaScrollProgress, { once: true });
  } else {
    initialiseRatnaScrollProgress();
  }
})();
