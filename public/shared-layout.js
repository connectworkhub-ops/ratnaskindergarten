/* Ratna's Kindergarten shared site chrome (V6.8.1 canonical navigation).
   This loader owns the mobile drawer on every page. It sets the ownership flag
   synchronously so Littleo's legacy script cannot race the async header fetch. */
(async function () {
  window.RATNA_SHARED_MOBILE_NAVIGATION = true;
  const load = async (url) => {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Could not load ${url}: ${response.status}`);
    return response.text();
  };

  const loadSharedStylesheet = (id, href, label) => new Promise((resolve) => {
    const existing = document.getElementById(id);
    if (existing) return resolve();

    // A few inner-page exports do not declare Caseicon in their page head.
    // Reuse an existing same-path stylesheet instead of loading it twice.
    const targetPath = new URL(href, window.location.href).pathname;
    const alreadyLinked = Array.from(document.querySelectorAll('link[rel="stylesheet"][href]'))
      .find((candidate) => {
        try { return new URL(candidate.href, window.location.href).pathname === targetPath; }
        catch (_) { return false; }
      });
    if (alreadyLinked) {
      alreadyLinked.id = id;
      return resolve();
    }

    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = () => {
      console.error(`Ratna's ${label} stylesheet could not be loaded.`);
      resolve();
    };
    document.head.appendChild(link);
  });

  const loadSharedHeaderStyles = () => Promise.all([
    loadSharedStylesheet(
      'ratna-shared-header-logo-sizing',
      '/shared/header-logo-sizing.css?v=6.8.1-menu-canonical-02',
      'shared header/logo'
    ),
    loadSharedStylesheet(
      'ratna-shared-mobile-navigation',
      '/shared/mobile-navigation.css?v=6.8.1-menu-canonical-02',
      'canonical mobile navigation'
    ),
    loadSharedStylesheet(
      'ratna-shared-caseicon-font',
      '/littleo-vendor/wp-content/themes/littleo/assets/css/caseicon.css?v=6.8.1-menu-canonical-02',
      'mobile navigation icon font'
    )
  ]);

  const initializeMobileNavigation = () => {
    const mobileHeader = document.getElementById('pxl-header-mobile');
    if (!mobileHeader || mobileHeader.dataset.ratnaNavReady === 'true') return;

    const menu = mobileHeader.querySelector('.pxl-header-menu');
    const trigger = mobileHeader.querySelector('#pxl-nav-mobile');
    const triggerButton = trigger && trigger.querySelector('.pxl-nav-mobile-button');
    if (!menu || !trigger || !triggerButton) {
      console.error("Ratna's mobile navigation markup is incomplete.", { menu: !!menu, trigger: !!trigger, triggerButton: !!triggerButton });
      return;
    }

    // Mark the shared menu as managed before the theme's ready callback can
    // initialize it. This removes the page-load timing race between scripts.
    mobileHeader.dataset.ratnaNavManaged = 'true';
    menu.dataset.ratnaNavManaged = 'true';

    const nav = menu.querySelector('.pxl-header-nav');
    if (nav) nav.id = 'ratna-mobile-navigation';
    triggerButton.setAttribute('role', 'button');
    triggerButton.setAttribute('tabindex', '0');
    triggerButton.setAttribute('aria-label', 'Open navigation menu');
    triggerButton.setAttribute('aria-controls', 'ratna-mobile-navigation');
    triggerButton.setAttribute('aria-expanded', 'false');

    // Normalize every submenu to exactly one button control. Remove any
    // legacy span/button first so this remains deterministic on all pages.
    menu.querySelectorAll('li.menu-item-has-children').forEach((item) => {
      item.querySelectorAll(':scope > .pxl-menu-toggle').forEach((oldToggle) => oldToggle.remove());
      const parentLink = item.querySelector(':scope > a');
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'pxl-menu-toggle';
      toggle.setAttribute('aria-label', `Toggle ${parentLink?.textContent.trim() || 'submenu'}`);
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', `ratna-submenu-${Array.from(menu.querySelectorAll('li.menu-item-has-children')).indexOf(item) + 1}`);
      const submenu = item.querySelector(':scope > .sub-menu');
      if (submenu) {
        submenu.id = toggle.getAttribute('aria-controls');
        submenu.classList.remove('active');
        submenu.style.display = '';
      }
      item.appendChild(toggle);
    });

    const setMenuOpen = (open) => {
      menu.classList.toggle('active', open);
      trigger.classList.toggle('active', open);
      triggerButton.setAttribute('aria-expanded', String(open));
      triggerButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      document.body.classList.toggle('body-overflow', open);
    };

    // Capture phase is deliberate: the original Littleo theme registers its
    // document-ready handlers before this asynchronously injected header exists.
    // Handling here prevents theme handlers from competing with this state.
    document.addEventListener('click', (event) => {
      const hamburger = event.target.closest('#pxl-header-mobile #pxl-nav-mobile');
      if (hamburger && mobileHeader.contains(hamburger)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        setMenuOpen(!menu.classList.contains('active'));
        return;
      }

      const submenuToggle = event.target.closest('#pxl-header-mobile .pxl-menu-toggle');
      if (submenuToggle && menu.contains(submenuToggle)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const item = submenuToggle.closest('li.menu-item-has-children');
        const submenu = item && item.querySelector(':scope > .sub-menu');
        if (!submenu) return;
        const opening = !submenuToggle.classList.contains('active');
        const siblings = item.parentElement ? Array.from(item.parentElement.children) : [];
        siblings.forEach((sibling) => {
          if (sibling === item) return;
          const otherToggle = sibling.querySelector(':scope > .pxl-menu-toggle');
          const otherSubmenu = sibling.querySelector(':scope > .sub-menu');
          if (otherToggle) {
            otherToggle.classList.remove('active');
            otherToggle.setAttribute('aria-expanded', 'false');
          }
          if (otherSubmenu) {
            otherSubmenu.classList.remove('active');
            otherSubmenu.style.display = 'none';
          }
        });
        submenuToggle.classList.toggle('active', opening);
        submenuToggle.setAttribute('aria-expanded', String(opening));
        submenu.classList.toggle('active', opening);
        submenu.style.display = opening ? 'block' : 'none';
        return;
      }

      if (event.target.closest('#pxl-header-mobile .pxl-menu-close, #pxl-header-mobile .pxl-header-menu-backdrop')) {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      const navLink = event.target.closest('#pxl-header-mobile .pxl-header-nav a');
      if (navLink) setMenuOpen(false);
    }, true);

    triggerButton.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setMenuOpen(!menu.classList.contains('active'));
      }
      if (event.key === 'Escape') setMenuOpen(false);
    });

    mobileHeader.dataset.ratnaNavReady = 'true';
  };

  try {
    // Keep the exported pages on the same Littleo theme context. The mobile
    // drawer itself is standardized separately through the managed-header guard.
    document.body.classList.add('wp-theme-littleo', 'theme-littleo', 'woocommerce-js', 'woocommerce-layout-grid');

    const [headerHTML, footerHTML] = await Promise.all([
      load('/shared/header.html'),
      load('/shared/footer.html')
    ]);
    await loadSharedHeaderStyles();

    const headerSlot = document.getElementById('shared-site-header');
    const footerSlot = document.getElementById('shared-site-footer');
    if (headerSlot) headerSlot.outerHTML = headerHTML;
    if (footerSlot) footerSlot.outerHTML = footerHTML;

    // Route homepage section links to the homepage when clicked from inner pages.
    const homePath = '/ratna-homepage.html';
    document.querySelectorAll(
      '#pxl-header-elementor a[href^="#"], #pxl-header-mobile a[href^="#"], #pxl-footer-elementor a[href^="#"]'
    ).forEach((anchor) => {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1) anchor.setAttribute('href', homePath + href);
      else if (anchor.querySelector('img')) anchor.setAttribute('href', homePath);
    });

    // Highlight the actual current page rather than leaving the Home item
    // hard-coded as active on every inner page.
    const updateCurrentMobileNavigationItem = () => {
      const nav = document.querySelector('#pxl-header-mobile .pxl-header-nav');
      if (!nav) return;

      const pathname = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
      const hash = (window.location.hash || '').toLowerCase();
      const currentPageByPath = {
        '/': 'Home',
        '/ratna-homepage.html': 'Home',
        '/ratna-contact-us.html': 'Contact',
        '/contact-us': 'Contact',
        '/ratna-our-educators.html': 'Our Educators',
        '/our-educators': 'Our Educators',
        '/ratna-parent-feedback.html': 'Parent Feedback',
        '/parent-feedback': 'Parent Feedback',
        '/ratna-faq.html': 'FAQs',
        '/faq': 'FAQs',
        '/ratna-gallery.html': 'Gallery',
        '/gallery': 'Gallery'
      };
      let currentLabel = currentPageByPath[pathname] || '';
      if ((pathname === '/' || pathname === '/ratna-homepage.html') && hash === '#enquiry') {
        currentLabel = 'Admissions';
      }
      if (!currentLabel) return;

      const currentClasses = [
        'current-menu-item', 'current_page_item', 'current-menu-ancestor',
        'current-menu-parent', 'current_page_ancestor'
      ];
      nav.querySelectorAll('li').forEach((item) => item.classList.remove(...currentClasses));
      nav.querySelectorAll('a[aria-current="page"]').forEach((anchor) => anchor.removeAttribute('aria-current'));

      const matchingLinks = Array.from(nav.querySelectorAll('a')).filter((anchor) =>
        anchor.textContent.replace(/\s+/g, ' ').trim() === currentLabel
      );
      // On Home, the current WordPress item is the nested Home entry inside
      // the top-level Home group, with its parent marked as the ancestor.
      const target = currentLabel === 'Home'
        ? (matchingLinks.find((anchor) => anchor.closest('.sub-menu')) || matchingLinks[0])
        : matchingLinks[0];
      if (!target) return;

      target.setAttribute('aria-current', 'page');
      const targetItem = target.closest('li');
      if (targetItem) targetItem.classList.add('current-menu-item', 'current_page_item');
      let ancestor = targetItem && targetItem.parentElement && targetItem.parentElement.closest('li');
      while (ancestor) {
        ancestor.classList.add('current-menu-ancestor', 'current-menu-parent', 'current_page_ancestor');
        ancestor = ancestor.parentElement && ancestor.parentElement.closest('li');
      }
    };
    updateCurrentMobileNavigationItem();
    window.addEventListener('hashchange', updateCurrentMobileNavigationItem);
    window.addEventListener('popstate', updateCurrentMobileNavigationItem);

    initializeMobileNavigation();

    // Keep mobile sticky-header state identical on all pages. The legacy
    // theme's window-load callback can run before the asynchronous header
    // injection, so the shared loader owns this state for the injected header.
    const syncMobileHeaderState = () => {
      const mobileHeader = document.getElementById('pxl-header-mobile');
      if (!mobileHeader) return;
      mobileHeader.classList.toggle('pxl-header-mobile-fixed', window.scrollY > 100);
    };
    syncMobileHeaderState();
    window.addEventListener('scroll', syncMobileHeaderState, { passive: true });
    window.addEventListener('resize', syncMobileHeaderState, { passive: true });

    document.documentElement.classList.add('shared-chrome-ready');
    window.dispatchEvent(new CustomEvent('ratna:shared-chrome-ready'));
  } catch (error) {
    console.error("Ratna's shared header/footer could not be loaded.", error);
    document.documentElement.classList.add('shared-chrome-error');
  }
})();
