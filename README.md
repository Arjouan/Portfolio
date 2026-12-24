# Arnaud Jouan — Portfolio

A personal portfolio built with plain HTML, CSS, and JavaScript — no framework and no build step. It presents my profile, projects, internship experience, certifications, and contact options across a responsive landing page, a detailed profile page, and a dedicated projects page.

**Live:** https://arjouan.github.io/Portfolio/

## Features

- **Bilingual (EN / FR)** with a language toggle; preference is remembered and the browser language is auto-detected on first visit.
- **Night globe** on the homepage that flies from Singapore to Montréal, then keeps turning; drag to spin it.
- **Scroll-driven project scenes:** a Nexum profile switcher, a Meridian voyage on a nautical chart, and a small R-Type arcade scene.
- **Responsive and accessible:** simpler stacked scenes on phones, keyboard focus states, and reduced-motion support.
- **Live GitHub section** on the projects page that fetches recent public repositories.
- **Installable PWA** with offline support via a service worker.
- **SEO ready:** Open Graph / Twitter preview card, canonical URLs, `sitemap.xml`, `robots.txt`, and JSON-LD structured data.
- **Privacy-friendly analytics** (GoatCounter — no cookies).
- **Self-contained:** fonts are self-hosted and the globe geometry is bundled locally, so there are no third-party runtime dependencies (other than optional analytics).

For a detailed breakdown of how everything fits together, see [ARCHITECTURE.md](ARCHITECTURE.md).

## Project structure

- `index.html` — homepage: globe, Nexum, Meridian and R-Type scenes, internships, contact
- `projects.html` — every project in detail + live GitHub repositories
- `profile.html` — detailed profile (internships, education, leadership, skills, certifications)
- `styles.css` — shared colours, type, top bar, buttons and contact section
- `home.css`, `home.js` — homepage only (scroll scenes and its EN/FR text)
- `pages.css`, `script.js` — projects, profile and 404 (EN/FR text, globe, GitHub fetch)
- `sw.js` — service worker (offline cache)
- `manifest.webmanifest` — PWA manifest
- `sitemap.xml`, `robots.txt` — SEO
- `favicon.svg`, `favicon.png`, `apple-touch-icon.png`, `icon-maskable.png` — icons
- `assets/`
  - `fonts/` — self-hosted Space Grotesk & Sora (woff2 + `fonts.css`)
  - `logos/` — company, school, and certification logos
  - `world-geo.js` — bundled world geometry for the globe
  - `og-image.png` — social preview card
  - `CV/` — CV (PDF)

## Running locally

Serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Note: open the site through a server, not directly from disk: the homepage script is a module, which browsers block over `file://`.

## Deployment

Hosted on **GitHub Pages** from the `Portfolio` repository. Pushing to the default branch rebuilds and publishes the site automatically.

## Author

**Arnaud Jouan** — [GitHub](https://github.com/Arjouan) · [LinkedIn](https://www.linkedin.com/in/arnaudjouan)
