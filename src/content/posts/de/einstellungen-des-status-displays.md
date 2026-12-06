---
title: "Die Einstellungen der Status-Display-App"
description: "Fünf Reiter: Hosts und Display, eigene Status, der Anschluss für Agenten, die Auswahl der Repos und Jira."
date: 2026-12-06
project: status-display
---

Die Mac-App fürs Status-Display hat im Menü den Eintrag „Einstellungen …“. Das Fenster hat fünf Reiter. Die Bilder sind vom 6. Dezember 2026.

Unter „Allgemein“ stehen die GitHub-Hosts. github.com ist eingetragen, ein GitHub Enterprise käme mit seinem Hostnamen dazu. Das Token für jeden Host holt die App mit `gh auth token`. Bleibt das Feld für den Pfad zu `gh` leer, probiert sie die beiden Orte, an die Homebrew `gh` legt. Darunter liegen die Helligkeit des Displays, das Board-Fenster und der Start bei der Anmeldung. Steht das Board-Fenster auf „Automatisch“, erscheint es nur, solange kein AKP02 angeschlossen ist.

![Reiter „Allgemein“: GitHub-Host github.com, leeres Feld für einen weiteren Host, Pfad zu gh leer, Helligkeit 60 %, Board-Fenster automatisch, „Bei Anmeldung starten“ angehakt](./einstellungen-des-status-displays-allgemein.png "schmal: Allgemein.")

Unter „Status“ stehen die Zustände, die ich im Menü wählen kann, jeder mit Name und Farbe. Bei mir sind es fünf: Deep Focus, In Meeting, Easy Coding, Verfügbar und Pause. „Verfügbar“ lässt sich nicht löschen. Änderungen gelten erst nach „Übernehmen“.

![Reiter „Status“: fünf Zeilen mit Name, Farbwert und Farbpunkt, dazu die Knöpfe „Neuer Status“ und „Übernehmen“](./einstellungen-des-status-displays-status.png "schmal: Status.")

Der Reiter „Agenten“ verbindet Claude Code, Codex und andere Clients mit der App. Er zeigt den Port, die ersten acht Zeichen des Tokens und fertige Blöcke zum Kopieren: die Hooks für `~/.claude/settings.json` und `~/.codex/hooks.json` und einen Eintrag für die MCP-Konfiguration. In diesem Eintrag steht das ganze Token. „Neu erzeugen“ ersetzt es, danach müssen die MCP-Clients den neuen Eintrag bekommen.

![Reiter „Agenten“: Port 47615, der Anfang des Tokens grau abgedeckt, darunter der Block mit den Hooks für Claude Code](./einstellungen-des-status-displays-agenten.png "schmal: Agenten. Den Anfang des Tokens habe ich abgedeckt.")

Unter „Repos“ lege ich fest, welche Repos die App zeigt. Jedes Repo ist normal, angeheftet oder ausgeblendet. Angeheftete stehen auf dem Display gleich nach den Repos mit Review-Anfragen, ausgeblendete fehlen. Für Repos ohne eigene Einstellung gilt eine Vorgabe je Host: auf github.com normal, auf anderen Hosts ausgeblendet. Die Suche grenzt die Liste ein, und ein Knopf setzt alle Treffer auf einmal.

![Reiter „Repos“: Host github.com, elektra und heim-agent angeheftet, Suche „display“ mit zwei Treffern, kuechen-display und status-display, beide normal](./einstellungen-des-status-displays-repos.png "schmal: Repos, die Liste auf „display“ eingegrenzt.")

Der letzte Reiter bindet Jira Cloud an. Mit Domain, E-Mail und API-Token holt die App die offenen Tickets, die mir zugewiesen sind, und zeigt sie im Dashboard. Bei mir ist kein Server eingetragen.

![Reiter „Jira“: kein Server eingetragen, leere Felder für Domain, E-Mail und API-Token, Link „API-Token erstellen“](./einstellungen-des-status-displays-jira.png "schmal: Jira.")
