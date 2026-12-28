Ratna’s Kindergarten — JavaScript dependency inventory (V6.5.0 baseline)

Production HTML pages scanned: 6
Script src references (including duplicates): 214
Unique Littleo-hosted JavaScript URLs in script src tags: 64
The Contact page inline WordPress emoji fallback points to the root-hosted emoji script that is already in the Gallery script inventory; total remains 64 unique resources.

Scripts by source family:
- Littleo theme: 24 unique files
- WordPress core: 12 unique files
- Elementor: 10 unique files
- WooCommerce: 6 unique files
- Case Addons: 5 unique files
- Woo Smart plugins: 5 unique files
- Contact Form 7: 2 unique files

Page-level inventory:
- ratna-contact-us.html: 49 Littleo script references; 49 unique sources
  UI markup found: Contact Form 7 form, Woo Smart compare/wishlist markup
  Project-owned scripts: /shared-layout.js
- ratna-faq.html: 31 Littleo script references; 28 unique sources
  UI markup found: Accordion UI
  Project-owned scripts: /shared-layout.js
- ratna-gallery.html: 6 Littleo script references; 6 unique sources
  Project-owned scripts: /gallery-sticky.js, /shared-layout.js
- ratna-homepage.html: 58 Littleo script references; 58 unique sources
  UI markup found: Accordion UI, Carousel/Swiper UI, Filterable grid UI, Contact Form 7 form
  Project-owned scripts: /shared-layout.js
- ratna-our-educators.html: 30 Littleo script references; 30 unique sources
  UI markup found: Filterable grid UI
  Project-owned scripts: /shared-layout.js
- ratna-parent-feedback.html: 33 Littleo script references; 30 unique sources
  UI markup found: Carousel/Swiper UI
  Project-owned scripts: /shared-layout.js

Initial dependency assessment (no scripts removed):
- Littleo theme and Case Addons: used across the site for theme behavior and widgets; retain during localisation.
- Elementor: used across the main content pages; retain during localisation.
- Contact Form 7: actual form markup is present on Home and Contact Us; keep its scripts for now. Form submission still needs a separate backend/configuration check.
- WooCommerce and Woo Smart plugins: 11 unique script files in total, referenced only by Home and Contact Us. The download stage keeps them intact. Their visible UI may be hidden or unused; removal should follow a specific markup/interaction check.
- WordPress core: 12 explicit script files, including jQuery, UI helpers, and emoji support; the Contact page also references the root-hosted emoji script from inline JSON; that URL is already counted in the Gallery inventory. Do not remove until dependencies have been verified.

Localisation safety rules:
- Download source JavaScript without minifying, combining, or changing file contents.
- Rewrite only a script src value when the corresponding download succeeds.
- Preserve script order and every other script attribute.
- Preserve inline scripts. The one exception is the JSON concatemoji value inside wp-emoji-settings, which is rewritten only after that fallback script is successfully downloaded.
- Failed downloads remain remote and are reported; no placeholder files are created.
- No JavaScript files are deleted in this phase.

