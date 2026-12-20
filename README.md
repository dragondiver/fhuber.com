# fhuber.com

[Deutsche Fassung](README.de.md)

Florian's blog about projects and ways of working, in German and English.
A static site made with [Astro](https://astro.build), hosted on GitHub Pages.

```bash
npm install
npm run dev      # preview at http://localhost:4321, also shows drafts
npm run build    # checks translations and builds to dist/
```

- Write a new post: [docs/beitrag-schreiben.md](docs/beitrag-schreiben.md) (German)
- Domain and DNS: [docs/domain.md](docs/domain.md) (German)
- Fixed texts (home page, menu, projects): `src/i18n.ts`
- Design: `src/styles/global.css` (Instrument Sans, IBM Plex Mono, orange as the only accent)

The fonts come from npm (`@fontsource…`) and the site serves them itself. No call to
Google Fonts, no cookies. GoatCounter counts page views, without cookies and without IP addresses:
[docs/goatcounter.md](docs/goatcounter.md) (German). The privacy pages for readers are at `/datenschutz/` (German) and `/en/privacy/` (English).

## Licence

The code is under the [MIT licence](LICENSE).

The MIT licence does not cover the texts and images of the blog. These are © Florian Huber, all rights reserved. That means the posts and images in `src/content/`, `src/assets/` and `public/`, and the texts of the pages in `src/pages/`, `src/components/` and `src/i18n.ts`.

One exception: the circuit diagram `src/content/posts/de/ki-telefon-auf-dem-raspberry-pi-schaltplan.png` is by Uwe Schwöbel, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Source: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schaltplan_FeAp611.png).
