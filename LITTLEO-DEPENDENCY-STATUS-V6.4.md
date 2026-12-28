# Littleo dependency status — Ratna's Kindergarten V6.4.0

## Local image status

- Download manifest size: 83 unique media files
- Files present under `public/ratna-assets/media/`: 83
- SHA-256 verified against the user-provided download results: 83/83
- Hash mismatches or missing files: 0
- Broken local media references in project source: 0
- Remaining remote Littleo image URLs in active public source: 0
- Existing Gallery images remain under `public/images/gallery/`; Ratna logos remain under `public/logo/`.

## Remaining external Littleo references

Across the six production HTML files, there are 106 unique URLs on `demo.casethemes.net/littleo` still referenced. These are not image uploads:

- CSS URLs: 35
- JavaScript URLs: 59
- Other metadata, WordPress/plugin endpoints and non-CSS/JS links: 12

These include theme stylesheets, Elementor page-specific CSS, icon/font styles, theme scripts and residual WordPress/plugin resources. They remain for the next localisation phase; they have deliberately not been replaced in V6.4.0 to avoid changing page rendering or interactive behaviour during the image-only release.

## Local files still to review in the next phase

The existing `public/littleo-css/` folder contains the CSS files already captured locally. Some pages still reference equivalent CSS from Littleo instead of those local copies. Other page-specific stylesheets (for example Contact, FAQ, Our Educators and Parent Feedback CSS) still need to be collected and checked before references can be switched.

## External services not hosted by Littleo

Google Fonts, Google Maps and standards-based W3C/SVG namespace URLs are separate dependencies. They are not included in the Littleo-hosted URL counts above.

## Validation notes

- The media downloader result provided by the user reports 83 successful downloads and 0 failures.
- V6.4.0 rechecks the SHA-256 values and every local media reference.
- No CSS, JavaScript or page layout was changed as part of image localisation, apart from changing image path prefixes.
- Production build and browser visual testing were not performed.
