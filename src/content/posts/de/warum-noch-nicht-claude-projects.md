---
title: "Warum ich noch nicht auf Claude Projects umstelle"
description: "Claude Projects verteilt Arbeit an parallele Sessions, ähnlich wie mein eigener Ablauf. Die Cloud-Threads kennen aber nichts von dem, was nur auf meinem Mac liegt."
date: 2026-12-13
project: arbeitsweise
---

Ich war neugierig, was mir die neue Beta von Claude Projects bietet, und habe sie mir im Detail angeschaut. Interessant: Es scheint ähnlich wie mein eigener Workflow zu sein. Aber was bietet es an Vorteilen, und was verliere ich?

Projects wurde im September umgebaut. Ein Projekt ist jetzt eine durchgehende Unterhaltung, und Claude ist darin der Koordinator. Es nimmt Aufgaben an, startet für jede einen Thread und liest, was die Threads zurückmelden. Ein Thread ist eine eigene Session, normalerweise in der Cloud, mit eigenem Branch und eigenem Pull Request. Jeder neue Thread bekommt die Anweisungen des Projekts mit, die Cloud-Threads auch das Projekt-Gedächtnis.

Bei mir macht das seit September [eine Sitzung auf dem Mac](/blog/ein-board-eine-regeldatei/). Sie besitzt das Board und mergt. Ein Implementer-Agent setzt genau eine Aufgabe in einem eigenen Worktree um, ein Verifier liest den PR gegen den Code.

Projects hat einiges, was mein Aufbau so nicht hat. Cloud-Threads arbeiten weiter, wenn der Mac zugeklappt ist. Eine Übersicht zeigt, welche Threads fertig sind, welche PRs auf ein Review warten und wo eine Antwort von mir fehlt. Ein Thread mit offenem PR wacht auf, wenn die CI fehlschlägt oder ein Review-Kommentar kommt, und bessert nach.

Ein Cloud-Thread kennt aber nichts von dem, was nur auf meinem Mac liegt. Implementer, Verifier, meine Skills und Claudes Gedächtnis liegen in `~/.claude`. Skills und Plugins kann man im claude.ai-Konto einschalten, das wäre eine zweite Kopie, die ich pflegen müsste. Hooks, Permission-Regeln und Umgebungsvariablen aus `.claude/settings.json` gelten im Cloud-Thread nicht, MCP-Server aus `.mcp.json` lädt er nicht. Und die Raspberry Pis in meinem Heimnetz erreicht er nicht.

Es gibt einen Mittelweg. Ein Thread kann über Remote Control auf dem eigenen Rechner laufen. Dann hat er die Dateien, MCP-Server, Hooks und Rechte des Macs, startet aber ohne das Projekt-Gedächtnis und läuft nur, solange der Rechner wach ist.

Dazu kommt der Verbrauch. Laut Doku ist jeder Thread eine volle Session, der Koordinator braucht eigene Tokens, und man erreicht die Grenzen des Abos mit einem Projekt schneller als mit einer einzelnen Session.

Im Prinzip verliere ich viel von meinem heutigen Workflow. Ich werde bei der nächsten angekündigten Änderung wieder danach schauen.
