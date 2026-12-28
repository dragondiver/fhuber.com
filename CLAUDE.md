# fhuber.com

Florians Blog, Astro, öffentliches Repo. Push nach `main` veröffentlicht nach etwa einer Minute auf https://fhuber.com.

README.md ist Englisch, README.de.md ist Deutsch. Eine Änderung an der einen gehört im selben PR in die andere.

## Texte

- Jeder Beitrag liegt zweimal vor, `src/content/posts/de/<slug>.md` und `src/content/posts/en/<slug>.md`, mit demselben Slug. `scripts/check-translations.mjs` bricht den Build ab, wenn eine Sprache fehlt.
- Der deutsche Text entsteht im Gespräch mit Florian, aus seinen Sätzen und Korrekturen. Nichts über ihn erfinden: keine Gefühle, keine Gründe, keine Zahlen ohne Beleg.
- Alle Texte gehen durch den Skill `humanizer`. Titel beschreiben den Inhalt, ohne Effekt.
- Rückblicke nur für große Schritte.

## Arbeitsteilung (seit 28.11.2026)

- Englische Fassung, Bilder und CSS können an einen Agenten im Hintergrund gehen (allgemeiner Agent, ein Auftrag pro Aufgabe). Er arbeitet in diesem Checkout, ohne Worktree und ohne Branch, und committet nichts.
- Vor dem Veröffentlichen eines neuen Beitrags oder einer neuen Seite läuft der Agent `blog-verifier`. Seine wichtigen Auflagen werden vor dem Push eingearbeitet. Bei Tippfehlern und einzelnen Zahlen läuft er nicht.
- Veröffentlicht wird erst nach Florians Ja zu genau diesem Stand.

## Entwürfe und Privates

- Das Repo ist öffentlich. Unveröffentlichte Entwürfe bleiben uncommittet, `draft: true` allein reicht nicht.
- Bilder ohne Metadaten ablegen und vorher ansehen. Nichts aus den privaten Repos (telefon-ai, sprachkurs, rundfunk, bodyhook), keine Namen von Angehörigen, nichts vom Arbeitgeber.

## Vorschau

`npx astro dev --port 4321`. Zeigt sie neue Beiträge nicht: `npx astro dev stop; rm -f .astro/data-store.json; npx astro dev --port 4321 --force`.
