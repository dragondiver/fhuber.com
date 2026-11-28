---
title: "Schlüsseltausch nach dem Vorfall bei Railway"
description: "Nach einem Vorfall bei Railway habe ich am 22. Oktober jedes Geheimnis getauscht, das dort lag: sechs Schlüssel und drei Datenbank-Passwörter."
date: 2026-10-22
---

Am 22. Oktober kam eine Mail von Railway, wo meine Rezepte-App läuft.

![Ausschnitt aus der Mail von Railway: Ein Unbefugter hat möglicherweise auf verschlüsselte Umgebungsvariablen zugegriffen und einen Teil entschlüsselt. Empfohlen wird, alle dort gespeicherten Schlüssel zu widerrufen und neu auszustellen.](./alle-schluessel-an-einem-tag-mail.png "schmal: Aus der Mail von Railway, 22. Oktober 2026.")

Im Railway-Projekt liefen zu dem Zeitpunkt drei Dienste: die Rezepte-App, die Web-Seite des Sprachkurses und Postgres. Ich bin davon ausgegangen, dass jede Variable dort gelesen worden sein kann, und habe alle getauscht.

Für die Rezepte-App waren das der Anthropic-Schlüssel, der Schlüssel für den Mailversand, das Token für den Bildspeicher bei Cloudflare R2, das Google-OAuth-Secret, das Secret für die Sitzungen und das für die Agenten-Schnittstelle. Dazu kamen drei Datenbank-Benutzer mit neuen Passwörtern. Mit dem neuen Sitzungs-Secret war jeder einmal abgemeldet.

Die Schlüssel hängen aneinander, und daran hing die meiste Arbeit. Das Secret der Agenten-Schnittstelle steht auch auf dem Telefon, die Datenbank-Passwörter stehen auf zwei Raspberry Pis, in vier Diensten. Nach dem Tausch habe ich jeden Dienst neu gestartet und im Log nach Anmeldefehlern gesucht. Dass das alte Passwort wirklich tot ist, habe ich mit einem Anmeldeversuch geprüft.

Danach kamen die Protokolle: das Sicherheitslog von GitHub, die Nutzung bei Anthropic, verschickte Mails, der Inhalt des Bildspeichers. Auffällig war nichts.

Railway hatte die Builds zunächst gesperrt, deshalb gingen die neuen Werte erst am Abend live. Geholfen hat, dass die Geheimnisse schon in 1Password lagen und ein Skript sie auf die Pis verteilt. Seit dem 2. November steht auch die Railway-Konfiguration als Code im Repo.
