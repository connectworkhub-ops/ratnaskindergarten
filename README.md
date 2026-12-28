# Ratna's Kindergarten Website — V6.8.2

A Next.js-based website project for Ratna's Kindergarten, Panvel / Navi Mumbai.

## Current release

**V6.8.2 — UI/UX corrections, shared footer icon consistency and scroll-progress update.**

This release includes:

- Shared responsive navigation and common header/footer partials across the six HTML pages.
- Corrected Home-page CTA destinations and hidden Learn More / subscription elements.
- Updated Contact Us email address: `connect.workhub@gmail.com`.
- Semantic page heading hierarchy and improved meaningful image alternative text.
- Removal of the eight confirmed-unused historical Littleo decorative image URL declarations.
- Consistent footer social icon font classes across pages.
- Shared scroll-progress behaviour on Home, Contact Us, Our Educators, Parent Feedback, FAQs and Gallery.
- Home-page More Learning Stories and Read More CTAs hidden while retaining their surrounding content.

## Project structure

- `public/ratna-homepage.html` — Home page and Admissions section.
- `public/ratna-our-educators.html` — Our Educators.
- `public/ratna-parent-feedback.html` — Parent Feedback.
- `public/ratna-faq.html` — FAQs.
- `public/ratna-gallery.html` — Gallery.
- `public/ratna-contact-us.html` — Contact Us.
- `public/shared/` and `public/shared-layout.js` — shared header/footer and shared page behaviour.
- `public/ratna-assets/`, `public/images/`, `public/logo/`, `public/illustrations/` — project images and brand assets.
- `src/app/` — Next.js app routes, layout and global CSS.
- `tools/` — maintenance, audit and validation scripts.

## Run locally

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Then open `http://localhost:3000`. The root route redirects to `/ratna-homepage.html`.

The production build command is available but has not been run for this release in the current working session:

```bash
npm run build
```

## Deferred work / known limitations

- Home and Contact Us forms have not yet been connected to a Ratna-owned backend. Submission storage and email delivery are not verified. Backend integration is planned as the first task after UI/UX completion.
- FAQ answers, educator profile content, parent testimonials and gallery captions remain placeholders / existing copy pending approved school content.
- Form labels, field validation and accessible error messaging are deferred to the forms phase.
- Header/footer typography and spacing are deferred to a separate review.
- Google Fonts and the related typography/performance review remain unchanged.
- Live browser regression testing and a Next.js production build remain to be completed before deployment.

## Public repository and third-party asset notice

This project currently includes local assets under `public/littleo-vendor/`, `public/littleo-css/` and `public/littleo-js/`, including Littleo / Elementor-related files and Font Awesome Pro font assets. **Before distributing this repository publicly, confirm that the applicable theme, plugin and font licences permit public redistribution of those files.** If redistribution is not permitted, replace or exclude the affected assets using a licence-compliant approach before publishing.

Do not commit environment files, API credentials, passwords, private keys or other secrets. `.gitignore` excludes `.env` and `.env.*` files by default.
