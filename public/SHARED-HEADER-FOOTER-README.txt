RATNA'S KINDERGARTEN — SHARED HEADER & FOOTER

Reusable site-wide files:
- public/shared/header.html — approved homepage header/navigation
- public/shared/footer.html — approved homepage footer
- public/shared-layout.js — loads both partials into every page slot

Integrated pages:
- ratna-homepage.html
- ratna-gallery.html
- ratna-contact-us.html

To change the menu or footer in future, edit the relevant shared HTML partial only. All integrated pages will use the same markup. The loader maps homepage section links to /ratna-homepage.html#section when used from any page.

For any new static HTML page, add these two slots where the header/footer should appear:
<div id="shared-site-header"></div>
<div id="shared-site-footer"></div>
Then include <script src="/shared-layout.js"></script> near the start of body. Keep shared stylesheets (post-12.css and post-1895.css) loaded on that page.
