# Ganpati Bakers — Editorial Bakehouse Website (`CHIRAG-JINDANI/IIMB2`)

Responsive, multi-page static website built with semantic **HTML5**, custom **CSS3** design tokens, and modular **Vanilla JavaScript** — ready for **GitHub Pages** (`https://chirag-jindani.github.io/IIMB2/`).

## Pages Included
- `index.html` — Full-length storytelling homepage (ticker, sticky header + drawer, editorial hero, curved-arrow story chapters, staggered burgundy testimonials, 7-dot horizontal Menu Stars carousel, white black-bordered "talk of the town" press cards with article modal, CTA & footer)
- `about.html` — Bakehouse philosophy, ingredient provenance & live Daily Oven Schedule
- `menu.html` — Category filtering, Eggless toggle, live search, and slide-out persistent Bakehouse Tray
- `gallery.html` — Filterable lookbook grid with lightbox modal
- `contact.html` — Store hours, address card, and validated Custom Cake / Tray Inquiry form

## Swapping Your Own Photos, Testimonials & Menu Items
All content lives cleanly in [`assets/js/data.js`](assets/js/data.js):
1. Drop your food or cafe photos into `assets/images/` (e.g., `croissant.jpg`, `cafe-interior.jpg`).
2. Update the `image`, `testimonials`, `menuItems`, `pressFeatures`, or `galleryItems` entries in `assets/js/data.js`.
3. Update `index.html` hero/story `<img>` `src` attributes if replacing starter SVG art plates with photos.

## Deploying to GitHub Pages
```bash
git push -u origin main
```
Then on GitHub (`github.com/CHIRAG-JINDANI/IIMB2`), open **Settings → Pages → Build and deployment**, select **Deploy from a branch** (`main` / `/ (root)`), and save.
