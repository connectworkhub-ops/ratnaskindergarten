# Ratna’s Kindergarten — Littleo Dependency Audit (V6.3.4)

**Audit basis:** the exact V6.3.4 project archive supplied in this conversation. This is an inventory only; the site pages, HTML, CSS and JavaScript have not been changed in this audit package.

## Executive summary

- **83 unique Littleo-hosted image/media files** are referenced by current HTML/CSS/JS. These include photos, doodles, banner artwork and CSS background images.
- **35 unique Littleo-hosted stylesheet URLs** remain referenced.
- **59 unique Littleo-hosted JavaScript URLs** remain referenced.
- **7 WordPress API/feed URLs** remain in the source.
- Plugin/theme/WordPress-core resources are included in the stylesheet and JavaScript totals where applicable.
- The project already contains **16 local raster/vector image assets** (including Gallery photos, Ratna logos and the children illustration).

The current site is therefore **not yet independent of Littleo**. Images are a major visible dependency, but CSS/JS and several page-specific Elementor stylesheets are also remote.

## 1. Image and decorative asset inventory

The full deduplicated URL list, local target path and source files are in `tools/littleo-media-manifest.json`. The included downloader script stores these assets under `public/ratna-assets/media/` and rewrites matching HTML/CSS/JS references only after each asset downloads successfully.

| Page / source | Littleo-hosted image references |
|---|---:|
| `ratna-homepage.html` | 66 |
| `ratna-gallery.html` | 6 |
| `ratna-contact-us.html` | 15 |
| `ratna-faq.html` | 6 |
| `ratna-our-educators.html` | 14 |
| `ratna-parent-feedback.html` | 7 |
| `shared/footer.html` | 1 |

### Important image groups

- **Shared inner-page banner (used on Gallery, Contact, FAQ, Our Educators and Parent Feedback):** `p-img1.png`, `effect2.png`, `effect3.svg`, `effect4.png`, `effect5.png`, `effect6.png` — six unique files shared across five pages.
- **Contact-only artwork:** `contact-effect1.png`, `contact-effect2.png`, `contact-effect3.png`, plus shared banner artwork and a few homepage decorative effects.
- **Our Educators:** eight team-card photographs (`ab-img6`–`ab-img9` and `team-img2`–`team-img4`, `team-img6`) plus the shared banner.
- **Parent Feedback:** shared banner plus `h3-effect2.png`. Parent reviews remain placeholders; do not treat Littleo demo photos/names as Ratna parent testimonials.
- **Gallery:** the 12 Gallery photographs are already local under `public/images/gallery/`. Its remaining Littleo image dependencies are the six common banner files.
- **Footer:** `ft-effect1.png` is still Littleo-hosted in `public/shared/footer.html`.
- **Homepage:** 62 distinct image/media references appear directly in the homepage HTML, with additional CSS background images in `post-1893.css` and `post-73.css`.

## 2. Stylesheet dependencies

**35 unique stylesheet URLs** still point to Littleo. Some related stylesheets are already copied into `public/littleo-css/`, but some pages still request the remote URL, and some page-specific stylesheets are not bundled locally.

Known missing page-specific Elementor stylesheets include:
- `post-1608.css` — Contact page
- `post-1778.css` — FAQ page
- `post-1299.css` — Our Educators page
- `post-1769.css` — Parent Feedback page
- `post-1235.css` and `custom-lightbox.min.css` — shared/page template dependencies referenced from some pages

Other CSS URLs still use Littleo plugin/theme paths, including Elementor frontend/icon/animation CSS, Case Addons, theme base/style, icons, and WooCommerce/compare/wishlist styles. Existing local CSS copies should be wired locally where suitable; missing files need to be acquired or replaced with equivalent project-owned styling.

## 3. JavaScript dependencies

**59 unique JavaScript URLs** still point to Littleo. These include jQuery, Elementor frontend, Case Addons, Littleo theme scripts and widget scripts. Some are needed for sticky navigation, animation, accordion and carousel behaviour.

The source also still contains WooCommerce, compare, wishlist and demo-related script references on pages where those features are not part of Ratna’s website. These should be reviewed and removed rather than downloaded blindly. Keep only scripts required by visible site features.

## 4. WordPress/demo endpoints and links

**7 API/feed endpoints** remain in the homepage source (oEmbed, REST API, feeds and XML-RPC metadata). There are also demo-page paths such as the Littleo home, cart, wishlist and pagination references. These are not image assets and should be cleaned or replaced with Ratna-local links.

## 5. Fonts

The pages also reference Google Fonts (Roboto, Roboto Slab and Urbanist, plus Quicksand in some original theme references). These are not hosted on Littleo, but they are still external runtime dependencies. We can keep Google Fonts temporarily or self-host the licensed font files as a later independence step.

## 6. Recommended order of work

1. **Localise media first.** Run `download-littleo-media.bat` from the extracted project root. It downloads every referenced Littleo image/media file and rewrites successful references to the local `public/ratna-assets/media/` folder. Existing local Gallery photos and Ratna logos are preserved.
2. **Localise stylesheets next.** Replace remaining remote `href` values with existing local CSS where available; acquire the missing page-specific Elementor CSS or rebuild only the missing rules based on the page reference. Avoid changing approved page layouts.
3. **Localise/replace JavaScript.** Download only required runtime libraries and remove unneeded WooCommerce, compare, wishlist, demo-toolbar and unused WordPress scripts.
4. **Remove WordPress/demo URLs.** Replace leftover Littleo internal navigation/API links with Ratna-local routes or remove obsolete metadata/endpoints.
5. **Self-host fonts if required.** Make a final external-network audit and test pages with the network disconnected.

## 7. Important limitation in this audit environment

The archive and every reference were inspected locally. The runtime used to create this report could not resolve `demo.casethemes.net` from its network, so the original image bytes could not be downloaded into this ZIP during this turn. The included Node downloader is intended to run on the user’s Windows machine, where the Littleo demo URLs are reachable in Chrome. It will log any URLs that return 404 or fail. It does not silently substitute images.

## 8. Files included

- `tools/littleo-media-manifest.json` — 83 unique image/media URLs and their proposed local destination/source-file references.
- `tools/localize-littleo-media.mjs` — Node.js downloader and safe reference rewriter.
- `download-littleo-media.bat` — Windows launcher.
- `LITTLEO-DEPENDENCY-AUDIT-V6.3.4.md` — this report.

No page content, shared header/footer, CSS, JavaScript or route has been changed by this audit toolkit.