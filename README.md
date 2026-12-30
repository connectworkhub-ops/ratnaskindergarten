# Ratna's Kindergarten — V6.9.0

A Next.js implementation for Ratna's Kindergarten, Panvel, Navi Mumbai.

## Stack

- Next.js 15 App Router
- React 19
- Poppins typography (weights 300–800)
- Lucide React icons
- Project-owned shared components and CSS

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

Vercel settings should use the Next.js framework preset, the repository root as the Root Directory, and automatic/default build, install and output settings. Do not type the word `Default` into a command field or enable overrides with that value.

## Pages

- `/` — Home
- `/our-educators` — Our Educators
- `/parent-feedback` — Parent Feedback
- `/gallery` — Gallery
- `/faq` — FAQs
- `/contact-us` — Contact Us

## Current scope notes

- The exact approved Ratna's Kindergarten logo assets are retained.
- Current photos and decorative media are intentionally retained as temporary content. Review `docs/IMAGE-REPLACEMENT-TODO.md` and replace them with free/owned/licensed images before the final release.
- Educator portraits and profile labels remain placeholders until the school supplies approved names, designations and photographs.
- Parent feedback cards do not contain invented testimonials. Approved feedback can be added only after permission is obtained.
- FAQ answers remain temporary placeholder copy pending the school's approved answers.
- Enquiry forms are UI previews only and do not submit or store data. A form backend / notification service must be connected separately.

## Source and licensing hygiene

This release replaces the previous exported theme pages with original React page components and a project-owned stylesheet. It does not include the previous theme/plugin CSS, JavaScript bundles, WordPress export markup, Elementor assets or Pro icon-font package.

The repository should remain private until the previous public Git history has been addressed. Removing files in a new commit does not remove their copies from earlier commits. Before using a public repository, publish this clean release to a new repository or arrange a proper history cleanup, and confirm licences for any retained photographs/artwork.

## V6.9.0 source validation

The release's source audit passes for the known Littleo, Elementor, Case Addons, WordPress and Font Awesome Pro markers. JavaScript/JSX syntax and the main stylesheet were parsed successfully, and all literal local image/font asset paths in the app source were checked. A production `next build` has not yet been completed in the preparation environment because the npm package cache was incomplete and network access was unavailable; run the build locally or let Vercel install dependencies before merging this release.
