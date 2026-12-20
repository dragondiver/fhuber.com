# fhuber.com

[English version](README.md)

Florians Blog über Projekte und Arbeitsweise, auf Deutsch und Englisch.
Statische Seite mit [Astro](https://astro.build), gehostet auf GitHub Pages.

```bash
npm install
npm run dev      # Vorschau auf http://localhost:4321, zeigt auch Entwürfe
npm run build    # prüft Übersetzungen und baut nach dist/
```

- Neuen Beitrag schreiben: [docs/beitrag-schreiben.md](docs/beitrag-schreiben.md)
- Domain und DNS: [docs/domain.md](docs/domain.md)
- Feste Texte (Startseite, Menü, Projekte): `src/i18n.ts`
- Gestaltung: `src/styles/global.css` (Instrument Sans, IBM Plex Mono, Orange als einziger Akzent)

Die Schriften kommen aus npm (`@fontsource…`) und werden von der Seite selbst
ausgeliefert. Kein Aufruf zu Google Fonts, keine Cookies. Seitenaufrufe zählt
GoatCounter, ohne Cookies und ohne IP-Adressen: [docs/goatcounter.md](docs/goatcounter.md),
für Leser auf `/datenschutz/` und `/en/privacy/`.

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE).

Die MIT-Lizenz gilt nicht für die Texte und Bilder des Blogs. Sie sind © Florian Huber, alle Rechte vorbehalten. Gemeint sind die Beiträge und Bilder in `src/content/`, `src/assets/` und `public/` sowie die Texte der Seiten in `src/pages/`, `src/components/` und `src/i18n.ts`.

Eine Ausnahme: Der Schaltplan `src/content/posts/de/ki-telefon-auf-dem-raspberry-pi-schaltplan.png` ist von Uwe Schwöbel, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Quelle: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schaltplan_FeAp611.png).
