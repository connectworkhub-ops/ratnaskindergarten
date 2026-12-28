import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const publicDir = path.join(root, 'public');
const pageFiles = [
  'ratna-homepage.html',
  'ratna-our-educators.html',
  'ratna-parent-feedback.html',
  'ratna-faq.html',
  'ratna-gallery.html',
  'ratna-contact-us.html',
];
const errors = [];
const read = (file) => fs.readFileSync(file, 'utf8');
const count = (text, regex) => [...text.matchAll(regex)].length;

for (const pageFile of pageFiles) {
  const html = read(path.join(publicDir, pageFile));
  if (count(html, /<h1\b/gi) !== 1) errors.push(`${pageFile}: expected exactly one H1`);
  if (count(html, /<h2\b/gi) < 1) errors.push(`${pageFile}: expected at least one H2`);
  if (count(html, /<main\b/gi) !== 1 || !/<main\b[^>]*id=["']pxl-content-main["']/i.test(html)) {
    errors.push(`${pageFile}: expected one existing main landmark`);
  }
  if (!html.includes('uiux-v6-8-2.css?v=6.8.2')) errors.push(`${pageFile}: missing V6.8.2 heading stylesheet`);
  for (const imgTag of html.match(/<img\b[^>]*>/gi) ?? []) {
    if (!/\balt\s*=/.test(imgTag)) errors.push(`${pageFile}: an image is missing an alt attribute`);
  }
}

const home = read(path.join(publicDir, 'ratna-homepage.html'));
const ctaChecks = [
  ['REQUEST ADMISSION', '/ratna-homepage.html#enquiry'],
  ['ENROLL NOW', '/ratna-homepage.html#enquiry'],
  ['MEET OUR EDUCATORS', '/our-educators/'],
  ['PARENT ENQUIRIES', '/contact-us/'],
  ['ASK MORE QUESTIONS', '/faq/'],
];
const anchors = home.match(/<a\b[\s\S]*?<\/a>/gi) ?? [];
for (const [label, href] of ctaChecks) {
  const anchor = anchors.find((item) => item.includes(label));
  if (!anchor || !anchor.includes(`href="${href}"`)) errors.push(`Home CTA mismatch: ${label}`);
}
if (!/id=["']enquiry["']/.test(home)) errors.push('Admissions enquiry target is missing');
const learnMore = home.match(/<div\b[^>]*elementor-element-f2b59c3[^>]*>/i)?.[0] ?? '';
if (!/\bhidden\b/.test(learnMore) || !/aria-hidden=["']true["']/.test(learnMore) || !/display\s*:\s*none/i.test(learnMore)) {
  errors.push('Home Learn More button is not hidden accessibly');
}

const footer = read(path.join(publicDir, 'shared', 'footer.html'));
if (/elementor-element-220b171|mc4wp-form|Subscribe|type=["']email["']/i.test(footer)) {
  errors.push('Shared footer newsletter form is still present');
}

const contact = read(path.join(publicDir, 'ratna-contact-us.html'));
if (!contact.includes('connect.workhub@gmail.com') || !contact.includes('mailto:connect.workhub@gmail.com')) {
  errors.push('Contact email address or mailto link is incorrect');
}
if (contact.includes('School email to be updated')) errors.push('Old Contact Us email placeholder remains');

const themeCss = read(path.join(publicDir, 'littleo-css', 'theme-style.css'));
if (themeCss.includes('demo.casethemes.net/littleo/wp-content/themes/littleo/assets/img/')) {
  errors.push('A retired Littleo decorative image URL remains in active theme CSS');
}

const pkg = JSON.parse(read(path.join(root, 'package.json')));
const lock = JSON.parse(read(path.join(root, 'package-lock.json')));
if (pkg.version !== '6.8.2' || lock.version !== '6.8.2' || lock.packages?.['']?.version !== '6.8.2') {
  errors.push('Project package versions do not match 6.8.2');
}

if (errors.length) {
  console.error('V6.8.2 UI/UX validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('V6.8.2 UI/UX source validation passed for all six pages.');
  console.log('Note: the separate More Learning Stories CTA still uses its legacy /blog-grid/ destination pending owner direction.');
  console.log('No production build or deployment was performed by this script.');
}
