---
title: "mise-en-place: Rezepte vom iPhone teilen, per Kurzbefehl"
description: "Seit dem 25. Juni lässt sich ein Rezept am iPhone aus Safari und aus der Claude-App in die Rezepte-App teilen. Der Weg führt über einen Kurzbefehl."
date: 2026-06-25
project: mise-en-place
---

Am 25. Juni bekam die Rezepte-App einen Weg, ein Rezept am iPhone direkt aus Safari zu teilen. Die App ist eine Web-App auf dem Home-Bildschirm, und Safari auf dem iPhone unterstützte die Web Share Target API nicht. Im Teilen-Menü tauchte die App deshalb nicht auf.

Der Weg führt über einen Kurzbefehl von Apple, der die geteilte Adresse an einen Link der App übergibt. Dazu kam ein Knopf „Link aus Zwischenablage einfügen“.

Der Kurzbefehl öffnet den Link in Safari, und Safari kennt die Anmeldung der Web-App auf dem Home-Bildschirm nicht. Daran hingen die ersten beiden Fehler. Erst antwortete die Seite mit „Unauthorized“, und nach dem Anmelden war die geteilte Adresse weg. Als das behoben war, leitete die App auf `localhost:8080` um, weil sie hinter dem Proxy von Railway ihre eigene Adresse falsch las.

Am Abend kam Text dazu. Die Claude-App teilt ein Rezept als Text und nicht als Adresse. Der Kurzbefehl blieb, wie er war. Die App erkennt den Text und lässt die KI daraus ein Rezept lesen, begrenzt auf 12.000 Zeichen. Zuletzt führte der Rückfall, wenn nichts Brauchbares geteilt wurde, noch auf eine Seite, die es nicht gibt.
