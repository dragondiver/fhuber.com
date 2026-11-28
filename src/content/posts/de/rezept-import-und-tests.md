---
title: "Rezepte importieren, und Tests, die Claude selbst fährt"
description: "Import von Webseiten und aus PDFs, dazu Playwright-Tests mit einer eigenen Anmeldung für Testläufe."
date: 2026-05-03
project: mise-en-place
---

Bis Anfang Mai musste man jedes Rezept in mise-en-place eintippen oder fotografieren. Am 3. Mai kam der Import von Webseiten dazu. Die App holt die Seite und liest das Rezept aus dem JSON-LD-Block (schema.org/Recipe), den die meisten Rezeptseiten für Suchmaschinen einbetten. Nur wenn dort nichts steht, bekommt Claude den Seitentext und zieht Zutaten und Schritte heraus. PDFs gehen über unpdf denselben Weg.

Manche Seiten sperren Abrufe von einem Server aus. Zwei Tage später gab es dafür einen zweiten Weg über Jina Reader.

Am selben 3. Mai kam Playwright ins Projekt, mit Ende-zu-Ende-Tests für Anmeldung, Rezepte, Einstellungen und Einkaufsliste. Die Anmeldung läuft über einen Link per Mail, das kann ein Test nicht. Deshalb gibt es eine zweite Anmelde-Route nur für Tests, die ohne die Umgebungsvariable `ALLOW_TEST_AUTH` nicht existiert. Der Ablauf steht in der AGENTS.md, damit Claude Code nach einer Änderung selbst die Tests fährt.

Dazu kamen die zwei GitHub Actions von Anthropic: Claude antwortet in Pull Requests und schreibt ein Review. Mit 43 Commits war es der vollste Tag des Projekts.
