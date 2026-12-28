# Ratna's Kindergarten — localisation tools

## V6.5.0 CSS localisation (completed)

The six production pages use local stylesheets. The 35 downloaded stylesheets and 93 supporting CSS assets are stored in `public/littleo-vendor/`. The earlier CSS downloader is retained for reproducibility; do not rerun it unnecessarily after the accepted visual check.

## V6.6.0 JavaScript localisation (completed)

The six production pages now reference local JavaScript files in `public/littleo-js/`. The original source inventory contains 64 unique Littleo URLs: 58 unique script files were downloaded, while six domain-root WordPress paths returned 404. Those six references were mapped to the matching WordPress-relative resources available under the actual `/littleo/` installation prefix. The Contact page's emoji fallback setting was localised too.

The downloader remains available as `download-littleo-js.bat` or `node tools/localize-littleo-js.mjs`. It now tries a domain-root WordPress path first and, only if it fails, tries the same path below `/littleo/`. This fallback does not replace a valid root resource. The tool preserves script order/attributes, does not remove scripts, and writes a report plus JSON manifest.

The JS files are already local in this V6.6.0 release, so there is no need to rerun the downloader just to use the project. If you later add a new page or new remote script, update the manifest/source list and run the tool from the project root on a machine that can reach `demo.casethemes.net`.

## Current testing cautions

- Do not remove, combine, defer or reorder theme, WordPress, Elementor, WooCommerce, Woo Smart or Contact Form 7 scripts without checking the live interactions first.
- Contact Form 7 and WordPress AJAX/REST endpoints are not migrated to a Ratna backend.
- The 34 CSS 404 failures remain documented separately in `LITTLEO-CSS-DOWNLOAD-RESULTS.txt`.
- Run `npm ci` before `npm run dev` or `npm run build`. The portable archive intentionally excludes `node_modules/`.
