---
title: "Ein Dashboard für Pull Requests"
description: "Die App fürs Status-Display bekam am 28. September ein Fenster, das sortiert, welche Pull Requests auf mich warten."
date: 2026-09-28
project: status-display
---

Das Status-Display zeigt eine Zeile: „3 zu reviewen“. Welche drei das sind, stand dort nicht. Einen Tag nach der ersten Fassung bekam die Mac-App deshalb ein Dashboard.

Das Fenster hat drei Spalten. Links stehen die Bereiche und die Repos, in der Mitte die Liste, rechts die Details zum gewählten Pull Request: Autor, Reviews, Stand der CI, Zahl der geänderten Dateien und ob er konfliktfrei ist. Die Bereiche heißen „Wartet auf dich“, „Code-Owner-Reviews“, „Deine PRs“ und „Schon freigegeben“. Darunter stehen die laufenden Agenten.

![Das Dashboard am 28. November 2026: drei eigene Draft-PRs in kuechen-display, rechts die Details zum gewählten mit „3 von 3 grün“](./dashboard-fuer-pull-requests-fenster.png "Das Dashboard am 28. November 2026.")

Die Zählung musste ein paar Mal nachgeschärft werden. Ein Review, um das mich jemand bittet, zählt anders als eines, das mir als Code-Owner zufällt. Drafts gelten nicht als offene eigene PRs, und eine rote CI an einem Draft ist kein Alarm.

Die Agenten melden sich selbst. Claude Code und Codex rufen über ihre Hooks einen Unterbefehl der App auf, andere Clients nutzen ein MCP-Werkzeug namens `report_status`. Beides landet an einer Schnittstelle auf 127.0.0.1.

Die App ist in Swift geschrieben und steht unter MIT-Lizenz. Wer kein AKP02 hat, kann das Board als Fenster anzeigen.