Dynamic inline configuration reference (already in the source inventory):
- https://demo.casethemes.net/wp-includes/js/wp-emoji-release.min.js?ver=7.1.2 (Contact Us `wp-emoji-settings` points to the same root-hosted resource that Gallery loads explicitly)
Source URL inventory:
- [Case Addons] https://demo.casethemes.net/littleo/wp-content/plugins/case-addons/assets/js/libs/isotope.pkgd.min.js?ver=3.0.6 (used by ratna-homepage.html, ratna-our-educators.html)
- [Case Addons] https://demo.casethemes.net/littleo/wp-content/plugins/case-addons/assets/js/libs/swiper/v8/swiper.min.js?ver=8.4.5 (used by ratna-homepage.html, ratna-parent-feedback.html)
- [Case Addons] https://demo.casethemes.net/littleo/wp-content/plugins/case-addons/assets/js/libs/waypoints.min.js?ver=2.0.5 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Case Addons] https://demo.casethemes.net/littleo/wp-content/plugins/case-addons/assets/js/main.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Case Addons] https://demo.casethemes.net/wp-content/plugins/case-addons/assets/js/libs/waypoints.min.js?ver=2.0.5 (used by ratna-gallery.html)
- [Contact Form 7] https://demo.casethemes.net/littleo/wp-content/plugins/contact-form-7/includes/js/index.js?ver=6.1.7 (used by ratna-contact-us.html, ratna-homepage.html)
- [Contact Form 7] https://demo.casethemes.net/littleo/wp-content/plugins/contact-form-7/includes/swv/js/index.js?ver=6.1.7 (used by ratna-contact-us.html, ratna-homepage.html)
- [Elementor] https://demo.casethemes.net/littleo/wp-content/plugins/elementor/assets/js/chunks/background-slideshow.min.js?ver=4.3.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [Elementor] https://demo.casethemes.net/littleo/wp-content/plugins/elementor/assets/js/chunks/background-video.min.js?ver=4.3.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [Elementor] https://demo.casethemes.net/littleo/wp-content/plugins/elementor/assets/js/chunks/lightbox-lightbox.min.js?ver=4.3.2 (used by ratna-homepage.html)
- [Elementor] https://demo.casethemes.net/littleo/wp-content/plugins/elementor/assets/js/frontend-modules.min.js?ver=4.3.2 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Elementor] https://demo.casethemes.net/littleo/wp-content/plugins/elementor/assets/js/frontend.min.js?ver=4.3.2 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Elementor] https://demo.casethemes.net/littleo/wp-content/plugins/elementor/assets/js/webpack.runtime.min.js?ver=4.3.2 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Elementor] https://demo.casethemes.net/littleo/wp-content/plugins/elementor/assets/lib/dialog/dialog.min.js?ver=4.9.3 (used by ratna-homepage.html)
- [Elementor] https://demo.casethemes.net/littleo/wp-content/plugins/elementor/assets/lib/share-link/share-link.min.js?ver=4.3.2 (used by ratna-homepage.html)
- [Elementor] https://demo.casethemes.net/wp-content/plugins/elementor/assets/js/chunks/background-slideshow.min.js?ver=4.3.2 (used by ratna-gallery.html)
- [Elementor] https://demo.casethemes.net/wp-content/plugins/elementor/assets/js/chunks/background-video.min.js?ver=4.3.2 (used by ratna-gallery.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/cookie.js?ver=1.4.1 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/distortion.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/gsap.min.js?ver=3.5.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/imagesloaded.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/jarallax.min.js?ver=1.1.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/jprelaoder.min.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/magnific-popup.min.js?ver=1.1.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/modernizr.min.js?ver=all (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/nice-select.min.js?ver=all (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/parallax-background.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/parallax-scroll.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/scroll-trigger.js?ver=3.10.5 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/split-text.js?ver=3.6.1 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/tilt.min.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/tweenmax.min.js?ver=2.1.2 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/libs/wow.min.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/js/theme.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/elements/widgets/js/Snap.svg.js?ver=0.4.1 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/elements/widgets/js/accordion.js?ver=1.0.0 (used by ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/elements/widgets/js/carousel.js?ver=1.0.0 (used by ratna-homepage.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/elements/widgets/js/elementor.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/elements/widgets/js/grid.js?ver=1.0.0 (used by ratna-homepage.html, ratna-our-educators.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/elements/widgets/js/pxl-countdown.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-homepage.html)
- [Littleo theme] https://demo.casethemes.net/littleo/wp-content/themes/littleo/woocommerce/js/woocommerce.js?ver=1.0.0 (used by ratna-contact-us.html, ratna-homepage.html)
- [Woo Smart plugins] https://demo.casethemes.net/littleo/wp-content/plugins/woo-smart-compare/assets/js/frontend.js?ver=6.7.0 (used by ratna-contact-us.html, ratna-homepage.html)
- [Woo Smart plugins] https://demo.casethemes.net/littleo/wp-content/plugins/woo-smart-compare/assets/libs/perfect-scrollbar/js/perfect-scrollbar.jquery.min.js?ver=6.7.0 (used by ratna-contact-us.html, ratna-homepage.html)
- [Woo Smart plugins] https://demo.casethemes.net/littleo/wp-content/plugins/woo-smart-compare/assets/libs/print/jQuery.print.js?ver=6.7.0 (used by ratna-contact-us.html, ratna-homepage.html)
- [Woo Smart plugins] https://demo.casethemes.net/littleo/wp-content/plugins/woo-smart-compare/assets/libs/table-head-fixer/table-head-fixer.js?ver=6.7.0 (used by ratna-contact-us.html, ratna-homepage.html)
- [Woo Smart plugins] https://demo.casethemes.net/littleo/wp-content/plugins/woo-smart-wishlist/assets/js/frontend.js?ver=6.2.0 (used by ratna-contact-us.html, ratna-homepage.html)
- [WooCommerce] https://demo.casethemes.net/littleo/wp-content/plugins/woocommerce/assets/js/frontend/add-to-cart.min.js?ver=11.1.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WooCommerce] https://demo.casethemes.net/littleo/wp-content/plugins/woocommerce/assets/js/frontend/order-attribution.min.js?ver=11.1.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WooCommerce] https://demo.casethemes.net/littleo/wp-content/plugins/woocommerce/assets/js/frontend/woocommerce.min.js?ver=11.1.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WooCommerce] https://demo.casethemes.net/littleo/wp-content/plugins/woocommerce/assets/js/jquery-blockui/jquery.blockUI.min.js?ver=2.7.0-wc.11.1.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WooCommerce] https://demo.casethemes.net/littleo/wp-content/plugins/woocommerce/assets/js/js-cookie/js.cookie.min.js?ver=2.1.4-wc.11.1.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WooCommerce] https://demo.casethemes.net/littleo/wp-content/plugins/woocommerce/assets/js/sourcebuster/sourcebuster.min.js?ver=11.1.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/dist/hooks.min.js?ver=f0f188028580e8dc1255 (used by ratna-contact-us.html, ratna-homepage.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/dist/i18n.min.js?ver=1dfe7db3940c23ea9216 (used by ratna-contact-us.html, ratna-homepage.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/imagesloaded.min.js?ver=5.0.0 (used by ratna-homepage.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/jquery/jquery-migrate.min.js?ver=3.4.1 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/jquery/jquery.min.js?ver=3.7.1 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/jquery/ui/core.min.js?ver=1.14.2 (used by ratna-contact-us.html, ratna-faq.html, ratna-homepage.html, ratna-our-educators.html, ratna-parent-feedback.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/jquery/ui/mouse.min.js?ver=1.14.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/jquery/ui/sortable.min.js?ver=1.14.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WordPress core] https://demo.casethemes.net/littleo/wp-includes/js/wp-emoji-release.min.js?ver=7.1.2 (used by ratna-contact-us.html, ratna-homepage.html)
- [WordPress core] https://demo.casethemes.net/wp-includes/js/jquery/jquery-migrate.min.js?ver=3.4.1 (used by ratna-gallery.html)
- [WordPress core] https://demo.casethemes.net/wp-includes/js/jquery/jquery.min.js?ver=3.7.1 (used by ratna-gallery.html)
- [WordPress core] https://demo.casethemes.net/wp-includes/js/wp-emoji-release.min.js?ver=7.1.2 (used by ratna-gallery.html)
