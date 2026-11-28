---
title: "MODELLE.md: welches KI-Modell wo läuft"
description: "Seit dem 1. November hat jedes Repo mit KI-Aufrufen eine Tabelle, die sagt, welches KI-Modell an welcher Stelle wofür läuft, im Code und auf dem Gerät."
date: 2026-11-01
project: arbeitsweise
---

In fast jedem meiner Projekte ruft der Code KI-Modelle auf: für das Gespräch am Telefon, für Rezeptvorschläge, für die Websuche mitten im Gespräch.

Seit dem 18. Oktober prüft eine Routine am Ersten jedes Monats, ob eines dieser Modelle abgekündigt ist oder ob es ein günstigeres gibt. Der erste Lauf am 1. November zeigte, was ihr fehlte. Sie musste raten, wofür ein Modell an einer Stelle gebraucht wird, und sie sah nur den Wert im Code. Was auf dem Gerät läuft, steht in einer Umgebungsvariable auf dem Raspberry Pi und kann davon abweichen.

Am selben Nachmittag bekam jedes Repo, das KI-Modelle aufruft, eine Datei `MODELLE.md`. Sie ist eine Tabelle: die Stelle im Code, der Zweck, der Anbieter, das Modell im Code, der Wert auf dem Gerät mit Prüfdatum und die Einstellung fürs Denken. Eine Zeile aus dem Telefon, leicht gekürzt:

| Stelle | Zweck | Anbieter | Code | Gerät | Denken |
|---|---|---|---|---|---|
| `agents/websuche.py` | Schnelle Websuche mitten im Gespräch | Anthropic | `claude-haiku-5-5` | wie Code | aus |

Dazu gehört eine Regel: Wer ein Modell ändert, ändert die Datei im selben Pull Request. Die Routine liest die Datei zuerst und meldet jede Abweichung zum Code.

Ein Lauf von Hand am selben Tag fand zwei Modelle von OpenAI, die im Januar und Februar 2027 abgeschaltet werden. Für beide gibt es ein Issue.
