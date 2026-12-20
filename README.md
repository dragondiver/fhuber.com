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
