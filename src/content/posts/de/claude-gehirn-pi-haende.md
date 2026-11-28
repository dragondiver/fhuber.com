---
title: "Claude ist das Gehirn, der Pi liefert die Hände"
description: "Der Heim-Agent sollte erst ein eigener Agent auf einem Raspberry Pi werden. Am Ende ist er ein MCP-Server und eine Warteschlange."
date: 2026-08-12
project: heim-agent
---

Das Telefon konnte seit Juni Aufgaben annehmen und in eine Tabelle schreiben. Abgearbeitet hat sie niemand. Der Heim-Agent sollte das ändern, und der erste Gedanke war ein eigener Agent auf einem Raspberry Pi 4.

Im Design vom 10. August hat sich das dreimal gedreht. Auf dem Pi lief schon Hermes als Experiment, zwei Wochen lang mit 4614 Startfehlern des API-Servers, die niemand bemerkt hatte. Ein Agent über die API hätte mein Budget von 10 Euro im Monat gesprengt. Und dann stand im Gespräch der Satz: „Ich will eigentlich nur eine zentrale Stelle, an die ich meine Anfragen richten kann.“ Diese Stelle gibt es schon. Es ist Claude selbst, in der App auf dem Mac und dem iPhone, bezahlt vom Abo. Es fehlten die Hände im Haus.

Der Pi ist seitdem Infrastruktur. Darauf läuft `home-mcp`, ein MCP-Server, den Claude als Custom Connector über HTTPS erreicht. Die Aufgaben liegen in einer Postgres-Datenbank auf Railway, mit eigenem Benutzer ohne Zugriff auf die Rezepte. Telefon und Connector tragen dort ein, ein Bearbeiter holt sich eine Aufgabe mit `SELECT … FOR UPDATE SKIP LOCKED`, damit zwei sie nie gleichzeitig greifen.

Am 12. August stand das Gerüst: Warteschlange, MCP-Server, systemd-Units und ein Worker mit Haiku und Websuche unter hartem Budget. Noch am selben Abend wurde der Worker zum Zusteller, die Bearbeitung übernimmt Claude. Zwei Tage später kamen die Wege zurück dazu: Das Ergebnis kommt per Mail, oder das Telefon klingelt und liest es vor. Ein Rückruf gilt erst als zugestellt, wenn er vorgelesen wurde.
