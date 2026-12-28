import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const publicDir = path.join(root, 'public');
const pages = [
  'ratna-homepage.html',
  'ratna-contact-us.html',
  'ratna-our-educators.html',
  'ratna-parent-feedback.html',
  'ratna-faq.html',
  'ratna-gallery.html',
];
const versionToken = '6.8.1-menu-canonical-02';
const failures = [];
const read = (file) => fs.readFileSync(file, 'utf8');
const assert = (condition, message) => {
  if (!condition) failures.push(message);
};

const header = read(path.join(publicDir, 'shared', 'header.html'));
const sharedLoader = read(path.join(publicDir, 'shared-layout.js'));
const canonicalCss = read(path.join(publicDir, 'shared', 'mobile-navigation.css'));
const themeJs = read(path.join(publicDir, 'littleo-js', 'littleo', 'wp-content', 'themes', 'littleo', 'assets', 'js', 'theme.js'));
const caseiconCssPath = path.join(publicDir, 'littleo-vendor', 'wp-content', 'themes', 'littleo', 'assets', 'css', 'caseicon.css');

assert(header.includes('id="pxl-header-mobile"'), 'Shared header has no mobile header root.');
assert(header.includes('data-ratna-nav-managed="true"'), 'Shared header is not marked as Ratna-managed.');
assert(header.includes('class="pxl-header-menu" data-ratna-nav-managed="true"'), 'Shared mobile drawer is not marked as Ratna-managed.');
assert(canonicalCss.includes('.pxl-header-menu.active'), 'Canonical CSS has no open-drawer state.');
assert(canonicalCss.includes('body.body-overflow'), 'Canonical CSS does not lock background-page scrolling while the drawer is open.');
assert(canonicalCss.includes('.pxl-header-menu.active + .pxl-header-menu-backdrop'), 'Canonical CSS has no backdrop open state.');
assert(canonicalCss.includes('#pxl-header-mobile.pxl-header-mobile-fixed'), 'Canonical CSS has no explicit sticky mobile-header state.');
assert(canonicalCss.includes('position: fixed !important;'), 'Canonical CSS does not restore fixed positioning in sticky state.');
assert(canonicalCss.includes('border-right: 1.5px solid currentColor'), 'Submenu indicators are not independent of missing icon fonts.');
assert(sharedLoader.includes('window.RATNA_SHARED_MOBILE_NAVIGATION = true;'), 'Shared loader does not claim mobile navigation synchronously.');
assert(sharedLoader.includes(`/shared/mobile-navigation.css?v=${versionToken}`), 'Shared loader does not load the versioned canonical menu CSS.');
assert(sharedLoader.includes(`/littleo-vendor/wp-content/themes/littleo/assets/css/caseicon.css?v=${versionToken}`), 'Shared loader does not ensure the Caseicon stylesheet exists on all pages.');
assert(sharedLoader.includes('currentPageByPath'), 'Shared loader does not resolve the current menu item per page.');
assert(sharedLoader.includes("matchingLinks.find((anchor) => anchor.closest('.sub-menu'))"), 'Home current-item resolution does not preserve its original nested menu structure.');
assert(sharedLoader.includes('aria-current'), 'Current-page navigation state is not accessible.');
for (const [route, label] of [
  ['/ratna-homepage.html', 'Home'],
  ['/ratna-contact-us.html', 'Contact'],
  ['/ratna-our-educators.html', 'Our Educators'],
  ['/ratna-parent-feedback.html', 'Parent Feedback'],
  ['/ratna-faq.html', 'FAQs'],
  ['/ratna-gallery.html', 'Gallery'],
]) {
  assert(sharedLoader.includes(`'${route}': '${label}'`), `Current-page mapping missing ${route} → ${label}.`);
}
assert(sharedLoader.includes('await loadSharedHeaderStyles();'), 'Shared loader does not wait for shared styles.');
assert(themeJs.includes('window.RATNA_SHARED_MOBILE_NAVIGATION === true'), 'Littleo legacy menu initializer is not guarded.');
assert(fs.existsSync(caseiconCssPath), 'Caseicon CSS asset is missing.');

const mobileStart = header.indexOf('id="pxl-header-mobile"');
const mobileMarkup = mobileStart >= 0 ? header.slice(mobileStart) : '';
const expandables = (mobileMarkup.match(/menu-item-has-children/g) || []).length;
assert(expandables === 3, `Expected 3 expandable mobile menu groups; found ${expandables}.`);
for (const label of ['Admissions', 'Our Educators', 'Parent Feedback', 'FAQs', 'Gallery']) {
  assert(mobileMarkup.includes(label), `Mobile menu has no ${label} entry.`);
}

for (const page of pages) {
  const source = read(path.join(publicDir, page));
  assert(source.includes('id="shared-site-header"'), `${page}: shared header slot missing.`);
  assert(source.includes('id="shared-site-footer"'), `${page}: shared footer slot missing.`);
  assert(source.includes(`/shared-layout.js?v=${versionToken}`), `${page}: versioned shared loader missing.`);
  if (source.includes('/littleo-js/littleo/wp-content/themes/littleo/assets/js/theme.js')) {
    assert(source.includes(`/littleo-js/littleo/wp-content/themes/littleo/assets/js/theme.js?v=${versionToken}`), `${page}: versioned Littleo theme script missing.`);
  }
}

const gallery = read(path.join(publicDir, 'ratna-gallery.html'));
assert(!gallery.includes('.pxl-header-mobile-search, .pxl-hidden-template-31'), 'Gallery still has a page-only rule hiding the shared mobile search row.');

if (failures.length) {
  console.error('Mobile navigation validation FAILED:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Mobile navigation source validation passed for ${pages.length} pages.`);
console.log('All pages use one shared header/footer and one versioned mobile-menu controller/stylesheet.');
console.log('All pages load the Caseicon dependency or reuse its existing stylesheet.');
console.log('Submenu indicators are font-independent; inner-page current state and sticky positioning are covered.');
console.log('Admissions is a homepage enquiry-section link, not a separate HTML page.');
