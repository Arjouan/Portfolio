# Architecture

A static site: plain HTML, CSS and JavaScript, no build step, no framework. Hosted on GitHub Pages.

## Files

| File | Role |
|------|------|
| `index.html` + `home.css` + `home.js` | Homepage and its scroll scenes |
| `projects.html`, `profile.html`, `404.html` + `pages.css` + `script.js` | The other pages |
| `styles.css` | Shared by every page: colours, type, top bar, buttons, internship rows, contact |
| `assets/world-geo.js` | World map as `window.WORLD_GEOJSON`, used by both globes and the Meridian chart |
| `assets/fonts/` | Self-hosted Space Grotesk and Sora |
| `sw.js`, `manifest.webmanifest` | Offline cache and install metadata |

The top bar and contact section are repeated in each HTML file.

## Homepage scenes (`home.js`)

- **Globe and Nexum** share one pinned stage (`#stage`); `tick()` turns the scroll position into the camera dive and the pixel iris. The dots are WebGL points, the route is 2D canvas.
- The globe flies Singapore to Montréal once, then keeps turning (`spin`). It can be dragged. It pauses during the dive.
- **Meridian**: `drawChart()` sails a ship along `COURSE`, with dates from the app's sample voyage.
- **R-Type**: `drawArcade()`, original pixel art, steered by the pointer.
- The pinned version needs a screen of at least 861 x 560 (`.cinema` on `<html>`). Smaller screens and reduced motion get the same sections stacked; with reduced motion the globe stays still unless dragged.
- Scenes only draw while they are on screen.

## Projects and profile (`pages.css`, `script.js`)

- Each project is a `<section class="project" id="...">` that sets its own `--ink`, `--soft`, `--rule` and background. Add `flagship` for a full-width title.
- `initGlobe()` draws the profile globe at about 30 frames a second, only while visible.
- `initRepos()` lists recent GitHub repositories and falls back to a link.

## Languages

- The choice is stored in `localStorage["siteLang"]` and shared by all pages; a first visit follows the browser language.
- Homepage: `data-t`, `data-t-alt`, `data-t-label`. English is read from the HTML, French from `FR` in `home.js`.
- Other pages: `data-i18n` (text), `data-i18n-html` (markup), `data-i18n-attr` (attribute). Both languages are in `translations` in `script.js`, so English edits there must be made in the HTML too.

## Offline cache

HTML, CSS and JS are network-first; images and fonts are cache-first. If an image changes but keeps its name, bump `CACHE` in `sw.js`.
