---
title: "Rezepte-App mise-en-place: erster Stand mit Claude Code"
description: "Mein erster Versuch mit Vibe Coding: Claude Code baut eine Rezeptverwaltung, drei Abende später läuft sie im Netz."
date: 2026-04-18
project: mise-en-place
---

Am Abend des 18. April habe ich ein leeres Next.js-Projekt angelegt und Claude Code eine Rezepte-App bauen lassen. Zwei Stunden und 28 Commits später gab es Rezepte mit Suche und Tags, einen Wochenkalender für die Mahlzeiten, eine Einkaufsliste, die sich aus dem Kalender errechnet, Rezepte aus einem Foto oder von der KI erzeugt und einen Bild-Upload nach Cloudflare R2. Darunter liegen Prisma mit Postgres, NextAuth und next-intl für Deutsch und Englisch.

Die Rezepte-App war eine spontane Entscheidung. Ich wollte Vibe Coding testen und dabei etwas Nützliches bauen, an dem man auch weiterarbeitet. Das ist wichtig, um die Motivation zu behalten.

Im Verlauf folgt auf fast jede neue Funktion wenige Minuten später ein zweiter Commit, der sie nachbessert: Transaktionen, Berechtigungen, Fehlerbehandlung. Claude Code hat nach jedem Schritt die eigene Arbeit geprüft.

Am zweiten Abend sollte die App auf Railway laufen. Nach sieben Korrekturen am Dockerfile (Node-Version, npm-Version, fehlende Prisma-Dateien im Container) habe ich es gelöscht, seitdem baut Railway mit Nixpacks. Am dritten Abend war die App online und bekam eine Navigation fürs Handy und ein PWA-Manifest.

![Die Rezeptliste von mise-en-place am 22. April 2026 auf dem iPad, mit sechs Rezepten und dem Menüpunkt Vorrat](./rezepte-app-in-zwei-stunden-ipad.png "22. April 2026, auf dem iPad. In der Leiste steht noch der Vorrat.")

So sah die App am 22. April aus, mit den ersten sechs Rezepten. Der Vorrat flog nach fünf Tagen wieder raus, die Anmeldung mit Passwort wich nach acht Tagen Google OAuth. Kalender und Einkaufsliste gibt es bis heute.
