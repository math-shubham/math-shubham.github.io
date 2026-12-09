# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal academic website (CV / research profile) for a doctoral researcher in computational mathematics. It is plain static HTML, CSS and JS: there is no package manager, no build step, no framework, no linter and no tests. **`dist/` is the source**, so edit the files in it directly.

## Layout

- `dist/index.html`: the whole page. It has a masthead nav, then a hero, then `#research`, `#papers`, `#teaching`, a background section, and `#contact`. Nav links and buttons point at these anchor IDs, so keep them in sync when you rename or add a section.
- `dist/styles.css`: all styling. Design tokens (colors and the serif, sans and mono font stacks) are CSS custom properties on `:root`. PT Serif is self-hosted from `assets/`, and `index.html` preloads the regular weight.
- `dist/site.js`: progressive enhancement for the hero "Flow field" figure only. The streamlines/vorticity toggle (`.modes`) is `hidden` in the HTML and revealed by JS. Clicking a button swaps `#field-image` to `assets/<data-view>.webp`, and updates the alt text, the legend label, and the `.signed` legend class from the `views` map. To add a view you need a `<button data-view="x">`, an `assets/x.webp`, and a `views.x` entry.
- `dist/assets/`: images, fonts (with license), and the downloadable `shubham-upadhyay-cv.pdf`, which the "Download CV" link targets. The PDF is built elsewhere and only copied in here.

## Preview and deploy

```bash
python3 -m http.server -d dist 8000   # preview at http://localhost:8000
```

Live at https://math-shubham.github.io/ (GitHub repo `math-shubham/math-shubham.github.io`). Pushing to `main` runs `.github/workflows/pages.yml`, which publishes `dist/` to GitHub Pages.

SEO: `index.html` has the canonical URL, Open Graph tags and a schema.org `Person` JSON-LD block, and `dist/` has `robots.txt` and `sitemap.xml`. Keep the JSON-LD in step with the visible page content, and bump `<lastmod>` in `sitemap.xml` after meaningful edits. If the site URL ever changes, update it in all of these places.

`.openai/` (an older hosting config) is gitignored.
