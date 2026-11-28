---
title: "Ein Board, eine Regeldatei, sechs Repos"
description: "Im Spätsommer waren aus einer Rezepte-App sechs Projekte geworden. Seit dem 27. September gelten in allen dieselben Regeln für Claude."
date: 2026-09-27
---

Im September gab es sechs Repos: die Rezepte-App, das Telefon, den Heim-Agenten, den Sprachkurs, Elektra und ein Status-Display für den Schreibtisch. In jedem lag eine eigene CLAUDE.md, und jede Sitzung fing mit anderen Regeln an.

Seit dem 22. August laufen alle offenen Issues in einem GitHub-Project mit acht Spalten von Inbox bis Done. Jede Karte hat ein Feld namens Autonomy. `Autonomous` heißt, ein Agent kann die Aufgabe in einer Sitzung abschließen und das Ergebnis lässt sich prüfen. `Supervised` heißt, es gibt eine Weggabelung oder eine Wirkung nach außen, etwa ein Deploy. `Human-only` sind Handgriffe am Gerät und Abwägungen, die ich treffe. Ohne mich umgesetzt wird nur, was in `Ready` steht und `Autonomous` ist.

Am 27. September kam die gemeinsame Regeldatei dazu. Sie liegt an einer Stelle, und ein Skript verteilt sie als Draft-PR in jedes Repo. Die erste Regel darin lautet: jede Behauptung am Code prüfen, bevor daraus Arbeit wird. Sie hat einen Anlass. Ein Issue hatte behauptet, der Secret-Scan laufe nur als Git-Hook. Den Workflow dafür gab es längst, der zweite landete trotzdem in `main` und musste wieder raus.

Die Arbeit teilt sich seitdem auf drei Rollen. Eine Sitzung auf dem Mac besitzt das Board und mergt. Ein Implementer-Agent bekommt genau eine entschiedene Aufgabe, arbeitet in einem eigenen Worktree und öffnet einen Draft-PR. Ein Verifier liest den PR gegen den Code und darf nichts ändern.

Am selben Tag entstand die Mac-App fürs Status-Display, ein AJAZZ AKP02 mit 1920 mal 462 Pixeln. Es zeigt, woran ich arbeite, welche Agenten laufen und welche PRs offen sind. Dieselben Daten gibt es in der App als Dashboard.

![Das Status-Display auf dem Schreibtisch: links rot „Deep Focus“, daneben zwei Agenten (telefon-ai läuft, rundfunk wartet) und „3 zu reviewen“](./ein-board-eine-regeldatei-display.jpg)

![Das Dashboard der Mac-App am 28. November 2026: drei eigene Draft-PRs in kuechen-display, daneben CI-Stand und Änderungen des gewählten PR](./ein-board-eine-regeldatei-dashboard.png)
