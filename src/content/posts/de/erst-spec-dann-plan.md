---
title: "Superpowers: Brainstorming, Spec, Plan und Subagents"
description: "Die Rezepte-App entstand mit Superpowers, einem Plugin für Claude Code, das vor dem Code eine Spec und einen Plan verlangt."
date: 2026-04-21
project: arbeitsweise
---

Die Rezepte-App vom 18. April kam nicht aus einem einzelnen Prompt. Ich hatte Superpowers installiert, ein Plugin für Claude Code mit festen Arbeitsschritten.

Zuerst fragt Claude im Brainstorming nach, bis eine Spec steht. Daraus schreibt es einen Plan in einzelnen Tasks. Jeden Task bekommt ein eigener Subagent, und sein Ergebnis wird geprüft, bevor der nächste anfängt. Für die Rezepte-App hatte die Spec 230 Zeilen und der Plan 4881 Zeilen mit 15 Tasks. Daher kommen die Commit-Paare des ersten Abends: erst die Funktion, wenige Minuten später die Nachbesserung aus dem Review.

Für mich war das eine Erfahrung: das Brainstorming als Inspiration, das Erstellen der Spec, das Zerlegen in einen Plan und die Abarbeitung mit Subagents.

Am 21. April lief der Ablauf zum zweiten Mal, für das neue Aussehen der App. Mitte Mai lagen 13 Pläne im Repo, jeder als Markdown-Datei mit dem Datum im Namen.

Der letzte Plan dieser Art ist vom 25. Oktober, inzwischen ist das Plugin abgeschaltet. Für kleine Aufgaben war mir der Ablauf zu viel, und mein Eindruck ist, dass die neueren Modelle ohne ihn besser arbeiten. Geblieben ist die Reihenfolge. Die Entscheidung steht heute im Issue, ein Agent setzt sie um, ein zweiter prüft.
