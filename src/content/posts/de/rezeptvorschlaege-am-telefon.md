---
title: "Rezeptvorschläge am Telefon für mise-en-place"
description: "Am 4. Juni kam die Schnittstelle dazu, über die die Rezepte-App Rezepte annimmt, die Claude im Gespräch am Telefon vorgeschlagen hat."
date: 2026-06-04
project: mise-en-place
---

Am Abend des 4. Juni kam im Code der Rezepte-App eine zweite Schnittstelle fürs Telefon dazu. Über die erste kamen seit zwei Tagen Artikel auf die Einkaufsliste, die neue nimmt ganze Rezepte an.

Am Hörer klingt das heute so: „Schlag mir was für Pasta mit Spinat vor.“ Das Telefon lässt Claude ein vollständiges Rezept schreiben und liest eine Zusammenfassung vor. Auf „Mit Knoblauch“ wird das Rezept überarbeitet, auf „Ja, speicher“ steht es in mise-en-place.

Dahinter arbeiten zwei Modelle. Das Gespräch führt die Realtime API von OpenAI, das Rezept schreibt Claude und liefert es als strukturiertes Objekt nach einem festen Schema. Am 4. Juni waren es drei Werkzeuge: vorschlagen, bestätigen, verwerfen. Im August kam ein viertes fürs Überarbeiten dazu.

In der App nimmt ein Rezept vom Telefon denselben Weg wie ein eingetipptes. Schlagwörter und Zutaten werden angelegt, die Nährwerte danach geschätzt.
